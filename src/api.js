// Папсназ — API на Cloudflare Pages Functions + D1 (привязка DB)
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const COLS = new Set(["players", "cards", "feed", "inbox", "config", "avatars", "wheels", "wheelitems"]);
let ready = false;

async function init(db) {
  if (ready) return;
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS docs(col TEXT NOT NULL,id TEXT NOT NULL,data TEXT NOT NULL,ts INTEGER NOT NULL,del INTEGER NOT NULL DEFAULT 0,PRIMARY KEY(col,id))"),
    db.prepare("CREATE INDEX IF NOT EXISTS docs_ts ON docs(ts)"),
    db.prepare("CREATE TABLE IF NOT EXISTS users(uid TEXT PRIMARY KEY,name TEXT NOT NULL UNIQUE COLLATE NOCASE,salt TEXT,hash TEXT,token TEXT,admin INTEGER DEFAULT 0,created INTEGER)"),
    db.prepare("CREATE TABLE IF NOT EXISTS locks(k TEXT PRIMARY KEY,holder TEXT,until INTEGER)"),
    db.prepare("CREATE TABLE IF NOT EXISTS covers(k TEXT PRIMARY KEY,data TEXT,ts INTEGER)")
  ]);
  ready = true;
}
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
const rand = n => hex(crypto.getRandomValues(new Uint8Array(n)));
async function sha(s) { return hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s))); }
function merge(a, b) {
  const r = { ...a };
  for (const k in b) {
    const v = b[k];
    r[k] = v && typeof v === "object" && !Array.isArray(v) && a && a[k] && typeof a[k] === "object" && !Array.isArray(a[k]) ? merge(a[k], v) : v;
  }
  return r;
}
const normName = s => String(s || "").toLowerCase().replace(/[^a-z0-9а-яё ]+/g, " ").replace(/\s+/g, " ").trim();
let last = 0;
const stamp = () => (last = Math.max(Date.now(), last + 1));

async function auth(db, req) {
  const t = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (!t) return null;
  return await db.prepare("SELECT uid,name,admin FROM users WHERE token=?").bind(t).first();
}

export async function handle(req, env, route) {
  if (!env.DB) return J({ error: "Нет привязки D1 с именем DB" }, 500);
  const db = env.DB;
  await init(db);
  const m = req.method;
  try {
    if (route === "ping") return J({ ok: true });

    if (route === "login" && m === "POST") {
      const b = await req.json();
      const name = String(b.name || "").trim().replace(/\s+/g, " ");
      const pass = String(b.pass || "");
      if (name.length < 2 || name.length > 24) return J({ error: "Ник от 2 до 24 символов" }, 400);
      if (pass.length < 4) return J({ error: "Пароль от 4 символов" }, 400);
      const u = await db.prepare("SELECT * FROM users WHERE name=?").bind(name).first();
      if (u) {
        if ((await sha(u.salt + pass)) !== u.hash) return J({ error: "Неверный пароль для этого ника" }, 403);
        return J({ uid: u.uid, name: u.name, token: u.token, admin: !!u.admin });
      }
      const cnt = await db.prepare("SELECT COUNT(*) c FROM users").first();
      const uid = "u" + rand(8), salt = rand(8), token = rand(24), admin = cnt.c === 0 ? 1 : 0;
      await db.batch([
        db.prepare("INSERT INTO users(uid,name,salt,hash,token,admin,created) VALUES(?,?,?,?,?,?,?)").bind(uid, name, salt, await sha(salt + pass), token, admin, Date.now()),
        db.prepare("INSERT OR REPLACE INTO docs(col,id,data,ts,del) VALUES('users',?,?,?,0)").bind(uid, JSON.stringify({ name }), stamp())
      ]);
      return J({ uid, name, token, admin: !!admin });
    }

    const me = await auth(db, req);
    if (!me) return J({ error: "Нужно войти" }, 401);

    if (route === "me") return J({ uid: me.uid, name: me.name, admin: !!me.admin });

    if (route === "sync" && m === "GET") {
      const since = Math.max(0, Number(new URL(req.url).searchParams.get("since")) || 0);
      const now = Date.now();
      const r = await db.prepare("SELECT col,id,data,ts,del FROM docs WHERE ts>? ORDER BY ts LIMIT 3000").bind(since).all();
      return J({ now, docs: r.results });
    }

    if (route === "write" && m === "POST") {
      const { ops } = await req.json();
      if (!Array.isArray(ops) || !ops.length || ops.length > 50) return J({ error: "Плохой запрос" }, 400);
      const st = [], out = [];
      for (const o of ops) {
        if (!COLS.has(o.col) || !/^[\w.:@+~-]{1,120}$/.test(String(o.id))) return J({ error: "Плохой путь" }, 400);
        if (o.col === "avatars" && !me.admin) return J({ error: "Спрайты выдаёт только судья" }, 403);
        if (o.col === "cards" && o.data && o.data.golden && o.op !== "delete" && !me.admin && o.op === "set") return J({ error: "Золотые открытки кладёт только судья" }, 403);
        if (o.col === "config" && !me.admin) return J({ error: "Настройки меняет только судья" }, 403);
        const ts = stamp();
        if (o.op === "set") {
          const s = JSON.stringify(o.data || {});
          if (s.length > 200000) return J({ error: "Слишком большой документ" }, 400);
          st.push(db.prepare("INSERT OR REPLACE INTO docs(col,id,data,ts,del) VALUES(?,?,?,?,0)").bind(o.col, o.id, s, ts));
        } else if (o.op === "update") {
          const cur = await db.prepare("SELECT data FROM docs WHERE col=? AND id=? AND del=0").bind(o.col, o.id).first();
          if (!cur) return J({ error: "Документа нет" }, 404);
          st.push(db.prepare("UPDATE docs SET data=?,ts=? WHERE col=? AND id=?").bind(JSON.stringify(merge(JSON.parse(cur.data), o.data || {})), ts, o.col, o.id));
        } else if (o.op === "delete") {
          st.push(db.prepare("UPDATE docs SET data='{}',del=1,ts=? WHERE col=? AND id=?").bind(ts, o.col, o.id));
        } else return J({ error: "Плохая операция" }, 400);
        out.push(ts);
      }
      await db.batch(st);
      return J({ ok: true, ts: out });
    }

    if (route === "acquire" && m === "POST") {
      const { col, id, ttl } = await req.json();
      const now = Date.now(), k = col + "/" + id;
      const r = await db.prepare("INSERT INTO locks(k,holder,until) VALUES(?,?,?) ON CONFLICT(k) DO UPDATE SET holder=excluded.holder,until=excluded.until WHERE locks.until<?")
        .bind(k, me.uid, now + Math.min(60000, Number(ttl) || 5000), now).run();
      return J({ acquired: r.meta.changes > 0 });
    }

    if (route === "cover" && m === "GET") {
      const name = String(new URL(req.url).searchParams.get("name") || "").slice(0, 120);
      const k = normName(name);
      if (!k) return J({});
      const c = await db.prepare("SELECT data,ts FROM covers WHERE k=?").bind(k).first();
      /* кэш: найденные — навсегда; «в Steam нет» — сутки; сбои Steam не кэшируем вовсе */
      if (c && !new URL(req.url).searchParams.get("debug")) { const d = JSON.parse(c.data); if (d.appid || (d.miss && Date.now() - c.ts < 864e5)) return J(d.appid ? d : {}); }
      let out = {}; const dbg = [];
      const UA = { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36", "accept": "application/json,text/plain,*/*", "accept-language": "en-US,en;q=0.9" };
      const pick = (items, nf) => items.find(i => normName(nf(i)) === k) || items.find(i => { const n = normName(nf(i)); return n.startsWith(k) || k.startsWith(n); }) || items[0];
      let id = 0, sname = "", tiny = "", answered = false;
      /* 1) поиск магазина Steam */
      try {
        const r = await fetch("https://store.steampowered.com/api/storesearch/?term=" + encodeURIComponent(name) + "&l=english&cc=US", { headers: UA });
        dbg.push("store " + r.status);
        if (r.ok) { const j = await r.json(); answered = true; const it = (j && j.items) || []; dbg.push("items " + it.length); const b = it.length && pick(it, i => i.name); if (b) { id = b.id; sname = b.name; tiny = b.tiny_image || ""; } }
      } catch (e) { dbg.push("store err " + e.message); }
      /* 2) запасной поиск через Steam Community */
      if (!id) try {
        const r = await fetch("https://steamcommunity.com/actions/SearchApps/" + encodeURIComponent(name), { headers: UA });
        dbg.push("community " + r.status);
        if (r.ok) { const it = await r.json(); answered = true; dbg.push("apps " + (it || []).length); const b = Array.isArray(it) && it.length && pick(it, i => i.name); if (b) { id = +b.appid; sname = b.name; } }
      } catch (e) { dbg.push("community err " + e.message); }
      if (id) {
        const base = "https://shared.cloudflare.steamstatic.com/store_item_assets/steam/apps/" + id + "/";
        const old = "https://cdn.cloudflare.steamstatic.com/steam/apps/" + id + "/";
        const ak = "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/" + id + "/";
        out = { appid: id, steam: sname, urls: [base + "library_600x900.jpg", old + "library_600x900.jpg", ak + "library_600x900.jpg", base + "header.jpg", old + "header.jpg", ak + "header.jpg", tiny].filter(Boolean) };
      }
      if (out.appid || answered) await db.prepare("INSERT OR REPLACE INTO covers(k,data,ts) VALUES(?,?,?)").bind(k, JSON.stringify(out.appid ? out : { miss: 1 }), Date.now()).run();
      if (new URL(req.url).searchParams.get("debug")) out = { ...out, debug: dbg };
      return J(out);
    }

    if (route === "reset" && m === "POST") {
      if (!me.admin) return J({ error: "Сброс доступен только судье" }, 403);
      const ts = stamp();
      const fresh = j => JSON.stringify({ joined: j.joined || Date.now(), phase: "idle", owed: 2, card: null, game: null, eff: [], cr: { n: 0, g: 0, v: 0 }, mini: [], streak: 0, done: 0, drops: 0, played: [], vile: [], turnNeg: [], catsUsed: [], turnOrd: 0, sinceGold: 0 });
      const pl = await db.prepare("SELECT id,data FROM docs WHERE col='players' AND del=0").all();
      const st = [
        db.prepare("UPDATE docs SET data='{}',del=1,ts=? WHERE col IN ('feed','inbox','wheels','wheelitems') AND del=0").bind(ts),
        db.prepare("UPDATE docs SET data='{}',del=1,ts=? WHERE col='cards' AND del=0 AND COALESCE(json_extract(data,'$.golden'),0)=0").bind(ts),
        db.prepare("UPDATE docs SET data=json_set(data,'$.status','bag','$.takenBy',NULL),ts=? WHERE col='cards' AND del=0 AND json_extract(data,'$.golden')=1").bind(ts)
      ];
      for (const r of pl.results) { let d = {}; try { d = JSON.parse(r.data); } catch (e) {} st.push(db.prepare("UPDATE docs SET data=?,ts=? WHERE col='players' AND id=?").bind(fresh(d), ts, r.id)); }
      await db.batch(st);
      return J({ ok: true, players: pl.results.length });
    }

    if (route === "kick" && m === "POST") {
      if (!me.admin) return J({ error: "Удалять участников может только судья" }, 403);
      const b = await req.json();
      const uid = String(b.uid || "");
      if (!uid) return J({ error: "Кого удалять?" }, 400);
      if (b.account && uid === me.uid) return J({ error: "Свой аккаунт судья удалить не может" }, 400);
      const ts = stamp();
      const st = [
        db.prepare("UPDATE docs SET data='{}',del=1,ts=? WHERE col IN ('players','avatars') AND id=? AND del=0").bind(ts, uid),
        db.prepare("UPDATE docs SET data='{}',del=1,ts=? WHERE col='cards' AND del=0 AND json_extract(data,'$.author')=? AND json_extract(data,'$.status')='bag' AND COALESCE(json_extract(data,'$.golden'),0)=0").bind(ts, uid),
        db.prepare("UPDATE docs SET data=json_set(data,'$.status','bag','$.takenBy',NULL),ts=? WHERE col='cards' AND del=0 AND json_extract(data,'$.takenBy')=? AND json_extract(data,'$.status')='taken'").bind(ts, uid),
        db.prepare("UPDATE docs SET data='{}',del=1,ts=? WHERE col='inbox' AND del=0 AND json_extract(data,'$.target')=?").bind(ts, uid),
        db.prepare("UPDATE docs SET data='{}',del=1,ts=? WHERE col='cards' AND del=0 AND json_extract(data,'$.status')='personal' AND json_extract(data,'$.target')=?").bind(ts, uid),
        db.prepare("UPDATE docs SET data='{}',del=1,ts=? WHERE col='wheels' AND del=0 AND json_extract(data,'$.owner')=?").bind(ts, uid)
      ];
      if (b.account) {
        st.push(db.prepare("DELETE FROM users WHERE uid=?").bind(uid));
        st.push(db.prepare("UPDATE docs SET data='{}',del=1,ts=? WHERE col='users' AND id=?").bind(ts, uid));
      }
      await db.batch(st);
      return J({ ok: true });
    }

    if (route === "rename" && m === "POST") {
      const b = await req.json();
      const target = b.uid ? String(b.uid) : me.uid;
      if (target !== me.uid && !me.admin) return J({ error: "Менять чужие ники может только судья" }, 403);
      const n = String(b.name || "").trim().replace(/\s+/g, " ");
      if (n.length < 2 || n.length > 24) return J({ error: "Ник от 2 до 24 символов" }, 400);
      const ex = await db.prepare("SELECT uid FROM users WHERE name=?").bind(n).first();
      if (ex && ex.uid !== target) return J({ error: "Такой ник уже занят" }, 409);
      const r = await db.prepare("UPDATE users SET name=? WHERE uid=?").bind(n, target).run();
      if (!r.meta.changes) return J({ error: "Нет такого участника" }, 404);
      await db.prepare("INSERT OR REPLACE INTO docs(col,id,data,ts,del) VALUES('users',?,?,?,0)").bind(target, JSON.stringify({ name: n }), stamp()).run();
      return J({ ok: true, name: n });
    }
    return J({ error: "Нет такого адреса" }, 404);
  } catch (e) {
    return J({ error: String(e && e.message || e) }, 500);
  }
}
