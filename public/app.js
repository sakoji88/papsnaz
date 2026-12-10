{
const P=window.PZ,E=P.E,A=window.PZ_ASSETS||{icons:[]};
const S={wheels:[],witems:[],av:{},db:null,user:null,me:null,owner:false,canWrite:true,demo:false,players:{},cards:[],feed:[],inbox:[],config:{},names:{},ready:false,gamesReady:false,sel:null,rule:"cycle",eff:"gift4"};
let G=[],TAGS=[],DEVS=[],TIDX={},DEVSET=[];
const $=s=>document.querySelector(s);
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const uid=()=>(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2)).replace(/[^a-zA-Z0-9-]/g,"");
const clone=o=>JSON.parse(JSON.stringify(o));
const now=()=>Date.now();
const norm=s=>String(s||"").toLowerCase().replace(/ё/g,"е").replace(/[^a-zа-я0-9 ]/g," ").replace(/\s+/g," ").trim();
function toast(t){const e=$("#toast");e.textContent=t;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,3400)}
function hash(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)}
function coverStyle(n){const h=hash(n);const a=h%360;return `background:linear-gradient(150deg,hsl(${a} 45% 40%),hsl(${(a+50)%360} 55% 22%))`}
function initials(n){return String(n).replace(/[^\p{L}\p{N} ]/gu,"").split(" ").filter(Boolean).slice(0,2).map(w=>w[0]).join("").toUpperCase()||"?"}
const hltbUrl=n=>"https://howlongtobeat.com/?q="+encodeURIComponent(n);
const COV={};
const steamUrl=n=>{const c=COV[n];return c&&c.appid?"https://store.steampowered.com/app/"+c.appid+"/":"https://store.steampowered.com/search/?term="+encodeURIComponent(n)};
const gLinks=n=>`<span class="glinks"><a href="${hltbUrl(n)}" target="_blank" rel="noopener">HLTB</a><i>·</i><a href="${steamUrl(n)}" data-steam="${esc(n)}" target="_blank" rel="noopener">Steam</a></span>`;
const plural=(n,a,b,c)=>{n=Math.abs(n)%100;const m=n%10;return n>10&&n<20?c:m===1?a:m>1&&m<5?b:c};
const mand=n=>n+" "+plural(n,"куриная лапка","куриные лапки","куриных лапок");
const fmtH=h=>{const t=Math.round((+h||0)*60),H=Math.floor(t/60),M=t%60;return H?H+"ч"+(M?" "+M+"м":""):M+"м"};
/* поле времени: часы + минуты */
const hmHTML=(id,h)=>{const t=h>0?Math.round(h*60):null;return `<span class="hm"><input type="number" id="${id}H" min="0" max="999" step="1" inputmode="numeric" placeholder="0"${t!=null?` value="${Math.floor(t/60)}"`:""}><i>ч</i><input type="number" id="${id}M" min="0" max="59" step="1" inputmode="numeric" placeholder="0"${t!=null?` value="${t%60}"`:""}><i>м</i></span>`};
const hmRead=id=>{const H=Math.max(0,+(document.getElementById(id+"H")||{}).value||0),M=Math.max(0,+(document.getElementById(id+"M")||{}).value||0);return Math.round((H+M/60)*100)/100};
const hmSet=(id,h)=>{const t=Math.round(h*60);document.getElementById(id+"H").value=Math.floor(t/60);document.getElementById(id+"M").value=t%60};
const hmOn=(id,f)=>{["H","M"].forEach(s=>{const el=document.getElementById(id+s);if(el)el.oninput=f})};

/* ---------- иконки ---------- */
const CATC={pos:"var(--pos)",neu:"var(--neu)",neg:"var(--neg)",vile:"var(--vile)",judge:"var(--judge)",glob:"var(--glob)"};
const GLYPH={
 pos:'<rect x="8" y="22" width="48" height="34" rx="3" fill="#c0283a"/><rect x="5" y="15" width="54" height="11" rx="3" fill="#e0384a"/><rect x="28" y="15" width="8" height="41" fill="#f3d58f"/><path d="M32 15c-8-12-20-8-14 0zM32 15c8-12 20-8 14 0z" fill="#f3d58f"/>',
 neu:'<g stroke="#3b6fb0" stroke-width="4" stroke-linecap="round"><path d="M32 6v52M9.5 19l45 26M9.5 45l45-26"/><path d="M26 10l6 6 6-6M26 54l6-6 6 6M10 28l8-1-3-7M54 36l-8 1 3 7M10 36l8 1-3 7M54 28l-8-1 3-7"/></g>',
 neg:'<path d="M12 42l9-17 18-5 14 12-3 18-20 6z" fill="#2c2c30"/><path d="M21 25l18-5 14 12" stroke="#5a5a62" stroke-width="2" fill="none"/><path d="M26 38l4 4M36 34l3 5" stroke="#ff6a3d" stroke-width="2" stroke-linecap="round"/>',
 vile:'<path d="M16 54c0-14 4-26 10-34l4 8 4-12 4 12 5-8c6 8 7 20 7 34z" fill="#6b8f2a"/><path d="M24 40q8 6 16 0" stroke="#22300a" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="26" cy="33" r="3" fill="#f3d58f"/><circle cx="38" cy="33" r="3" fill="#f3d58f"/>',
 judge:'<path d="M16 46c4-4 4-10 4-16a12 12 0 0 1 24 0c0 6 0 12 4 16z" fill="#d6aa55"/><circle cx="32" cy="51" r="5" fill="#8a6420"/><path d="M24 14c2-6 14-6 16 0" stroke="#c0283a" stroke-width="5" fill="none"/>',
 glob:'<path d="M32 6l7 16 17 2-13 11 4 17-15-9-15 9 4-17-13-11 17-2z" fill="#7a3fb0"/><circle cx="32" cy="30" r="5" fill="#f3d58f"/>'
};
function med(k){const e=E[k];if(!e)return"";return `<span class="med" style="--c:${CATC[e.c]}"><svg viewBox="0 0 64 64" aria-hidden="true">${GLYPH[e.c]}</svg><img src="img/icons/${k}.webp" alt="" loading="lazy" onerror="this.remove()"></span>`}
const IMGOK={};["cracker-n","cracker-g","cracker-v"].forEach(k=>{const i=new Image();i.onload=()=>{IMGOK[k]=1;schedule()};i.src="img/"+k+".png"});
const CR={n:{n:"Обычные хлопушки",c:"#c0283a"},g:{n:"Подарочные хлопушки",c:"#d6aa55"},v:{n:"Чахликовы хлопушки",c:"#6b8f2a"}};
function crIcon(t){const c=CR[t].c;if(IMGOK["cracker-"+t])return `<img class="cri" src="img/cracker-${t}.png" alt="">`;return `<svg viewBox="0 0 64 40" aria-hidden="true"><path d="M2 12l12 5v6L2 28z" fill="${c}"/><rect x="14" y="10" width="36" height="20" rx="4" fill="${c}"/><path d="M26 10v20M38 10v20" stroke="#fff6" stroke-width="3"/><path d="M62 12l-12 5v6l12 5z" fill="${c}"/></svg>`}

/* ---------- игры ---------- */
async function loadGames(){
 try{const r=await fetch("games.json");const j=await r.json();TAGS=j.g;DEVS=j.d;TAGS.forEach((t,i)=>TIDX[t]=i);G=j.x.map(a=>({n:a[0],y:a[1],h:a[2],f:a[3],t:a[4],d:a[5],m:a[6]||0}));
  const cnt={};G.forEach(g=>{if(g.d>=0)cnt[g.d]=(cnt[g.d]||0)+1});DEVSET=Object.keys(cnt).filter(k=>cnt[k]>=2).map(k=>DEVS[k]).sort((a,b)=>a.localeCompare(b));
  S.gamesReady=true;schedule()}catch(e){console.log(e);toast("Не удалось загрузить базу игр")}
}
const tagNames=g=>(g.t||[]).map(i=>TAGS[i]).filter(Boolean);
const tagRu=t=>P.TAG_RU[t]||t;
const devName=g=>g.d>=0?DEVS[g.d]:(g.dev||"");
function gameObj(g){return{n:g.n,y:g.y,h:g.h,f:g.f,m:g.m||0,tags:tagNames(g),dev:devName(g)}}
function catOf(tags){for(let i=0;i<P.CATS.length;i++){const C=P.CATS[i];if(C.only){if(tags.some(t=>C.t.includes(t))&&!P.CATS.some((o,j)=>j!==i&&tags.some(t=>o.t.includes(t))))return i}else if(tags.some(t=>C.t.includes(t)))return i}return -1}

/* ---------- хранилище ---------- */
function makeMock(){
 let data={};try{data=JSON.parse(localStorage.getItem("papsnaz2_demo")||"{}")}catch(e){}
 const subs=[];const save=()=>{try{localStorage.setItem("papsnaz2_demo",JSON.stringify(data))}catch(e){}};
 const snap=col=>{const o=data[col]||{};const docs=Object.keys(o).map(id=>({id,exists:true,data:()=>o[id]}));return{docs,size:docs.length,empty:!docs.length}};
 const emit=col=>subs.filter(s=>s.col===col).forEach(s=>s.cb(snap(col)));
 const merge=(a,b)=>{const r={...a};for(const k in b){r[k]=(b[k]&&typeof b[k]==="object"&&!Array.isArray(b[k])&&a&&a[k]&&typeof a[k]==="object"&&!Array.isArray(a[k]))?merge(a[k],b[k]):b[k]}return r};
 const docRef=(col,id)=>({id,get:async()=>({id,exists:!!(data[col]||{})[id],data:()=>(data[col]||{})[id]}),
  set:async d=>{(data[col]=data[col]||{})[id]=clone(d);save();setTimeout(()=>emit(col))},
  update:async d=>{const o=(data[col]||{})[id];if(!o)throw{code:"invalid_argument"};data[col][id]=merge(o,clone(d));save();setTimeout(()=>emit(col))},
  delete:async()=>{if(data[col])delete data[col][id];save();setTimeout(()=>emit(col))},acquire:async()=>({acquired:true})});
 return{collection:col=>({doc:(id=uid())=>docRef(col,id),add:async d=>{const r=docRef(col,uid());await r.set(d);return r},onSnapshot:cb=>{const s={col,cb};subs.push(s);setTimeout(()=>cb(snap(col)));return()=>subs.splice(subs.indexOf(s),1)}})};
}
const withTimeout=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);
function banner(t,cls){const d=document.createElement("div");d.className="banner "+(cls||"");d.textContent=t;$("#banners").append(d)}

/* ---------- свой сервер (Cloudflare) ---------- */
const TOKEN_KEY="papsnaz_token";
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}
async function api(method,path,body){
 const r=await fetch("/api/"+path,{method,headers:{"content-type":"application/json",authorization:"Bearer "+(lsGet(TOKEN_KEY)||"")},body:body?JSON.stringify(body):undefined});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||"Ошибка сервера"),{status:r.status});return j;
}
function makeHttpDb(){
 const cache={},pending={},subs=[];let since=0,timer=0;
 const snap=col=>{const o=cache[col]||{};const docs=Object.keys(o).filter(id=>!o[id].del).map(id=>({id,exists:true,data:()=>o[id].data}));return{docs,size:docs.length,empty:!docs.length}};
 const emit=cols=>cols.forEach(col=>subs.filter(s=>s.col===col).forEach(s=>s.cb(snap(col))));
 async function poll(){
  clearTimeout(timer);
  try{const r=await api("GET","sync?since="+Math.max(0,since-15000));const ch=new Set();
   for(const d of r.docs){const key=d.col+"/"+d.id;if(pending[key])continue;const c=cache[d.col]=cache[d.col]||{};const cur=c[d.id];if(cur&&cur.ts>=d.ts)continue;
    c[d.id]=d.del?{del:true,ts:d.ts}:{data:JSON.parse(d.data),ts:d.ts};ch.add(d.col)}
   const first=!since;since=r.now;emit(first?[...new Set(subs.map(x=>x.col))]:[...ch]);online(true)}catch(e){online(false);if(e.status===401){lsSet(TOKEN_KEY,null);location.reload()}}
  timer=setTimeout(poll,document.hidden?15000:3000);
 }
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)poll()});
 const merge=(a,b)=>{const r={...a};for(const k in b){r[k]=(b[k]&&typeof b[k]==="object"&&!Array.isArray(b[k])&&a&&a[k]&&typeof a[k]==="object"&&!Array.isArray(a[k]))?merge(a[k],b[k]):b[k]}return r};
 async function write(op,col,id,data){
  const key=col+"/"+id;const c=cache[col]=cache[col]||{};const cur=c[id];
  if(op==="update"&&(!cur||cur.del))throw{code:"invalid_argument"};
  const local=op==="delete"?{del:true,ts:cur?cur.ts:0}:{data:op==="update"?merge(cur.data,clone(data)):clone(data),ts:cur?cur.ts:0};
  c[id]=local;pending[key]=(pending[key]||0)+1;emit([col]);
  try{const r=await api("POST","write",{ops:[{op,col,id,data}]});local.ts=r.ts[0]}
  catch(e){toast(e.message||"Не сохранилось");throw e}
  finally{pending[key]--;if(!pending[key])delete pending[key];setTimeout(poll,300)}
 }
 const docRef=(col,id)=>({id,get:async()=>{await poll();const d=(cache[col]||{})[id];return{id,exists:!!(d&&!d.del),data:()=>d&&d.data}},
  set:d=>write("set",col,id,d),update:d=>write("update",col,id,d),delete:()=>write("delete",col,id),
  acquire:async o=>api("POST","acquire",{col,id,ttl:o&&o.ttlMs})});
 poll();
 return{collection:col=>({doc:(id=uid())=>docRef(col,id),add:async d=>{const r=docRef(col,uid());await r.set(d);return r},onSnapshot:cb=>{const s={col,cb};subs.push(s);if(cache[col])setTimeout(()=>cb(snap(col)));return()=>subs.splice(subs.indexOf(s),1)}}),poll};
}
let wasOnline=true;function online(v){if(v===wasOnline)return;wasOnline=v;const b=$("#netBanner");if(b)b.hidden=v}
function loginForm(){return new Promise(res=>{
 openDlg(`<h2>Вход в папсназ</h2><p>Придумай ник и пароль. Если ник уже есть — это вход, если нет — регистрация.</p><div class="grid3" style="grid-template-columns:1fr 1fr"><label class="fld">Ник<input type="text" id="lN" maxlength="24" autocomplete="username"></label><label class="fld">Пароль<input type="password" id="lP" autocomplete="current-password" style="font:16px 'Roboto Condensed';padding:9px 11px;border-radius:8px;border:1px solid #b8925a;background:#fffaf0;min-height:44px;width:100%"></label></div><p class="muted" id="lE" style="min-height:1.4em"></p><div class="acts"><button class="btn" id="lOk">Войти</button></div>`);
 dlgBody.querySelector(".x").remove();dlg.dataset.lock="1";
 const go=async()=>{try{const r=await api("POST","login",{name:$("#lN").value,pass:$("#lP").value});lsSet(TOKEN_KEY,r.token);dlg.removeEventListener("cancel",block);delete dlg.dataset.lock;closeDlg();res(r)}catch(e){$("#lE").textContent=e.message}};
 const block=e=>{e.preventDefault()};dlg.addEventListener("cancel",block);
 $("#lOk").onclick=go;$("#lP").onkeydown=e=>{if(e.key==="Enter")go()};$("#lN").focus();
})}
/* ---------- интро, переход, звук ---------- */
/* музыка: бесшовный цикл через Web Audio, стартует с первого клика/клавиши (браузеры не дают играть без них) */
const MUS={ctx:null,buf:null,src:null,gain:null,on:false,vol:.09,inMenu:false,
 async load(){try{const r=await fetch("audio/music.mp3");if(!r.ok)return;const ab=await r.arrayBuffer();const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;this.ctx=new AC();this.buf=await this.ctx.decodeAudioData(ab);this.gain=this.ctx.createGain();this.gain.gain.value=this.vol;this.gain.connect(this.ctx.destination);$("#musicBtn").hidden=false;syncMusicBtn();if(this.want)this.play()}catch(e){}},
 play(){if(!this.inMenu)return;this.want=true;if(!this.ctx||!this.buf)return;if(this.ctx.state==="suspended"&&!document.hidden)this.ctx.resume().catch(()=>{});if(this.src)return;const s=this.ctx.createBufferSource();s.buffer=this.buf;s.loop=true;s.connect(this.gain);const t=this.ctx.currentTime;this.gain.gain.cancelScheduledValues(t);this.gain.gain.setValueAtTime(0,t);this.gain.gain.linearRampToValueAtTime(this.vol,t+6);s.start();this.src=s},
 fadeOut(sec){this.inMenu=false;this.want=false;if(!this.src)return;const s=this.src,t=this.ctx.currentTime;this.gain.gain.cancelScheduledValues(t);this.gain.gain.setValueAtTime(this.gain.gain.value,t);this.gain.gain.linearRampToValueAtTime(0,t+sec);setTimeout(()=>{try{s.stop()}catch(e){}s.disconnect();if(this.src===s)this.src=null},sec*1000+100)},
 pause(){this.want=false;if(this.src){try{this.src.stop()}catch(e){}this.src.disconnect();this.src=null}}};
const AUD={music:MUS,start:new Audio("audio/start.mp3")};
AUD.start.volume=.55;AUD.start.preload="auto";MUS.load();
const musicOn=()=>lsGet("papsnaz_music")!=="0";
function syncMusicBtn(){$("#musicBtn").classList.toggle("off",!musicOn())}
function playMusic(){if(musicOn())MUS.play()}

document.addEventListener("visibilitychange",()=>{const c=MUS.ctx;if(!c)return;if(document.hidden){c.suspend().catch(()=>{});AUD.start.pause()}else if(MUS.src)c.resume().catch(()=>{})});
addEventListener("blur",()=>{if(MUS.ctx)MUS.ctx.suspend().catch(()=>{})});
addEventListener("focus",()=>{if(MUS.ctx&&MUS.src&&!document.hidden)MUS.ctx.resume().catch(()=>{})});
$("#musicBtn").onclick=e=>{e.stopPropagation();lsSet("papsnaz_music",musicOn()?"0":"1");syncMusicBtn();if(musicOn())playMusic();else MUS.pause()};
function burst(){return new Promise(res=>{
 const c=$("#burst"),intro=$("#intro");c.hidden=false;const x=c.getContext("2d");const dpr=devicePixelRatio||1;const W=c.width=innerWidth*dpr,H=c.height=innerHeight*dpr;
 if(matchMedia("(prefers-reduced-motion: reduce)").matches){c.hidden=true;intro.classList.add("gone");setTimeout(()=>{intro.hidden=true;res()},600);return}
 const T=2300,t0=performance.now();const fl=[];let revealed=false;
 const spawn=n=>{for(let i=0;i<n;i++){const z=Math.random();fl.push({x:-40*dpr-Math.random()*W*.3,y:Math.random()*H*1.1-H*.05,z,r:(1+z*4.5)*dpr,vx:(6+z*16)*dpr,ph:Math.random()*6.3,a:.45+z*.55})}};
 intro.style.transition="transform 2.2s ease-in,filter 2.2s ease-in,opacity .6s";intro.style.transform="scale(1.08)";intro.style.filter="blur(3px) brightness(1.15)";
 const tick=t=>{const k=Math.max(0,Math.min(1,(t-t0)/T));
  const gust=Math.sin(Math.PI*Math.min(1,k*1.25));spawn(Math.round(14*gust+2));
  x.clearRect(0,0,W,H);
  const fog=k<.5?Math.pow(k/.5,1.6):Math.max(0,1-(k-.5)/.5);
  const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,`rgba(235,243,255,${fog*.95})`);g.addColorStop(1,`rgba(220,232,248,${fog*.75})`);x.fillStyle=g;x.fillRect(0,0,W,H);
  for(const f of fl){f.ph+=.05;f.x+=f.vx*(.6+gust);f.y+=Math.sin(f.ph+f.x*.004)*1.6*dpr+.8*dpr;
   x.globalAlpha=f.a*(1-Math.max(0,k-.75)/.25);const rg=x.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r);rg.addColorStop(0,"rgba(255,255,255,1)");rg.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=rg;x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill()}
  x.globalAlpha=1;
  if(k>.5&&!revealed){revealed=true;intro.classList.add("gone")}
  if(k<1&&!done)requestAnimationFrame(tick);else fin()};
 let done=false;const fin=()=>{if(done)return;done=true;intro.classList.add("gone");c.hidden=true;setTimeout(()=>{intro.hidden=true},400);res()};
 setTimeout(fin,T+600);
 requestAnimationFrame(tick);
})}
function introGate(meInfo){return new Promise(res=>{
 const plate=$("#inPlate");
 const go=async(info)=>{AUD.start.play().catch(()=>{});MUS.inMenu=true;playMusic();await burst();res(info)};
 if(meInfo||!S.httpLogin){plate.innerHTML=`<button class="startbtn" id="startBtn">Начать</button>${meInfo?`<div class="in-err" style="color:#f3d58f">Ты — ${esc(meInfo.name)}</div>`:""}`;$("#startBtn").onclick=()=>go(meInfo);return}
 plate.innerHTML=`<input type="text" id="lN" maxlength="24" placeholder="Ник" autocomplete="username"><div class="pwrap"><input type="password" id="lP" placeholder="Пароль" autocomplete="current-password" style="font:18px 'Roboto Condensed',Arial,sans-serif;color:#2a1a0e;letter-spacing:.15em;padding:9px 11px;border-radius:8px;border:1px solid #b8925a;background:#fffaf0;min-height:44px;width:100%;text-align:center"><button type="button" id="lEye" aria-label="Показать пароль"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg></button></div><button class="startbtn" id="startBtn">Начать</button><div class="in-err" id="lE">Новый ник — регистрация, существующий — вход</div>`;
 const login=async()=>{try{const r=await api("POST","login",{name:$("#lN").value,pass:$("#lP").value});lsSet(TOKEN_KEY,r.token);go(r)}catch(e){$("#lE").textContent=e.message}};
 $("#startBtn").onclick=login;$("#lEye").onclick=()=>{const i=$("#lP");i.type=i.type==="password"?"text":"password"};$("#lP").onkeydown=e=>{if(e.key==="Enter")login()};
})}
async function bootHttp(){
 S.httpLogin=true;
 let meInfo=null;
 if(lsGet(TOKEN_KEY)){try{meInfo=await api("GET","me")}catch(e){lsSet(TOKEN_KEY,null)}}
 meInfo=await introGate(meInfo);
 const db=makeHttpDb();
 S.db=db;S.me=meInfo.uid;S.sel=meInfo.uid;S.owner=!!meInfo.admin;S.http=true;S.names[meInfo.uid]=meInfo.name;
 const nb=document.createElement("div");nb.className="banner red";nb.id="netBanner";nb.hidden=true;nb.textContent="Нет связи с сервером — пробуем снова…";$("#banners").append(nb);

 const sub=(col,fn)=>db.collection(col).onSnapshot(s=>{fn(s.docs.map(d=>({id:d.id,...d.data()})));S.ready=true;schedule()});
 sub("users",a=>a.forEach(u=>S.names[u.id]=u.name));
 sub("players",a=>{S.players={};a.forEach(p=>S.players[p.id]=p)});
 sub("cards",a=>S.cards=a);
 sub("feed",a=>S.feed=a.sort((x,y)=>(y.ts||0)-(x.ts||0)));
 sub("inbox",a=>S.inbox=a);
 sub("config",a=>{S.config=a.find(x=>x.id==="main")||{}});
 sub("avatars",a=>{S.av={};a.forEach(x=>S.av[x.id]=x.img)});
 sub("wheels",a=>S.wheels=a);
 sub("wheelitems",a=>S.witems=a);
}
async function boot(){
 const hasApi=await fetch("/api/ping").then(r=>r.ok).catch(()=>false);
 if(hasApi)return bootHttp();
 introGate(null);
 let db=null,user=null;
 if(window.claude&&typeof window.claude.use==="function")[db,user]=await Promise.all([withTimeout(claude.use("db"),10000),withTimeout(claude.use("user"),10000)]);
 let meId=null;if(user){try{meId=await user.id()}catch(e){}}
 if(!db||!meId){S.demo=true;db=makeMock();meId="demo-me";S.owner=true;S.names["demo-me"]="Ты (демо)";banner("Демо-режим: сервер не найден, данные хранятся только в этом браузере")}
 else{S.owner=!!(await user.isOwner().catch(()=>false));const c=await user.can("data.write").catch(()=>null);if(c===false){S.canWrite=false;banner("У тебя права только на просмотр — попроси организатора выдать роль «Редактор»","red")}}
 S.db=db;S.user=user;S.me=meId;S.sel=meId;
 const t=setTimeout(()=>{if(!S.ready)banner("Не получается достучаться до мешка — данные могут быть устаревшими","red")},10000);
 const sub=(col,fn)=>db.collection(col).onSnapshot(s=>{fn(s.docs.filter(d=>d.exists).map(d=>({id:d.id,...d.data()})));S.ready=true;clearTimeout(t);schedule()},()=>{clearTimeout(t);banner("Связь с мешком потеряна. Обнови страницу позже","red")});
 sub("players",a=>{S.players={};a.forEach(p=>S.players[p.id]=p)});
 sub("cards",a=>S.cards=a);
 sub("feed",a=>S.feed=a.sort((x,y)=>(y.ts||0)-(x.ts||0)));
 sub("inbox",a=>S.inbox=a);
 sub("config",a=>{S.config=a.find(x=>x.id==="main")||{}});
}
let wq=Promise.resolve();
function err(e){console.log(e);toast(e&&e.code==="quota_exceeded"?"База переполнена — напиши организатору":"Не получилось сохранить, попробуй ещё раз")}
function savePlayer(p){S.players[S.me]=p;const c=clone(p);delete c.id;wq=wq.then(()=>S.db.collection("players").doc(S.me).set(c)).catch(err);return wq}
const addFeed=o=>S.db.collection("feed").add({ts:now(),...o}).catch(err);
const send=o=>S.db.collection("inbox").add({ts:now(),done:false,...o}).catch(err);
const saveConfig=o=>S.db.collection("config").doc("main").set({...cfgPlain(),...o}).catch(err);
function cfgPlain(){const c={...S.config};delete c.id;return c}

/* ---------- игроки и эффекты ---------- */
const me=()=>S.players[S.me];
const nm=id=>S.names[id]||(id==="elf-tester"?"Эльф-тестер":id===S.me?"Ты":"Боец");
const pts=id=>S.feed.reduce((s,f)=>s+(f.uid===id&&typeof f.pts==="number"?f.pts:0),0);
const LIQ=()=>(S.config&&S.config.liq)||{};const isLiq=i=>Object.prototype.hasOwnProperty.call(LIQ(),i);
const ranked=()=>Object.keys(S.players).sort((a,b)=>(isLiq(a)-isLiq(b))||pts(b)-pts(a));
const ended=()=>S.config.end&&now()>new Date(S.config.end+"T23:59:59").getTime();
function alive(e){const d=E[e.k];return !(d&&d.hours&&e.ts+d.hours*36e5<now())}
const effs=p=>(p.eff||[]).filter(alive);
const has=(p,k)=>effs(p).some(e=>e.k===k);
const getE=(p,k)=>effs(p).find(e=>e.k===k);
function take(p,k){const i=(p.eff||[]).findIndex(e=>e.k===k&&alive(e));if(i<0)return null;return p.eff.splice(i,1)[0]}
function takeAll(p,k){const out=(p.eff||[]).filter(e=>e.k===k);p.eff=(p.eff||[]).filter(e=>e.k!==k);return out}
const posE=p=>effs(p).filter(e=>E[e.k]&&E[e.k].c==="pos");
const negE=p=>effs(p).filter(e=>E[e.k]&&(E[e.k].c==="neg"||E[e.k].c==="vile"));
function globals(){return (S.config.globals||[]).filter(g=>g.until>now())}
function vileLimit(p){return 4+(has(p,"target")?1:0)}
function vileCount(p){return (p.vile||[]).filter(t=>t>now()-864e5).length}
function newPlayer(){return{joined:now(),phase:"idle",owed:2,card:null,game:null,eff:[],cr:{n:0,g:0,v:0},mini:[],streak:0,done:0,drops:0,played:[],vile:[],turnNeg:[],catsUsed:[],turnOrd:0}}

/* ---------- очки ---------- */
function ladder(T){let s=0;for(let h=0;h<T;h++){const part=Math.min(1,T-h);s+=part*(h<5?3:h<10?4:h<15?5:6)}return s}
/* бонусы — проценты от очков за время, чтобы короткие игры не перевешивали длинные */
const ageK=y=>!y?0:y<2000?25:y<=2005?18:y<=2011?12:y<=2017?6:y<=2021?3:0;
const fameK=f=>f<30?15:f<200?10:f<1000?5:0;
const DROP=.35,DROP_PLAID=.15;/* доля максимума, которая теряется при дропе */
const FIX=()=>Math.max(0,Math.min(30,S.config.fix==null?5:+S.config.fix));/* фикса за прохождение */
const fixFor=(hl,F0)=>{const F=F0==null?FIX():F0;return hl>=1?F:Math.max(Math.min(2,F),Math.round(F*hl))};
function score(p,game,actual,final){
 if(game.movie)return{total:20,lines:[["Просмотр «"+game.n+"»",20]],notes:[]};
 const hl=game.h;const T=actual==null?hl:(actual>=hl||hl<=5?hl:(actual+hl)/2);
 const tm=Math.round(ladder(T));const prm={time:tm,age:Math.round(tm*ageK(game.y)/100),fame:Math.round(tm*fameK(game.f)/100)};
 const L=[],notes=[];const PN={age:"возраст",fame:"известность"};
 const bon=[];if(game.garland)bon.push("garland");if(has(p,"glint"))bon.push("glint");if(has(p,"holiday"))bon.push("holiday");if(p.card&&p.card.golden)bon.push("golden");
 let off=null;if(has(p,"wind")&&bon.length){if(final){off=rnd(bon);notes.push("Северный ветер погасил: "+({garland:"гирлянду",glint:"глинтвейн",holiday:"личный праздник",golden:"золотую открытку"})[off])}else notes.push("Северный ветер погасит один бонус")}
 const on=k=>bon.includes(k)&&off!==k;
 if(on("glint")){const g=getE(p,"glint");const m=g.up?2.5:2;if(final){const k=rnd(["age","fame"]);prm[k]=Math.round(prm[k]*m);notes.push("Глинтвейн: "+PN[k]+" ×"+m)}else notes.push("Глинтвейн удвоит случайный параметр")}
 if(has(p,"olivie")){if(final){const k=rnd(["age","fame"]);prm[k]=0;notes.push("Переел оливье: "+PN[k]+" не считается")}else notes.push("Оливье обнулит случайный параметр")}
 if(has(p,"half")){prm.age=Math.floor(prm.age/2);prm.fame=Math.floor(prm.fame/2);notes.push("Полбатона: возраст и известность пополам")}
 const fx=fixFor(hl);if(actual!=null&&T<hl)notes.push("Налог за скилл: прошёл за "+fmtH(actual)+" при HLTB "+fmtH(hl)+" — засчитано среднее "+fmtH(T));L.push(["Прохождение",fx],["Время ("+fmtH(T)+(actual!=null&&T<hl?", налог за скилл":"")+")",prm.time],["Возраст ("+(game.y||"?")+", +"+ageK(game.y)+"%)",prm.age],["Известность (+"+fameK(game.f)+"%)",prm.fame]);
 let sum=fx+prm.time+prm.age+prm.fame;
 const tx=takeAllCount(p,"ntax");if(tx){L.push(["Новогодний налог",-6*tx]);sum-=6*tx}
 let pct=0;const PL=[];
 
 if(on("garland")){const v=game.garland;pct+=v;PL.push("гирлянда +"+v+"%")}
 const gl=globals().map(g=>({k:g.k,cat:g.cat}));
 if(on("holiday")){const h=getE(p,"holiday");gl.push({k:h.data&&h.data.g,cat:h.data&&h.data.cat,personal:1})}
 let shorty=0;
 gl.forEach(g=>{const mark=g.personal?" (личный)":"";
  if(g.k==="oldies"&&game.y<2012){pct+=15;PL.push("стариковский беспредел +15%"+mark)}
  if(g.k==="youth"&&game.y>=2012){pct+=10;PL.push("молодёжный рейв +10%"+mark)}
  if(g.k==="fever"&&game.tags&&catOf(game.tags)===g.cat){pct+=10;PL.push("тематическая лихорадка +10%"+mark)}
  if(g.k==="shorty"&&hl<8){pct+=30;PL.push("эпидемия коротышей +30%"+mark)}});
 if(pct){const add=Math.round(sum*pct/100);L.push(["Проценты: "+PL.join(", "),add]);sum+=add}
 if(has(p,"ice")){if(actual!=null&&actual<hl-3){const v=Math.min(10,Math.round(sum*.2));L.push(["Скользкий лёд −20%",-v]);sum-=v}else if(actual==null)notes.push("Скользкий лёд, если пройдёшь сильно быстрее HLTB")}
 if(on("golden")){L.push(["Золотая открытка",5]);sum+=5}
 if(shorty){L.push(["Эпидемия коротышей",shorty]);sum+=shorty}
 if(has(p,"bill")){const v=hl<=10?3:hl<=20?6:9;L.push(["Счёт за ЖКХ",-v]);sum-=v}
 return{total:Math.round(sum),lines:L,notes};
}
function takeAllCount(p,k){return effs(p).filter(e=>e.k===k).length}
const authorReward=r=>r>=10?5:r>=9?4:r>=7?3:r>=5?1:0;
function maxOf(p,g){return score(p,g,null,false).total}

/* ---------- условия открыток ---------- */
function condRows(cond){
 const r=[];if(!cond)return r;
 r.push(["Теги",cond.tags&&cond.tags.length?cond.tags.map(tagRu).join(" + "):"любые"]);
 r.push(["Длительность",cond.h!=null?P.HOURS[cond.h][0]:"любая до 30 ч"]);
 r.push(["Годы",cond.y!=null?P.YEARS[cond.y][0]:"любые"]);
 r.push(["Metacritic",Array.isArray(cond.mc)?cond.mc[0]+"–"+cond.mc[1]:"любой"]);
 if(cond.dev)r.push(["Студия",cond.dev]);
 if(cond.custom)r.unshift(["Свой жанр",cond.custom]);
 return r;
}
function fxRows(p){
 const r=[];effs(p).forEach(e=>{
  if(e.k==="theme")r.push(["Тематический утренник","одна категория жанров"]);
  if(e.k==="oldtales")r.push(["Дедушкины сказки","только до 2012"]);
  if(e.k==="disco")r.push(["Молодёжная дискотека","только с 2012"]);
  if(e.k==="chest")r.push(["Мешок с хламом","30% на случайную игру"]);
  if(e.k==="snowball")r.push(["Снежок",e.data&&e.data.l||"жёсткое условие"]);
 });return r;
}
function buildFilter(cond){
 const F={};if(!cond)return F;
 if(cond.tags&&cond.tags.length)F.tags=cond.tags.map(t=>TIDX[t]).filter(i=>i!=null);
 F.h=cond.h!=null?P.HOURS[cond.h].slice(1):[0,30];
 if(cond.y!=null)F.y=P.YEARS[cond.y].slice(1);
 if(Array.isArray(cond.mc))F.mc=cond.mc;
 if(cond.dev){const i=DEVS.indexOf(cond.dev);if(i>=0)F.dev=i}
 return F;
}
function match(g,F){
 if(F.tags&&!F.tags.every(i=>g.t.includes(i)))return false;
 if(F.h&&(g.h<F.h[0]||g.h>F.h[1]))return false;
 if(F.y&&(g.y<F.y[0]||g.y>F.y[1]))return false;
 if(F.mc&&(!g.m||g.m<F.mc[0]||g.m>F.mc[1]))return false;
 if(F.dev!=null&&g.d!==F.dev)return false;
 if(F.cat!=null&&catOf(tagNames(g))!==F.cat)return false;
 if(F.fx){for(const [k,v] of Object.entries(F.fx)){if(k==="y"&&(g.y<v[0]||g.y>v[1]))return false;if(k==="h"&&(g.h<v[0]||g.h>v[1]))return false}}
 return true;
}
const countFor=cond=>{if(!S.gamesReady)return 0;const F=buildFilter(cond);let n=0;for(const g of G)if(match(g,F))n++;return n};

/* ---------- действия ---------- */
function guard(){if(ended()){toast("Ивент завершён");return false}if(S.me&&isLiq(S.me)){toast("Ты ликвидирован"+(LIQ()[S.me]?": "+LIQ()[S.me]:""));return false}if(!S.canWrite){toast("Нужна роль «Редактор»");return false}return true}
async function join(){if(!guard())return;await savePlayer(newPlayer());addFeed({uid:S.me,msg:"{a} вступает в папсназ"})}
async function putCard(card){
 if(!guard())return false;
 if(!card.golden){const p=me();if(!p)return false;if(!(p.owed>0)){toast("Новую открытку можно положить только после прохождения игры");return false}}
 await S.db.collection("cards").add({author:S.me,ts:now(),status:"bag",takenBy:null,...card}).catch(err);
 const p=me();if(p&&p.owed>0&&!card.golden){const q=clone(p);q.owed--;await savePlayer(q)}
 addFeed({uid:S.me,msg:card.golden?"{a} подкладывает в мешок золотую открытку":"{a} кладёт в мешок открытку"});
 toast("Открытка в мешке!");return true;
}
async function takeCard(c){
 const ref=S.db.collection("cards").doc(c.id);
 try{const l=await ref.acquire({holder:S.me,ttlMs:5000});if(!l.acquired)return false;const s=await ref.get();if(!s.exists||s.data().status!==(c.status||"bag"))return false;await ref.update({status:"taken",takenBy:S.me,takenAt:now()});return true}catch(e){return false}
}
function blockers(p){const b=[];const c=p.cr||{};if((c.n||0)+(c.g||0)+(c.v||0))b.push("открой все хлопушки");if((p.mini||[]).length)b.push("сыграй мини-игры");if(p.owed>0)b.push("положи открытку в мешок");return b}
const PITYN=()=>{const v=S.config.pity;return v==null?3:Math.max(0,Math.min(50,+v))};/* 0 = гарантии нет */
const goldChance=()=>Math.max(0,Math.min(100,S.config.goldChance==null?10:+S.config.goldChance))/100;
async function draw(){
 if(!guard())return;const p0=me();const bl=blockers(p0);if(bl.length)return toast("Сначала "+bl.join(", "));
 const mix=a=>a.sort(()=>Math.random()-.5);
 const pers=S.cards.filter(c=>c.status==="personal"&&c.target===S.me).sort((a,b)=>a.ts-b.ts);
 for(const c of pers){if(c.fake){if(await takeCard(c)){const p=clone(me());p.card={id:c.id,author:c.author,golden:false,task:"",cond:c.cond||null,note:c.note||""};p.phase="card";p.turnNeg=[];p.turnOrd=0;p.rerolls=maxRR();p.sinceGold=(p.sinceGold||0)+1;take(p,"impostor");
   await savePlayer(p);addFeed({uid:S.me,b:c.author,msg:"{a} вытягивает открытку от {b}"});return}continue}
  if(await takeCard(c)){const p=clone(me());p.card={id:c.id,author:c.author,golden:false,personal:true,task:c.task||"",cond:null,note:""};p.phase="card";p.turnNeg=[];p.turnOrd=0;p.rerolls=maxRR();take(p,"namecard");
  await savePlayer(p);addFeed({uid:S.me,b:c.author,msg:"{a} вытягивает ИМЕННУЮ открытку от {b}: «"+(c.task||"")+"»"});return}}
 const normal=mix(S.cards.filter(c=>c.status==="bag"&&c.author!==S.me&&!c.golden));
 const golds=mix(S.cards.filter(c=>c.status==="bag"&&c.golden));
 const ticket=has(p0,"goldticket"),pity=PITYN()>0&&(p0.sinceGold||0)>=PITYN();
 let why=ticket?"по золотому билету":pity?"гарантированно после "+PITYN()+" открыток":"";
 const peek=has(p0,"peek")&&normal.length>=2&&!ticket&&!pity;
 let gold=golds.length>0&&(ticket||pity||(!peek&&Math.random()<goldChance()));
 if(peek&&!gold){const opts=normal.slice(0,3);const pick=await choose("Подсмотрел в мешок","Выбери открытку. Если закроешь окно — возьмётся случайная из трёх.",opts.map(c=>({v:c.id,html:`<b>от ${esc(nm(c.author))}</b><br><span class="muted">${condRows(c.cond||{}).map(r=>esc(r[0]+": "+r[1])).join(" · ")}</span>`})));
  const c=opts.find(x=>x.id===pick)||rnd(opts);
  if(await takeCard(c)){const p=clone(me());p.card={id:c.id,author:c.author,golden:false,task:"",cond:c.cond||null,note:c.note||""};p.phase="card";p.turnNeg=[];p.turnOrd=0;p.rerolls=maxRR();p.sinceGold=(p.sinceGold||0)+1;take(p,"peek");
   await savePlayer(p);addFeed({uid:S.me,b:c.author,msg:"{a} подсматривает в мешок и берёт открытку от {b}"});return}
  return toast("Эту открытку уже забрали — тяни ещё раз")}
 if(!gold&&!normal.length){if(golds.length){gold=true;why="мешок пуст"}else return toast(S.cards.some(c=>c.status==="bag"&&c.author===S.me)?"В мешке только твои открытки — свои вытянуть нельзя, нужны открытки других":"В мешке нет открыток — подожди, пока друзья подкинут")}
 if((ticket||pity)&&!golds.length)toast("Золотых открыток в запасе нет — тянем обычную");
 for(const c of (gold?golds:normal)){if(await takeCard(c)){
  const p=clone(me());p.card={id:c.id,author:c.author,golden:!!c.golden,task:c.task||"",cond:c.cond||null,note:c.note||""};p.phase="card";p.turnNeg=[];p.turnOrd=0;p.rerolls=maxRR();
  if(c.golden){p.sinceGold=0;if(ticket)take(p,"goldticket")}else p.sinceGold=(p.sinceGold||0)+1;
  await savePlayer(p);addFeed({uid:S.me,b:c.author,msg:c.golden?"{a} вытягивает ЗОЛОТУЮ открытку"+(why?" ("+why+")":""):"{a} вытягивает открытку от {b}"});return}}
 toast("Открытку перехватили прямо из-под носа, попробуй ещё");
}
async function roll(reroll){
 if(!guard()||!S.gamesReady)return;let p=clone(me());
 const F=buildFilter(p.card.cond);const fx={};const fromFx=[];
 const theme=take(p,"theme");if(theme){let free=P.CATS.map((c,i)=>i).filter(i=>!(p.catsUsed||[]).includes(i));if(!free.length){p.catsUsed=[];free=P.CATS.map((c,i)=>i)}const c=rnd(free);p.catsUsed=[...(p.catsUsed||[]),c];F.cat=c;fromFx.push("cat")}
 if(take(p,"oldtales")){fx.y=[0,2011];fromFx.push("fx")}
 if(take(p,"disco")){fx.y=[2012,2100];fromFx.push("fx")}
 takeAll(p,"snowball").forEach(s=>{if(s.data&&s.data.f){fx[s.data.f]=s.data.v;fromFx.push("fx")}});
 if(Object.keys(fx).length)F.fx=fx;
 const chest=take(p,"chest");
 const played=new Set((p.played||[]).map(norm));
 const pool=G.filter(g=>!played.has(norm(g.n)));
 let list,relaxed=[],chestHit=false;
 if(chest&&Math.random()<.3){chestHit=true;list=pool.filter(g=>g.h>=4&&g.h<=30)}
 else{list=pool.filter(g=>match(g,F));
  for(const f of ["mc","dev","y","h","tags","cat","fx"]){if(list.length)break;if(F[f]==null)continue;delete F[f];relaxed.push(f);list=pool.filter(g=>match(g,F))}}
 if(!list.length)return toast("Даже Дед Мороз ничего не нашёл — напиши судье");
 const pick=rnd(list);
 const garl=p.game&&p.game.garland;
 if(p.rerolls==null)p.rerolls=maxRR();
 p.game={...gameObj(pick),at:now(),garland:reroll?garl||0:(p.pendingGarland||0),rf:{F,relaxed,chest:chestHit},seen:[pick.n]};delete p.pendingGarland;p.phase="play";
 await savePlayer(p);addFeed({uid:S.me,msg:(chestHit?"Мешок с хламом! ":"")+"{a} получает игру «"+pick.n+"»"});
 await snowfall(list,pick,relaxed,chestHit);
}
const maxRR=()=>{const v=S.config.rerolls;return v==null||+v<0?-1:Math.min(9,+v)};/* -1 = бесконечно */
const rrLeft=p=>maxRR()<0||(p&&p.rerolls<0)?"∞":String((p&&p.rerolls)||0);
function rerollList(p){const g=p.game;if(!g||!g.rf)return[];const played=new Set([...(p.played||[]),...(g.seen||[])].map(norm));const pool=G.filter(x=>!played.has(norm(x.n)));
 return g.rf.chest?pool.filter(x=>x.h>=4&&x.h<=30):pool.filter(x=>match(x,g.rf.F))}
const canReroll=p=>!!(p&&p.phase==="play"&&p.game&&p.game.rf&&!p.game.movie&&(maxRR()<0||p.rerolls<0||(p.rerolls||0)>0));
async function doReroll(){/*возвращает {list,pick} или null*/
 if(!guard()||!S.gamesReady)return null;const p=clone(me());if(!canReroll(p))return null;
 const list=rerollList(p);if(!list.length){toast("Больше нечего перебросить — других подходящих игр нет");return null}
 const old=p.game.n,pick=rnd(list);
 p.game={...p.game,...gameObj(pick),at:now(),seen:[...(p.game.seen||[]),pick.n]};if(maxRR()>=0&&p.rerolls>0)p.rerolls-=1;
 await savePlayer(p);addFeed({uid:S.me,msg:"{a} перебрасывает «"+old+"» и получает «"+pick.n+"»"});return{list,pick}}
const isManual=c=>!!(c&&(c.golden||c.personal||(c.cond&&c.cond.custom)));
async function pickGolden(g){/*ручной выбор: золотая или свой жанр*/
 if(!guard())return;const p=clone(me());
 if(p.card&&!p.card.golden&&!p.card.personal)["theme","oldtales","disco","snowball","chest"].forEach(k=>takeAll(p,k));
 p.game={...g,at:now(),garland:p.pendingGarland||0};delete p.pendingGarland;p.phase="play";
 await savePlayer(p);addFeed({uid:S.me,msg:"{a} "+(p.card&&p.card.golden?"выбирает по золотой открытке":p.card&&p.card.personal?"выбирает по именной открытке":"роллит на PickAGame")+" «"+g.n+"»"});
}
const cardSnap=c=>c?{author:c.author||null,golden:!!c.golden,personal:!!c.personal,task:c.task||"",cond:c.cond||null,note:c.note||""}:null;
function cardPeek(c,label){if(!c)return"";const body=(c.golden||c.personal)?`<div class="cond"><span>Задание</span><b>${esc(c.task||"—")}</b></div>`:(c.cond?condRows(c.cond).map(r=>`<div class="cond"><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join(""):`<p class="muted">Без условий</p>`);
 return `<details class="cpeek" data-pk="${hash((label||"")+JSON.stringify(c))}"><summary>${esc(label||"Открытка")} ${c.golden?"· золотая ":c.personal?"· именная ":""}от ${esc(nm(c.author))}</summary><div class="cpeek-b">${body}${c.note?`<p><q>${esc(c.note)}</q></p>`:""}</div></details>`}
function swapForm(){
 const p=me();if(!p||!p.game)return;const old=p.game;
 openDlg(`<h2>Заменить игру</h2><p class="muted">Сейчас: «${esc(old.n)}». Впиши игру, на которую меняешь, — например, другое издание, ремастер или то, чего нет в базе. Если такая игра есть в базе, часы и год подтянутся сами.</p>
 <div class="lab" style="margin-top:8px">Название</div><input type="text" id="swN" maxlength="120" placeholder="Название игры" autocomplete="off"><div id="swHint" class="muted" style="font-size:13px;min-height:1.2em;margin-top:4px"></div>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px"><div><div class="lab">Время по HLTB</div>${hmHTML("swT")}</div><div><div class="lab">Год выхода</div><input type="number" id="swY" min="1970" max="2030" step="1" placeholder="2015"></div></div>
 <div class="acts" style="justify-content:flex-end;margin-top:14px"><button class="btn ghost" data-close>Отмена</button><button class="btn" id="swOk">Заменить</button></div>`);
 const N=$("#swN"),Y=$("#swY"),hint=$("#swHint");let found=null;
 N.oninput=()=>{const v=norm(N.value.trim());found=v?G.find(g=>norm(g.n)===v)||null:null;
  if(found){hmSet("swT",found.h);Y.value=found.y;hint.textContent="Нашлась в базе: "+found.n+" · "+found.y+" · "+fmtH(found.h)}else hint.textContent=N.value.trim()?"В базе нет — впиши время и год сам (смотри на HLTB)":""};
 N.focus();
 $("#swOk").onclick=async()=>{const n=N.value.trim(),h=hmRead("swT"),y=+Y.value;if(!n)return toast("Впиши название");if(!found&&(!(h>0)||!(y>1970)))return toast("Впиши время и год");
  if(norm(n)===norm(old.n))return toast("Это та же игра");
  const q=clone(me());if(!q||!q.game)return closeDlg();
  const base=found?gameObj(found):{n,h,y,f:100,m:0,tags:[],dev:"",manual:1};
  if(found&&h>0)base.h=h;
  q.game={...q.game,...base,n:base.n,at:now(),swapped:old.n};q.game.seen=[...(old.seen||[]),base.n];
  await savePlayer(q);addFeed({uid:S.me,msg:"{a} заменяет «"+old.n+"» на «"+base.n+"»"});closeDlg();toast("Игра заменена")};
}
async function complete(actual,rating,review){
 if(!guard())return;let p=clone(me());const g=p.game;if(!g)return;
 const res=score(p,g,actual,true);
 const ann=[];
 await addFeed({uid:S.me,pts:res.total,kind:g.movie?"movie":"done",rc:2,rcf:FIX(),game:g.n,card:g.movie?null:cardSnap(p.card),hours:actual,hltb:g.h||null,year:g.y||null,fame:g.f==null?null:g.f,lines:res.lines,notes:res.notes,rating,review:String(review||"").slice(0,3000),msg:g.movie?"{a} смотрит «"+g.n+"»":"{a} проходит «"+g.n+"» за "+fmtH(actual)+", оценка "+rating+"/10"});
 if(p.card&&p.card.author&&p.card.author!==S.me&&!g.movie&&!p.card.golden&&!p.card.personal){const ar=authorReward(rating);if(ar)await addFeed({uid:p.card.author,pts:ar,b:S.me,msg:"{a} получает лапки как автор открытки: {b} оценил игру на "+rating+"/10"})}
 for(const t of effs(p).filter(e=>e.k==="ntax"&&e.from))await addFeed({uid:t.from,pts:3,b:S.me,msg:"{a} собирает новогодний налог с {b}"});
 // хлопушки
 if(!g.movie){
  const hh=Math.min(actual,g.h);const ord=1+Math.min(3,Math.floor(g.h/10));
  let gift=1+(hh>=15?1:0)+(hh>=25?1:0);if(globals().some(x=>x.k==="double"))gift*=2;
  if(has(p,"lostgift")||has(p,"holebag")){gift=0;ann.push("Подарочная хлопушка потеряна")}
  p.streak=(p.streak||0)+1;const v=p.streak%3===0?1:0;
  p.cr={n:(p.cr.n||0)+ord,g:(p.cr.g||0)+gift,v:(p.cr.v||0)+v};p.turnOrd=ord;
  ann.push("Хлопушки: обычных "+ord+", подарочных "+gift+(v?", чахликова 1":""));
 }
 ["glint","olivie","half","ntax","wind","ice","bill","holiday","hangover","lostgift","holebag","hard"].forEach(k=>takeAll(p,k));clearOn(p);
 p.played=[...(p.played||[]),g.n];p.done=(p.done||0)+1;p.owed=(p.owed||0)+(g.movie?0:1);p.phase="idle";p.card=null;p.game=null;
 await savePlayer(p);
 showResult(res,ann,g);
}
function reviewDlg(id,fresh,gn){const f=S.feed.find(x=>x.id===id);const game=f?f.game:gn||"";const cur=f&&f.review||"";
 const go=()=>{openDlg(`<h2>Рецензия на «${esc(game)}»</h2><p class="muted">${fresh?"Игра дропнута. Напиши, почему бросил — необязательно.":"Рецензия на дропнутую игру. Лапки это не меняет."}</p><label class="fld" style="margin-top:10px">Пара слов об игре<textarea id="rvT" maxlength="3000" rows="5">${esc(cur)}</textarea></label><div class="acts"><button class="btn" id="rvOk">Сохранить</button><button class="btn ghost sm" data-close>${fresh?"Пропустить":"Отмена"}</button></div>`);
  $("#rvOk").onclick=async()=>{const t=$("#rvT").value.trim().slice(0,3000);closeDlg();await S.db.collection("feed").doc(id).update({review:t}).catch(err);const x=S.feed.find(y=>y.id===id);if(x)x.review=t;toast(t?"Рецензия сохранена":"Рецензия удалена");schedule()}};
 if(fresh&&dlg.open){dlg.addEventListener("close",go,{once:true})}else go()}
async function dropGame(){
 if(!guard())return;let p=clone(me());const g=p.game;if(!g)return;
 const mx=Math.max(0,maxOf(p,g));let rate=DROP;const pl=getE(p,"plaid"),sl=getE(p,"slide");
 if(pl&&sl){take(p,"plaid");take(p,"slide")}else if(pl){take(p,"plaid");rate=pl.up?0:DROP_PLAID}else if(sl){take(p,"slide");rate=1}
 const loss=Math.round(mx*rate);const pun=(S.config.punish||[]).length?rnd(S.config.punish):"Судья ещё не добавил наказаний — придумает сам";
 const dref=await addFeed({uid:S.me,pts:-loss,kind:"drop",rc:2,rcf:FIX(),rcr:DROP,game:g.n,hltb:g.h||null,year:g.y||null,fame:g.f==null?null:g.f,maxPts:mx,rr:rate,card:cardSnap(p.card),punish:pun,msg:"{a} дропает «"+g.n+"». Наказание: "+pun});
 ["ntax","half","wind"].forEach(k=>takeAll(p,k));
 clearOn(p);p.played=[...(p.played||[]),g.n];p.drops=(p.drops||0)+1;p.streak=0;p.phase="idle";p.card=null;p.game=null;
 await savePlayer(p);
 openDlg(`<h2>Дроп</h2><p>Минус ${mand(loss)} (${Math.round(rate*100)}% от максимума ${mx}).</p><div class="golden"><div class="lab">Наказание</div><div class="task">${esc(pun)}</div></div><div class="acts"><button class="btn" data-close>Принято</button></div>`);
 if(dref&&dref.id)reviewDlg(dref.id,true,g.n);
}

/* ---------- получение эффектов ---------- */
async function gain(k,from){
 let p=clone(me());const e=E[k];if(!e)return;const msgs=[];let pts=0;
 const isNeg=e.c==="neg"||e.c==="vile";
 if(isNeg){const h=getE(p,"honey");if(h){if(h.up&&!h.used){h.used=1}else take(p,"honey");await savePlayer(p);addFeed({uid:S.me,msg:"{a}: чай с мёдом отвёл «"+e.n+"»"});return"Чай с мёдом заблокировал эффект"}}
 const others=Object.keys(S.players).filter(i=>i!==S.me);
 const losePos=async(all)=>{if(has(p,"valenki")){take(p,"valenki");msgs.push("Валенки защитили ваши эффекты");return}const ps=posE(p);if(!ps.length)return;if(all){p.eff=p.eff.filter(x=>!(E[x.k]&&E[x.k].c==="pos"));msgs.push("Потеряны все положительные эффекты")}else{const x=rnd(ps);p.eff.splice(p.eff.indexOf(p.eff.find(y=>y===x||y.id===x.id)),1);msgs.push("Потерян эффект «"+E[x.k].n+"»")}};
 switch(k){
  case"gift4":pts=4;break;case"sock2":pts=2;break;case"coal":pts=-3;break;
  case"place":pts=ranked().indexOf(S.me)+1;break;
  case"carol":{const o=others.length?S.players[rnd(others)]:null;pts=o?posE(o).length:0;break}
  case"swap":pts=negE(p).length-posE(p).length;break;
  case"coat":{const lim=vileLimit(p);const c=vileCount(p);for(let i=0;i<Math.min(2,lim-c);i++)p.vile=[...(p.vile||[]),now()];break}
  case"nohat":p.vile=[];break;
  case"grinchbox":p.cr={...p.cr,v:(p.cr.v||0)+1};break;
  case"taxman":pts=-Math.floor((p.turnOrd||0)/3);break;
  case"salad":{const all=effs(p);if(all.length){const x=rnd(all);p.eff.splice(p.eff.indexOf(x),1);msgs.push("Сброшен эффект «"+E[x.k].n+"»")}break}
  case"flu":await losePos(true);break;
  case"cold":await losePos(false);break;
  case"mask":{const o=others.filter(i=>posE(S.players[i]).length);if(!o.length){msgs.push("Копировать нечего");break}const src=rnd(o);const opts=[...new Set(posE(S.players[src]).map(x=>x.k))];
   const ch=await choose("Маска Деда Мороза","Эффекты участника "+nm(src)+" — выбери, какой скопировать",opts.map(x=>({v:x,html:med(x)+" <b>"+esc(E[x].n)+"</b>"})));
   if(ch){p=clone(me());addE(p,ch);msgs.push("Скопирован «"+E[ch].n+"»")}break}
  case"diy":{await savePlayer(p);await receiveVile(rnd(VILE),S.me);return"Гадость прилетела в вас"}
  case"honey":{const n=negE(p);if(n.length){const x=rnd(n);p.eff.splice(p.eff.indexOf(x),1);msgs.push("Снят эффект «"+E[x.k].n+"»")}else addE(p,"honey");break}
  default:
   if(e.t==="mini"){p.mini=[...(p.mini||[]),k];msgs.push("Мини-игра ждёт тебя в штабе")}
   else addE(p,k,{from});
 }
 if(e.c==="neg")p.turnNeg=[...(p.turnNeg||[]),k];
 await savePlayer(p);
 if(pts)addFeed({uid:S.me,pts,msg:"{a}: «"+e.n+"»"});
 return msgs.join(". ");
}
function addE(p,k,extra){
 const e={id:uid(),k,ts:now(),...(extra||{})};if(e.from===undefined)delete e.from;
 if(k==="holiday"){e.data={g:rnd(["shorty","oldies","youth","fever"]),cat:Math.floor(Math.random()*P.CATS.length)}}
 if(k==="recipe"){const u=effs(p).filter(x=>P.UPG.includes(x.k)&&!x.up);if(u.length){rnd(u).up=1;return}}
 if(P.UPG.includes(k)&&has(p,"recipe")){take(p,"recipe");e.up=1}
 p.eff=[...(p.eff||[]),e];
}
const POOL=c=>Object.keys(E).filter(k=>E[k].c===c);
const VILE=POOL("vile");
function rollOrdinary(p){
 const held=new Set(effs(p).map(e=>e.k));const damp=has(p,"damp");
 const okPos=POOL("pos").filter(k=>E[k].t==="inst"||!held.has(k));
 const okNeg=POOL("neg").filter(k=>!(p.turnNeg||[]).includes(k));
 const r=Math.random()*100;let c=damp?(r<50?"neu":"neg"):(r<40?"pos":r<70?"neu":"neg");
 const pool=c==="pos"?okPos:c==="neg"?okNeg:POOL("neu");return rnd(pool.length?pool:POOL("neu"));
}
async function openCracker(t){
 if(!guard())return;let p=clone(me());if(!(p.cr&&p.cr[t]>0))return;
 p.cr={...p.cr,[t]:p.cr[t]-1};
 let k,special=null;
 if(t==="n"){k=rollOrdinary(p);if(has(p,"damp"))take(p,"damp");
  const eg=has(p,"elfgift"),et=has(p,"elftrick");if(eg)take(p,"elfgift");if(et)take(p,"elftrick");
  if(eg&&E[k].c==="neg")special=["Подарок от эльфов","+4 лапки вместо «"+E[k].n+"»",4];
  else if(et&&E[k].c==="pos")special=["Эльфийская подстава","−3 лапки вместо «"+E[k].n+"»",-3];}
 else if(t==="g"){const held=new Set(effs(p).map(e=>e.k));const ok=POOL("pos").filter(x=>E[x].t==="inst"||!held.has(x));k=rnd(ok)}
 else k=rnd(VILE);
 await savePlayer(p);
 if(special){await addFeed({uid:S.me,pts:special[2],msg:"{a}: «"+special[0]+"»"});return crackerDlg(t,null,special)}
 if(t==="v")return crackerDlg(t,k,null,true);
 const m=await gain(k);crackerDlg(t,k,null,false,m);
}
async function throwVile(k){
 const others=Object.keys(S.players).filter(i=>i!==S.me);
 if(!others.length){toast("Не в кого кидать — гадость сгорела");return}
 const shootable=(p=>effs(p).filter(e=>E[e.k]&&(E[e.k].c==="pos"||E[e.k].c==="neu")));
 if(k==="mgun"){const ok=others.filter(i=>shootable(S.players[i]).length);if(!ok.length){toast("Ни у кого нет эффектов, которые можно отстрелить — пулемёт сгорел");return}
  let target=await choose(E[k].n,"В кого стреляем?",ok.map(i=>({v:i,html:`<b>${esc(nm(i))}</b> <span class="muted">эффектов на выбор: ${shootable(S.players[i]).length} · гадостей за сутки ${vileCount(S.players[i])}/${vileLimit(S.players[i])}</span>`})));target=target||rnd(ok);
  const list=shootable(S.players[target]);let eid=await choose("Что отстреливаем у "+nm(target)+"?","Эффект пропадёт без срабатывания.",list.map(e=>({v:e.id,html:`<b>${esc(E[e.k].n)}</b> <span class="muted">${esc(P.CAT_1[E[e.k].c]||"")}</span>`})));eid=eid||rnd(list).id;
  const en=(list.find(e=>e.id===eid)||{}).k;
  await send({target,from:S.me,kind:"vile",key:k,eid});addFeed({uid:S.me,b:target,msg:"{a} стреляет из «Пулемёта констебля» в {b} по «"+(E[en]?E[en].n:"эффекту")+"»"});return}
 const tg=await choose(E[k].n,"В кого кидаем?",others.map(i=>({v:i,html:`<b>${esc(nm(i))}</b> <span class="muted">гадостей за сутки ${vileCount(S.players[i])}/${vileLimit(S.players[i])}</span>`})));
 const target=tg||rnd(others);
 let cond=null;if(k==="impostor"){const T={tags:[],h:null,y:null,mc:null,dev:null,custom:null};
  cond=await new Promise(res=>{let done=false;const draw=()=>{const n=countFor(T);openDlg(`<h2>Открытка для ${esc(nm(target))}</h2><p class="muted">Собери условия. ${esc(nm(target))} вытянет её следующей, и она будет выглядеть как обычная открытка от тебя.</p>
   ${P.TAG_GROUPS.map(([g,l])=>`<div class="lab" style="margin-top:8px">${esc(g)}</div><div class="chips">${l.map(t=>`<button class="chip ${T.tags.includes(t)?"on":""}" data-itag="${esc(t)}">${esc(tagRu(t))}</button>`).join("")}</div>`).join("")}
   <div class="grid3" style="margin-top:10px"><label class="fld">Длительность<select id="imH"><option value="">любая</option>${P.HOURS.map((h,i)=>`<option value="${i}"${T.h===i?" selected":""}>${esc(h[0])}</option>`).join("")}</select></label><label class="fld">Годы<select id="imY"><option value="">любые</option>${P.YEARS.map((y,i)=>`<option value="${i}"${T.y===i?" selected":""}>${esc(y[0])}</option>`).join("")}</select></label><div class="fld">Подходит игр<b>${n}</b></div></div>
   <div class="acts"><button class="btn" id="imOk"${n<3?" disabled":""}>Отправить</button></div>${n<3?`<p class="muted">Нужно хотя бы 3 подходящие игры</p>`:""}`);
   dlgBody.querySelectorAll("[data-itag]").forEach(b=>b.onclick=()=>{const t=b.dataset.itag;T.tags=T.tags.includes(t)?T.tags.filter(x=>x!==t):[...T.tags,t].slice(0,3);draw()});
   $("#imH").onchange=e=>{T.h=e.target.value===""?null:+e.target.value;draw()};$("#imY").onchange=e=>{T.y=e.target.value===""?null:+e.target.value;draw()};
   $("#imOk").onclick=()=>{done=true;closeDlg();res({...T})}};
   draw();dlg.addEventListener("close",function h(){if(done)return;if(!dlg.open)res(null)},{once:true})});
  if(!cond){toast("Самозванец передумал — гадость сгорела");return}}
 let task=null;if(k==="namecard"){task=await new Promise(res=>{openDlg(`<h2>Именная открытка для ${esc(nm(target))}</h2><p class="muted">Напиши задание, которое ${esc(nm(target))} должен будет пройти следующей открыткой. Игру под задание он выберет сам. Без жести, которую нельзя выполнить.</p><textarea id="ncT" maxlength="200" placeholder="Пройди самую длинную игру Ubisoft, которую найдёшь"></textarea><div class="acts" style="justify-content:flex-end"><button class="btn" id="ncOk">Отправить</button></div>`);
   $("#ncOk").onclick=()=>{const v=$("#ncT").value.trim();if(!v)return toast("Впиши задание");closeDlg();res(v)};dlg.addEventListener("close",()=>res($("#ncT")?$("#ncT").value.trim():null),{once:true})});
  if(!task)task="Пройди игру, которую выберет "+nm(S.me)}
 await send({target,from:S.me,kind:"vile",key:k,...(task?{task}:{}),...(cond?{cond}:{})});
 addFeed({uid:S.me,b:target,msg:"{a} кидает «"+E[k].n+"» в {b}"});
}
async function receiveVile(k,from,msg){
 let p=clone(me());
 if(vileCount(p)>=vileLimit(p)){addFeed({uid:S.me,b:from,msg:"«"+E[k].n+"» от {b} сгорает: у {a} исчерпан лимит гадостей"});return}
 p.vile=[...(p.vile||[]),now()];
 const h=getE(p,"honey");if(h){if(h.up&&!h.used)h.used=1;else take(p,"honey");await savePlayer(p);addFeed({uid:S.me,b:from,msg:"{a}: чай с мёдом отвёл «"+E[k].n+"» от {b}"});return}
 if(k==="sparkler"){if(has(p,"valenki")){take(p,"valenki")}else{const ps=posE(p);if(ps.length){const x=rnd(ps);p.eff.splice(p.eff.indexOf(x),1)}}}
 else if(k==="impostor"){await S.db.collection("cards").add({author:from,ts:now(),status:"personal",target:S.me,takenBy:null,golden:false,fake:true,cond:(msg&&msg.cond)||{tags:[],h:null,y:null,mc:null,dev:null,custom:null},note:""}).catch(err);addE(p,"impostor",{from})}
 else if(k==="mgun"){if(has(p,"valenki")){take(p,"valenki");addFeed({uid:S.me,b:from,msg:"Валенки {a} выдержали очередь из пулемёта {b}"})}else{const ok=(p=>effs(p).filter(e=>E[e.k]&&(E[e.k].c==="pos"||E[e.k].c==="neu")))(p);const x=ok.find(e=>e.id===(msg&&msg.eid))||null;if(x){p.eff=p.eff.filter(e=>e.id!==x.id);toast("Пулемёт констебля отстрелил: "+E[x.k].n)}}}
 else if(k==="namecard"){await S.db.collection("cards").add({author:from,ts:now(),status:"personal",target:S.me,takenBy:null,golden:false,personal:true,task:(msg&&msg.task)||"Пройди игру на выбор "+nm(from),cond:null,note:""}).catch(err);addE(p,"namecard",{from,data:{l:(msg&&msg.task)||""}})}
 else if(k==="snowball"){const s=rnd([{f:"h",v:[10,60],l:"игры от 10 часов"},{f:"y",v:[0,2005],l:"только игры до 2006 года"}]);addE(p,"snowball",{from,data:s})}
 else addE(p,k,{from});
 await savePlayer(p);toast("В тебя прилетело: "+E[k].n);
}
let proc=false;
async function processInbox(){
 if(proc||!me())return;const mine=S.inbox.filter(m=>m.target===S.me&&!m.done).sort((a,b)=>a.ts-b.ts);if(!mine.length)return;proc=true;
 try{for(const m of mine){await S.db.collection("inbox").doc(m.id).update({done:true}).catch(()=>{});
  if(m.kind==="vile"&&E[m.key])await receiveVile(m.key,m.from,m);
  else if(m.kind==="give"&&E[m.key]){const r=await gain(m.key,m.from);toast("Судья выдал эффект «"+E[m.key].n+"»"+(r?": "+r:""))}
  else if(m.kind==="cracker"&&CR[m.key]){const p=clone(me());p.cr={...p.cr,[m.key]:(p.cr[m.key]||0)+1};await savePlayer(p);toast("Судья выдал хлопушку")}
  else if(m.kind==="setgame"&&m.game&&m.game.n){const p=clone(me());const old=p.game;p.game={...m.game,at:now(),garland:old&&old.garland||0,seen:[m.game.n]};p.phase="play";await savePlayer(p);toast("Судья выдал тебе игру «"+m.game.n+"»")}
  else if(m.kind==="takeeff"&&m.id){const p=clone(me());p.eff=(p.eff||[]).filter(e=>e.id!==m.id);await savePlayer(p)}
  else if(m.kind==="setpity"&&typeof m.since==="number"){const p=clone(me());p.sinceGold=m.since;await savePlayer(p)}
  else if(m.kind==="reset"){const p=clone(me());p.phase="idle";p.card=null;p.game=null;await savePlayer(p);toast("Судья снял твою текущую открытку и игру — можешь тянуть новую")}
 }}finally{proc=false}
}
/* эффекты «на текущую игру»: после применения висят до конца игры, неприменённые не сгорают */
const ONGAME=["matinee","cheat","corp"];
function clearOn(p){p.eff=(p.eff||[]).filter(e=>!(ONGAME.includes(e.k)&&e.on))}
async function useEffect(id){
 if(!guard())return;let p=clone(me());const x=(p.eff||[]).find(e=>e.id===id);if(!x)return;const e=E[x.k];
 const need={play:"play",card:"card",idle:"idle"}[e.ph];
 if(need==="play"&&p.phase!=="play")return toast("Можно только во время игры");
 if(need==="card"&&!(p.phase==="card"))return toast("Можно только когда открытка на руках, до выбора игры");
 if(need==="idle"&&!(p.phase==="idle"&&!blockers(p).length))return toast("Можно вместо новой открытки, когда всё открыто и сыграно");
 if(x.k==="sled"&&p.card&&(p.card.golden||p.card.personal))return toast("Санки не работают на золотых и именных открытках");
 if(x.k==="letter"&&!(p.phase==="play"&&p.game))return toast("Можно только во время игры");
 if(x.on)return toast("Уже действует до конца текущей игры");
 if(ONGAME.includes(x.k)){closeDlg();if(has(p,"hangover")&&Math.random()<.5){p.eff.splice(p.eff.indexOf(x),1);await savePlayer(p);addFeed({uid:S.me,msg:"{a} пытается применить «"+e.n+"», но похмелье берёт своё"});return toast("Похмелье! Эффект сгорел впустую")}
  x.on=1;x.onGame=p.game&&p.game.n||null;await savePlayer(p);addFeed({uid:S.me,msg:"{a} применяет «"+e.n+"» на «"+(p.game&&p.game.n||"текущую игру")+"»"});return toast("Действует до конца текущей игры")}
 p.eff.splice(p.eff.indexOf(x),1);
 if(has(p,"hangover")&&Math.random()<.5){await savePlayer(p);closeDlg();addFeed({uid:S.me,msg:"{a} пытается применить «"+e.n+"», но похмелье берёт своё"});return toast("Похмелье! Эффект сгорел впустую")}
 closeDlg();
 if(x.k==="garland"){p.pendingGarland=x.up?25:15;await savePlayer(p);addFeed({uid:S.me,msg:"{a} включает ёлочную гирлянду"});return}
 if(x.k==="letter"){const old=p.game;p.played=[...(p.played||[]),old.n];addFeed({uid:S.me,msg:"{a} отправляет письмо Деду Морозу и без последствий снимает «"+old.n+"»"});
  if(old.rf&&p.card&&!isManual(p.card)){await savePlayer(p);return roll(true)}
  p.pendingGarland=old.garland||0;p.game=null;p.phase="card";await savePlayer(p);return toast("Игра снята — выбери новую под открытку")}
 if(x.k==="sled"){p.played=[...(p.played||[]),p.game.n];await savePlayer(p);addFeed({uid:S.me,msg:"{a} съезжает на санках с «"+p.game.n+"»"});return roll(true)}
 if(x.k==="ticket"){const wid=uid();await S.db.collection("wheels").doc(wid).set({owner:S.me,status:"collect",ts:now(),result:null});p.phase="wheel";p.wheel=wid;p.card=null;p.game=null;await savePlayer(p);addFeed({uid:S.me,msg:"{a} достаёт Билет на Консткап — предлагайте, что ему посмотреть!"});return}
 await savePlayer(p);addFeed({uid:S.me,msg:"{a} применяет «"+e.n+"»"});toast("Применено: "+e.n);
}
function askMovie(){return new Promise(res=>{openDlg(`<h2>Голубой огонёк</h2><p>Что смотришь? Кино, сериал, мультфильм или аниме общим хронометражем от 1 до 3 часов.</p><input type="text" id="mvN" maxlength="80"><div class="acts"><button class="btn" id="mvOk">Смотрю</button></div>`);
 $("#mvOk").onclick=()=>{const v=$("#mvN").value.trim();if(!v)return toast("Впиши название");done(v)};const done=v=>{dlg.removeEventListener("cancel",c);closeDlg();res(v)};const c=()=>res(null);dlg.addEventListener("cancel",c,{once:true})})}

/* ---------- мини-игры ---------- */
async function finishMini(k,val,label){
 let p=clone(me());const i=(p.mini||[]).indexOf(k);if(i>=0)p.mini.splice(i,1);
 let v=val;const notes=[];
 if(has(p,"cat")){take(p,"cat");v=v>0?0:v*2;notes.push("чёрный кот")}
 if(has(p,"gamer")){v+=1;notes.push("игровик +1")}
 await savePlayer(p);
 await addFeed({uid:S.me,pts:v,msg:"{a} играет в «"+E[k].n+"»: "+label+(notes.length?" ("+notes.join(", ")+")":"")});
 openDlg(`<h2>${esc(E[k].n)}</h2><p class="task">${esc(label)}</p><p>Итог: <b>${v>0?"+":""}${v}</b>${notes.length?" — "+esc(notes.join(", ")):""}</p><div class="acts"><button class="btn" data-close>Дальше</button></div>`);
}
function playMini(k){
 const e=E[k];
 if(e.mode==="self"){openDlg(`<h2>${esc(e.n)}</h2><p>${esc(e.d)}</p>${e.link?`<p><a href="${e.link}" target="_blank" rel="noopener">Открыть игру</a></p>`:""}<div class="lab">Какой результат?</div><div class="res">${e.tbl.map((r,i)=>`<button data-i="${i}"><b>${esc(r[0])}</b> — ${r[1]>0?"+":""}${r[1]}</button>`).join("")}</div>`);
  dlgBody.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{const r=e.tbl[+b.dataset.i];closeDlg();finishMini(k,r[1],r[0])});return}
 if(e.mode==="riddles"){const qs=[...P.RIDDLES].sort(()=>Math.random()-.5).slice(0,5);let i=0,ok=0;
  const step=()=>{if(i>=5){const r=e.tbl[5-ok];closeDlg();return finishMini(k,r[1],"отгадано "+ok+" из 5")}
   openDlg(`<h2>Загадка ${i+1} из 5</h2><p class="task">${esc(qs[i][0])}</p><input type="text" id="rA" autocomplete="off"><div class="acts"><button class="btn" id="rOk">Ответить</button></div><p class="muted">Отгадано: ${ok}</p>`);
   const go=()=>{const a=norm($("#rA").value);const right=qs[i][1].some(x=>norm(x)===a);if(right)ok++;toast(right?"Верно!":"Нет! Ответ: "+qs[i][1][0]);i++;step()};
   $("#rOk").onclick=go;$("#rA").onkeydown=ev=>{if(ev.key==="Enter")go()};$("#rA").focus()};
  return step()}
 if(e.mode==="quiz"){const qs=[...P.QUIZ].sort(()=>Math.random()-.5).slice(0,5);let i=0,ok=0;
  const step=()=>{if(i>=5){const r=e.tbl[5-ok];closeDlg();return finishMini(k,r[1],"верных ответов "+ok+" из 5")}
   const q=qs[i];openDlg(`<h2>Вопрос ${i+1} из 5</h2><p class="task">${esc(q[0])}</p><div class="res">${q[1].map((o,j)=>`<button data-j="${j}">${esc(o)}</button>`).join("")}</div><p class="muted">Верно: ${ok}</p>`);
   dlgBody.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{const right=+b.dataset.j===q[2];if(right)ok++;toast(right?"Верно!":"Нет! Правильно: "+q[1][q[2]]);i++;step()})};
  return step()}
 if(e.mode==="candy"){let drawn=0;const prize=[0,1,2,4,6,10];
  const step=()=>{const bitter=1+drawn,total=6;openDlg(`<h2>Мешок с конфетами</h2><p>В мешке ${total} конфет, горьких: <b>${bitter}</b>. Сейчас на кону: <b>${prize[drawn]}</b>.</p><div class="candy">${Array.from({length:total},(_,j)=>`<button data-j="${j}" aria-label="Конфета ${j+1}"></button>`).join("")}</div><div class="acts">${drawn?`<button class="btn gold" id="cTake">Забрать ${prize[drawn]}</button>`:""}</div>`);
   const tk=$("#cTake");if(tk)tk.onclick=()=>{closeDlg();finishMini(k,prize[drawn],"остановился на "+drawn+" сладких")};
   dlgBody.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{const isBitter=Math.random()<bitter/total;b.classList.add(isBitter?"bitter":"sweet");dlgBody.querySelectorAll("[data-j]").forEach(x=>x.disabled=true);
    setTimeout(()=>{if(isBitter){closeDlg();finishMini(k,-5,"горькая конфета на "+(drawn+1)+"-й попытке")}else{drawn++;if(drawn>=5){closeDlg();finishMini(k,prize[5],"все 5 сладких!")}else step()}},700)})};
  return step()}
}

/* ---------- диалоги и анимации ---------- */
const dlg=$("#dlg"),dlgBody=$("#dlgBody");
function openDlg(html){dlgBody.innerHTML='<button class="x" aria-label="Закрыть" data-close>×</button>'+html;if(!dlg.open)dlg.showModal()}
function closeDlg(){if(dlg.open)dlg.close()}
dlg.addEventListener("click",e=>{if(dlg.dataset.lock)return;if(e.target===dlg||e.target.closest("[data-close]")){closeDlg();dlg.dispatchEvent(new Event("cancel"))}});
function choose(title,sub,opts){return new Promise(res=>{
 openDlg(`<h2>${esc(title)}</h2><p class="muted">${esc(sub)}</p><div class="res">${opts.map((o,i)=>`<button data-i="${i}">${o.html}</button>`).join("")}</div>`);
 const done=v=>{dlgBody.removeEventListener("click",h);dlg.removeEventListener("cancel",c);closeDlg();res(v)};
 const h=e=>{const b=e.target.closest("[data-i]");if(b)done(opts[+b.dataset.i].v)};const c=()=>res(null);
 dlgBody.addEventListener("click",h);dlg.addEventListener("cancel",c,{once:true});
})}
function snowCanvas(cv){const x=cv.getContext("2d");let W,H;const fit=()=>{W=cv.width=cv.clientWidth||520;H=cv.height=cv.clientHeight||340};fit();
 const F=Array.from({length:90},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.2+.5,s:Math.random()*.7+.25,a:Math.random()*6}));
 const tick=t=>{if(!cv.isConnected)return;x.clearRect(0,0,W,H);for(const f of F){f.y+=f.s*(1+f.r*.4);f.x+=Math.sin(t/1400+f.a)*.35;if(f.y>H+4){f.y=-4;f.x=Math.random()*W}x.globalAlpha=.35+f.r*.22;x.fillStyle="#fff";x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill()}x.globalAlpha=1;requestAnimationFrame(tick)};requestAnimationFrame(tick)}
function prefetchCover(n){if(!S.http||COV[n])return;COV[n]=api("GET","cover?name="+encodeURIComponent(n)).then(c=>{COV[n]=c;return c}).catch(()=>{COV[n]={};return {}})}
function sfRun(box,list,pick){return new Promise(done=>{
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;prefetchCover(pick.n);
 box.className="sf2";box.innerHTML=`<canvas class="sn"></canvas><div class="glow"></div><div class="tick"></div><canvas class="sp" width="640" height="340"></canvas>`;
 snowCanvas(box.querySelector(".sn"));
 const W=box.clientWidth||520;
 [...list].sort(()=>Math.random()-.5).slice(0,22).forEach((g,i)=>{const z=Math.random();const f=document.createElement("div");f.className="gf";f.textContent=g.n;
  f.style.cssText=`--x:${Math.round(Math.random()*Math.max(40,W-160))}px;--fs:${(12+z*8).toFixed(1)}px;--bl:${((1-z)*1.6).toFixed(2)}px;--o:${(.45+z*.55).toFixed(2)};--bg:${(.05+z*.1).toFixed(2)};--d:${(4.4-z*1.7).toFixed(2)}s;--dl:${(i*.09).toFixed(2)}s;--sw:${(1.8+Math.random()*1.4).toFixed(2)}s;z-index:${1+Math.round(z*3)}`;box.append(f)});
 const show=()=>{box.classList.add("won");const w=document.createElement("div");w.className="wcard";w.innerHTML=`<div class="wcov" data-cover="${esc(pick.n)}"><span>❄</span></div><div class="wtx"><b>${esc(pick.n)}</b><small>${pick.y||"?"} · ${fmtH(pick.h)} по HLTB</small>${gLinks(pick.n)}</div>`;box.append(w);loadCovers();requestAnimationFrame(()=>requestAnimationFrame(()=>w.classList.add("show")));if(!reduce)setTimeout(()=>{const cv=box.querySelector(".sp");if(cv)sparkle(cv,"g")},250);setTimeout(done,450)};
 if(reduce)return show();
 setTimeout(()=>{if(!box.isConnected)return done();box.classList.add("focus");const t=box.querySelector(".tick");t.classList.add("on");let d=55;
  const step=()=>{if(!box.isConnected)return done();const last=d>320;const g=last?pick:rnd(list);t.innerHTML=`<span>${esc(g.n)}</span>`;if(last){setTimeout(()=>{t.classList.remove("on");show()},380);return}d*=1.17;setTimeout(step,d)};step()},1200);
})}
function snowfall(list,pick,relaxed,chest){return new Promise(res=>{
 const RL={mc:"оценку Metacritic",f:"известность",dev:"студию",y:"годы",h:"длительность",tags:"теги",cat:"категорию",fx:"условия эффектов"};
 openDlg(`<h2>${chest?"Мешок с хламом!":"Снегопад"}</h2><p class="muted" id="sfInfo"></p><div id="sf"></div><div class="acts" style="justify-content:flex-end"><button class="btn ghost" id="sfRe" style="visibility:hidden">Перебросить</button><button class="btn" id="sfOk" style="visibility:hidden">Принять подарок</button></div>`);
 const info=(l)=>{$("#sfInfo").textContent="Подходящих игр: "+l.length+(relaxed.length?" · Дед Мороз ослабил: "+relaxed.map(r=>RL[r]).join(", "):"")};
 const vis=(el,on)=>{el.style.visibility=on?"visible":"hidden";el.disabled=!on};
 const btns=()=>{const p=me();const re=$("#sfRe"),ok=$("#sfOk");if(!re)return;vis(ok,true);re.textContent="Перебросить ("+rrLeft(p)+")";re.hidden=!canReroll(p);vis(re,canReroll(p))};
 const run=(l,pk)=>{info(l);vis($("#sfOk"),false);vis($("#sfRe"),false);sfRun($("#sf"),l,pk).then(btns)};
 run(list,pick);
 $("#sfOk").onclick=()=>{closeDlg();res()};
 $("#sfRe").onclick=async()=>{const re=$("#sfRe");re.disabled=true;const r=await doReroll();if(!r)return btns();if(dlg.open)run(r.list,r.pick)};
 dlg.addEventListener("close",()=>res(),{once:true});
})}
function crackerSVG(t){
 const src=IMGOK["cracker-"+t]?`img/cracker-${t}.png`:null;
 if(src)return `<div class="cr2" id="cr" role="button" tabindex="0" aria-label="Открыть хлопушку"><div class="rays"></div><div class="flash"></div><img class="h l" src="${src}" alt=""><img class="h r" src="${src}" alt=""><div class="ring"></div><div class="hint">нажми, чтобы открыть</div></div>`;
 const c=CR[t].c;return `<div class="cr2" id="cr" role="button" tabindex="0"><div class="rays"></div><div class="flash"></div><svg class="h l" viewBox="0 0 240 90"><path d="M10 25l30 10v20l-30 10z" fill="${c}"/><rect x="40" y="25" width="160" height="40" rx="6" fill="${c}"/><path d="M230 25l-30 10v20l30 10z" fill="${c}"/></svg><svg class="h r" viewBox="0 0 240 90"><path d="M10 25l30 10v20l-30 10z" fill="${c}"/><rect x="40" y="25" width="160" height="40" rx="6" fill="${c}"/><path d="M230 25l-30 10v20l30 10z" fill="${c}"/></svg><div class="ring"></div><div class="hint">нажми, чтобы открыть</div></div>`}
function sparkle(cv,t){
 const x=cv.getContext("2d"),W=cv.width,H=cv.height;const pal=t==="v"?["#b8f06a","#7bd14a","#e8ffd0"]:t==="g"?["#fff3c4","#f3d58f","#ffd56b","#ffffff"]:["#fff3c4","#f3d58f","#ffffff","#ffb3a8"];
 const P=Array.from({length:70},()=>{const a=Math.random()*Math.PI*2,s=Math.random()*5+2;return{x:W/2,y:H/2,vx:Math.cos(a)*s,vy:Math.sin(a)*s-2.5,r:Math.random()*3+1.5,c:pal[Math.floor(Math.random()*pal.length)],rot:Math.random()*6,life:1,star:Math.random()<.55}});
 const t0=performance.now();
 const star=(px,py,r)=>{x.beginPath();for(let i=0;i<8;i++){const rr=i%2?r*.38:r;const aa=i*Math.PI/4;x.lineTo(px+Math.cos(aa)*rr,py+Math.sin(aa)*rr)}x.closePath();x.fill()};
 const tick=t=>{const k=(t-t0)/1800;x.clearRect(0,0,W,H);
  for(const p of P){p.vx*=.97;p.vy=p.vy*.97+.09;p.x+=p.vx;p.y+=p.vy;p.rot+=.08;const tw=.6+.4*Math.sin(t/90+p.rot*3);x.globalAlpha=Math.max(0,1-k)*tw;x.fillStyle=p.c;x.shadowColor=p.c;x.shadowBlur=8;
   if(p.star){x.save();x.translate(p.x,p.y);x.rotate(p.rot);star(0,0,p.r*2.2);x.restore()}else{x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}}
  x.globalAlpha=1;x.shadowBlur=0;if(k<1)requestAnimationFrame(tick);else x.clearRect(0,0,W,H)};
 requestAnimationFrame(tick);
}
function crackPop(cr,t){
 const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduce){cr.classList.add("pop","done");return}
 cr.classList.add("tug");
 setTimeout(()=>{cr.classList.remove("tug");cr.classList.add("pop");
  const l=cr.querySelector(".h.l"),r=cr.querySelector(".h.r");
  const fly=(el,s)=>el&&el.animate([{transform:"translate(-50%,-50%) rotate(0)",opacity:1},{transform:`translate(calc(-50% + ${s*95}px),-78%) rotate(${s*22}deg)`,opacity:1,offset:.3},{transform:`translate(calc(-50% + ${s*170}px),40%) rotate(${s*75}deg)`,opacity:0}],{duration:1150,easing:"cubic-bezier(.25,.55,.45,1)",fill:"forwards"});
  fly(l,-1);fly(r,1);
  const b=cr.getBoundingClientRect();confetti(t,b.left+b.width/2,b.top+b.height/2);
  setTimeout(()=>cr.classList.add("done"),350)},420)}
function confetti(t,ox,oy){
 const cv=document.createElement("canvas");cv.className="confetti";(dlg.open?dlg:document.body).append(cv);
 const dpr=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;const x=cv.getContext("2d");x.scale(dpr,dpr);
 const pal=t==="v"?["#9be15d","#5fbf3a","#d7ff9e","#8a5cc4","#c9a7ff"]:t==="g"?["#ffd56b","#f3c14b","#fff1c2","#ffffff","#e8a93a"]:["#e5484d","#f3d58f","#ffffff","#3fa86b","#ffd56b"];
 const N=innerWidth<600?110:170;
 const P=Array.from({length:N},(_,i)=>{const side=i%2?1:-1;const a=-Math.PI/2+side*(Math.random()*.9+.15);const s=Math.random()*9+7;
  return{x:ox+side*10,y:oy,vx:Math.cos(a)*s,vy:Math.sin(a)*s,w:Math.random()*6+6,h:Math.random()*4+4,rot:Math.random()*6,vr:(Math.random()-.5)*.3,fl:Math.random()*6,vf:Math.random()*.2+.1,c:pal[i%pal.length],round:Math.random()<.2,sw:Math.random()*6}});
 const t0=performance.now();
 const tick=now=>{const e=(now-t0)/1000;x.clearRect(0,0,W,H);let alive=0;
  for(const p of P){p.vx*=.975;p.vy=p.vy*.975+.32;if(p.vy>2.6)p.vy=2.6;p.x+=p.vx+Math.sin(e*4+p.sw)*.7;p.y+=p.vy;p.rot+=p.vr;p.fl+=p.vf;
   if(p.y>H+20)continue;alive++;x.globalAlpha=e>3.2?Math.max(0,1-(e-3.2)/.8):1;x.fillStyle=p.c;x.save();x.translate(p.x,p.y);x.rotate(p.rot);
   if(p.round){x.beginPath();x.arc(0,0,p.h/1.6,0,7);x.fill()}else{x.scale(1,Math.cos(p.fl));x.fillRect(-p.w/2,-p.h/2,p.w,p.h)}x.restore()}
  if(alive&&e<4)requestAnimationFrame(tick);else cv.remove()};
 requestAnimationFrame(tick)}
function crackerDlg(t,k,special,vile,msg){
 const body=special?`<div class="bigef"><span class="kind" style="--c:var(--judge)">Судейские эльфы</span><h2>${esc(special[0])}</h2><p>${esc(special[1])}</p></div>`:
  `<div class="bigef"><div class="medwrap">${med(k)}</div><span class="kind" style="--c:${CATC[E[k].c]}">${P.CAT_1[E[k].c]}</span><h2>${esc(E[k].n)}</h2><p>${esc(E[k].d)}</p>${msg?`<p><b>${esc(msg)}</b></p>`:""}</div>`;
 openDlg(`<div class="lab" style="text-align:center">${({n:"Обычная хлопушка",g:"Подарочная хлопушка",v:"Чахликова хлопушка"})[t]}</div>${crackerSVG(t)}<div class="reveal">${body}<div class="acts" style="justify-content:center">${vile?`<button class="btn" id="vThrow">Выбрать цель</button>`:`<button class="btn" data-close>Дальше</button>`}</div></div>`);
 const cr=$("#cr");let popped=false;const pop=()=>{if(popped)return;popped=true;crackPop(cr,t)};cr.onclick=pop;cr.onkeydown=e=>{if(e.key==="Enter"||e.key===" ")pop()};setTimeout(pop,1700);
 const vt=$("#vThrow");if(vt)vt.onclick=()=>throwVile(k);
}
function showResult(res,ann,g){
 openDlg(`<h2>${g.movie?"Просмотрено":"Пройдено!"}</h2><p class="gt" style="font-size:22px">${esc(g.n)}</p><table class="tbl">${res.lines.map(l=>`<tr><td>${esc(l[0])}</td><td class="n">${l[1]>0?"+":""}${l[1]}</td></tr>`).join("")}<tr><th>Итого</th><td class="n">${res.total>0?"+":""}${res.total}</td></tr></table>${res.notes.length?`<p class="muted">${res.notes.map(esc).join(" · ")}</p>`:""}${ann.length?`<p><b>${ann.map(esc).join("<br>")}</b></p>`:""}<div class="acts"><button class="btn" data-close>В штаб</button></div>`);
}
function completeForm(){
 const p=me();const g=p.game;
 if(g.movie){openDlg(`<h2>Посмотрел «${esc(g.n)}»?</h2><p>+20 лапок.</p><div class="acts"><button class="btn" id="mOk">Да</button></div>`);$("#mOk").onclick=()=>{closeDlg();complete(0,0,"")};return}
 openDlg(`<h2>Прошёл «${esc(g.n)}»</h2><p class="muted">Сверь время на <a href="${hltbUrl(g.n)}" target="_blank" rel="noopener">HowLongToBeat</a>. В базе — ${fmtH(g.h)}.</p>
 <div class="grid3"><label class="fld">Сколько наиграл${hmHTML("fA")}</label><label class="fld">Оценка<select id="fR">${[10,9,8,7,6,5,4,3,2,1].map(n=>`<option ${n===7?"selected":""}>${n}</option>`).join("")}</select></label><div class="fld">Будет примерно<b id="fPrev" style="font-size:22px;color:var(--lac)">—</b></div></div>
 <label class="fld" style="margin-top:10px">Пара слов об игре<textarea id="fT" maxlength="3000" rows="5"></textarea></label>
 <div class="acts"><button class="btn" id="fOk">Засчитать</button><button class="btn ghost sm" data-close>Отмена</button></div>`);
 const pv=()=>{const a=hmRead("fA");$("#fPrev").textContent=a>0?"+"+score(p,g,a,false).total:"—"};hmOn("fA",pv);
 $("#fOk").onclick=()=>{const a=hmRead("fA");if(!(a>0))return toast("Впиши время");closeDlg();complete(a,+$("#fR").value,$("#fT").value)};
}

/* ---------- рендер: участники ---------- */
/* ---------- Консткап: колесо фильмов ---------- */
const openWheels=()=>S.wheels.filter(w=>w.status==="collect");
const wItems=wid=>S.witems.filter(i=>i.wheel===wid&&i.title);
async function suggestMovie(wid,title){const t=String(title||"").trim().slice(0,80);if(t.length<2)return toast("Впиши название");await S.db.collection("wheelitems").doc(wid+"_"+S.me).set({wheel:wid,uid:S.me,title:t,ts:now()}).catch(err);toast("Предложение в колесе!")}
function wheelPanel(){
 const ws=openWheels();if(!ws.length)return"";
 return ws.map(w=>{const mine=wItems(w.id).find(i=>i.uid===S.me);const own=w.owner===S.me;
  return `<div class="golden wheelbox"><div class="lab">Консткап · ${esc(nm(w.owner))} выбирает, что посмотреть</div>${own?`<p style="margin:6px 0">Ждём предложений от друзей — потом крути колесо.</p>`:`<p style="margin:6px 0">Предложи фильм, сериал, мультфильм или аниме (1–3 часа).</p>`}
  <div class="acts" style="margin-top:4px"><input type="text" data-wsug="${esc(w.id)}" maxlength="80" placeholder="${mine?"Поменять предложение":"Твоё предложение"}" style="flex:1"><button class="btn sm" data-wsend="${esc(w.id)}">${mine?"Заменить":"Предложить"}</button></div>
  <div class="tags" style="margin-top:8px">${wItems(w.id).map(i=>`<span class="tag">${esc(i.title)} <span class="muted">· ${esc(nm(i.uid))}</span></span>`).join("")||`<span class="muted">Пока пусто</span>`}</div>
  ${own?`<div class="acts"><button class="btn gold" data-wspin="${esc(w.id)}"${wItems(w.id).length<2?" disabled":""}>Крутить колесо (${wItems(w.id).length})</button></div>`:""}</div>`}).join("");
}
function spinWheel(wid){
 const items=wItems(wid);if(items.length<2)return toast("Нужно хотя бы 2 предложения");
 const N=items.length,win=Math.floor(Math.random()*N);
 const cols=["#8f2a30","#c9973c","#2f6b4e","#3b5f99","#6b2f7a","#a85a1f"];
 openDlg(`<h2 style="text-align:center">Консткап</h2><div class="wheelwrap"><div class="wptr"></div><canvas id="wc" width="560" height="560"></canvas></div><p class="task" id="wres" style="text-align:center;min-height:1.4em"></p><div class="acts" style="justify-content:center"><button class="btn" id="wOk" hidden>Смотрю!</button></div>`);
 const c=$("#wc"),x=c.getContext("2d"),R0=270,cx=280,cy=280,seg=Math.PI*2/N;
 const draw=a=>{x.clearRect(0,0,560,560);for(let i=0;i<N;i++){x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,R0,a+i*seg,a+(i+1)*seg);x.closePath();x.fillStyle=cols[i%cols.length];x.fill();x.strokeStyle="#f3d58f";x.lineWidth=2;x.stroke();
   x.save();x.translate(cx,cy);x.rotate(a+(i+.5)*seg);x.textAlign="right";x.fillStyle="#fff8e6";x.font="700 "+(N>10?15:19)+"px 'Roboto Condensed',sans-serif";let t=items[i].title;if(t.length>24)t=t.slice(0,23)+"…";x.fillText(t,R0-16,6);x.restore()}
  x.beginPath();x.arc(cx,cy,R0,0,7);x.lineWidth=8;x.strokeStyle="#c9973c";x.stroke();x.beginPath();x.arc(cx,cy,34,0,7);x.fillStyle="#2a1c12";x.fill();x.lineWidth=4;x.strokeStyle="#f3d58f";x.stroke()};
 const target=-Math.PI/2-(win+.5)*seg+Math.PI*2*(6+Math.floor(Math.random()*3));
 const T=5200,t0=performance.now();draw(0);
 const ease=k=>1-Math.pow(1-k,4);
 const tick=t=>{const k=Math.min(1,(t-t0)/T);draw(target*ease(k));if(k<1)requestAnimationFrame(tick);else done()};
 const done=async()=>{const title=items[win].title;$("#wres").textContent="Выпало: «"+title+"» — предложил "+nm(items[win].uid);const ok=$("#wOk");ok.hidden=false;
  let p=clone(me());p.phase="play";p.card={id:null,author:items[win].uid,golden:false,cond:null};p.game={n:title,y:0,h:0,f:0,tags:[],movie:1,at:now()};delete p.wheel;await savePlayer(p);
  await S.db.collection("wheels").doc(wid).update({status:"done",result:title}).catch(()=>{});
  addFeed({uid:S.me,b:items[win].uid,msg:"Консткап: колесо выбрало «"+title+"» — предложил {b}"});ok.onclick=closeDlg};
 requestAnimationFrame(tick);
}
function statusOf(p){if(p&&p.phase==="wheel")return"крутит Консткап";if(!p)return"";if(p.phase==="play"&&p.game)return p.game.n;if(p.phase==="card")return p.card&&p.card.personal?"держит именную открытку":p.card&&p.card.golden?"держит золотую открытку":"держит открытку";const b=blockers(p);if(b.length)return b[0];return"тянет открытку"}
function renderPlayers(){
 const ids=ranked();if(!S.selManual&&S.players[S.me])S.sel=S.me;if(!S.players[S.sel])S.sel=S.players[S.me]?S.me:ids[0]||S.me;
 const list=ids.length?ids.map((i,n)=>{const p=S.players[i];const v=pts(i);return `<button class="row ${i===S.sel?"on":""} ${isLiq(i)?"liq":""}" data-sel="${esc(i)}"><span class="dia ${p.phase==="play"?"on":""}"></span><span class="rk">${n+1}</span><span class="who">${ava(i,"sm")}<span><div class="nm">${esc(nm(i))}</div><div class="gm">${isLiq(i)?"ликвидирован":esc(statusOf(p))}</div></span></span><span class="sc ${v<0?"neg":""}">${v}</span></button>`}).join(""):`<div class="empty">Пока никто не вступил</div>`;
 const join=!me()?`<div class="acts"><button class="btn" id="join"${S.canWrite&&!ended()?"":" disabled"}>Вступить в папсназ</button></div>`:"";
 const wp=wheelPanel();
 return `${wp?`<div class="parch" style="margin-bottom:14px">${wp}</div>`:""}<div class="cols"><div class="parch"><div class="lab" style="margin:2px 6px 8px">Таблица · ${ids.length}</div><div class="list">${list}</div>${join}</div><div class="parch pdet">${detail(S.sel)}</div></div>`;
}
function detail(id){
 const p=S.players[id];
 if(!p)return `<h2>Вступай в папсназ</h2><p class="prose">Положи две открытки в мешок, тяни открытки друзей, проходи игры, открывай хлопушки и копи лапки. Правила — на вкладке «Правила».</p>`;
 const mine=id===S.me;const c=p.cr||{};const v=pts(id);
 const rank=ranked().indexOf(id)+1;
 let h=`<div class="hero"><div class="stage">${ava(id,"lg")}</div><div class="hinfo"><div class="lab">Место ${rank} из ${Object.keys(S.players).length}</div><h2 class="pname">${esc(nm(id))}</h2>${isLiq(id)?`<div class="liqban"><b>Ликвидирован</b>${LIQ()[id]?`<span>${esc(LIQ()[id])}</span>`:""}</div>`:""}<div class="score"><img class="paw" src="img/paw.webp" alt=""><span class="v">${v}</span> ${esc(plural(v,"куриная лапка","куриные лапки","куриных лапок"))}</div><div class="stats"><span><b>${p.done||0}</b>пройдено</span><span><b>${p.drops||0}</b>дропов</span><span><b>${p.streak||0}</b>серия</span><span><b>${vileCount(p)}/${vileLimit(p)}</b>гадости</span></div><div class="ctr">${["n","g","v"].map(t=>`<span title="${CR[t].n}">${crIcon(t)}×${c[t]||0}</span>`).join("")}</div></div></div><div class="divider"></div>`;
 h+=gameBlock(p,mine);
 if(mine)h+=actionBlock(p);
 const es=effs(p);
 h+=`<div class="divider"></div><div class="lab">Эффекты [ ${es.length} ]</div>${es.length?`<div class="effs">${es.map(e=>`<button class="ef" style="--c:${CATC[E[e.k].c]}" data-eff="${esc(e.id)}" data-who="${esc(id)}">${med(e.k)}<span>${esc(E[e.k].n)}${e.up?" ★":""}${e.on?" · действует":""}</span></button>`).join("")}</div>`:`<p class="muted">Нет активных эффектов</p>`}`;
 const hist=S.feed.filter(f=>f.uid===id&&(f.kind==="done"||f.kind==="drop"||f.kind==="movie")).slice(0,30);
 h+=`<div class="divider"></div><div class="lab">История</div>${hist.length?`<div class="hist">${hist.map(f=>`<div class="hi"><div><b>${esc(f.game)}</b> <span class="muted">${f.kind==="drop"?"дроп":f.kind==="movie"?"кино":fmtH(f.hours)+" · "+f.rating+"/10"}</span>${f.review?`<div><q>${esc(f.review)}</q></div>`:""}${f.kind==="drop"&&f.uid===S.me?`<div><button class="btn ghost sm" data-review="${esc(f.id)}" style="margin-top:4px">${f.review?"Изменить рецензию":"Написать рецензию"}</button></div>`:""}${f.punish?`<div class="muted">Наказание: ${esc(f.punish)}</div>`:""}${f.card&&(f.card.cond||f.card.golden)?cardPeek(f.card,"Открытка"):""}${Array.isArray(f.lines)&&f.lines.length?`<details class="cpeek" data-pk="ln${esc(f.id)}"><summary>Как посчитано</summary><div class="cpeek-b"><table class="tbl">${f.lines.map(l=>`<tr><td>${esc(l[0])}</td><td class="n">${l[1]>0?"+":""}${l[1]}</td></tr>`).join("")}<tr><th>Итого</th><td class="n">${f.pts>0?"+":""}${f.pts}</td></tr></table>${(f.notes||[]).length?`<p class="muted">${f.notes.map(esc).join(" · ")}</p>`:""}${f.rc?`<p class="muted">Пересчитано под новую формулу (было ${f.pts0})</p>`:""}</div></details>`:""}</div><span class="p ${f.pts>=0?"plus":"minus"}">${f.pts>0?"+":""}${f.pts}</span></div>`).join("")}</div>`:`<p class="muted">Пока пусто</p>`}`;
 return h;
}
const isVid=s=>/\.(mp4|webm)$/i.test(s||"");
function ava(id,sz){const src=(AVS[norm(nm(id))]?"img/avatars/"+AVS[norm(nm(id))]:null)||(S.av&&S.av[id]);if(src&&isVid(src))return `<video class="ava ${sz}" data-av="${esc(src)}" src="${esc(src)}" poster="${esc(src.replace(/\.(mp4|webm)$/i,".jpg"))}" autoplay muted loop playsinline disablepictureinpicture></video>`;return src?`<img class="ava ${sz}" src="${esc(src)}" alt="">`:`<span class="ava ${sz} none">${esc(initials(nm(id)))}</span>`}
const AVS={};let GAL=[];fetch("img/avatars/gallery.json").then(r=>r.ok?r.json():[]).then(g=>{GAL=Array.isArray(g)?g:[];schedule()}).catch(()=>{});fetch("img/avatars/index.json").then(r=>r.ok?r.json():{}).then(m=>{for(const k in m)AVS[norm(k)]=m[k];schedule()}).catch(()=>{});
async function uploadAvatar(file,target){
 if(!file||!S.owner||!target)return;if(file.size>8e6)return toast("Файл слишком большой");
 const img=new Image();const url=URL.createObjectURL(file);img.src=url;await img.decode().catch(()=>{});
 const side=Math.min(img.width,img.height),sx=(img.width-side)/2,sy=(img.height-side)/2,out=Math.min(420,side);const c=document.createElement("canvas");c.width=c.height=out;
 c.getContext("2d").drawImage(img,sx,sy,side,side,0,0,out,out);URL.revokeObjectURL(url);
 let data=c.toDataURL("image/webp",.85);if(!data.startsWith("data:image/webp"))data=c.toDataURL("image/png");
 if(data.length>190000)data=c.toDataURL("image/webp",.6);
 if(data.length>190000)return toast("Картинка всё ещё тяжёлая — попробуй поменьше");
 await S.db.collection("avatars").doc(target).set({img:data}).catch(err);S.av[target]=data;toast("Спрайт для "+nm(target)+" загружен");schedule();
}
function gameBlock(p,mine){
 if(p.phase==="play"&&p.game){const g=p.game;const sc=score(p,g,null,false);
  return `<div class="lab">Игра</div><div class="game"><div class="cover" style="${coverStyle(g.n)}" data-cover="${esc(g.movie?"":g.n)}">${esc(initials(g.n))}</div><div><div class="gt">${esc(g.n)}</div><div class="tags">${g.movie?`<span class="tag">кино</span>`:`<span class="tag">${g.y||"?"}</span><span class="tag">HLTB ${fmtH(g.h)}</span>${g.m?`<span class="tag">MC ${g.m}</span>`:""}${g.dev?`<span class="tag">${esc(g.dev)}</span>`:""}${(g.tags||[]).slice(0,6).map(t=>`<span class="tag">${esc(tagRu(t))}</span>`).join("")}`}</div>${p.card&&p.card.golden?`<p class="muted" style="margin:6px 0 0">Золотая открытка: «${esc(p.card.task)}»</p>`:""}${g.movie?"":`<p style="margin:6px 0 0">${gLinks(g.n)}</p>`}</div><div class="mx"><div class="lab">Максимум</div><div class="v">+${sc.total}</div>${sc.notes.length?`<div class="muted" style="font-size:13px;max-width:180px">${sc.notes.map(esc).join("<br>")}</div>`:""}</div></div>`+(!g.movie&&p.card&&(p.card.cond||p.card.golden)?cardPeek(p.card,"Твоя открытка"):"")}
 if(p.phase==="card"&&p.card){const c=p.card;
  if(c.golden||c.personal)return `<div class="lab">Открытка от ${esc(nm(c.author))}</div><div class="golden"${c.personal?' style="border-color:#5fbf3a;background:linear-gradient(180deg,#eaf5dc,#d4e8bf)"':""}><div class="lab">${c.personal?"Именная открытка (гадость)":"Золотая открытка"}</div><div class="task">${esc(c.task)}</div>${mine?`<div class="muted">Выбери игру под задание: найди в базе или впиши свою.</div>`:""}</div>`;
  return `<div class="lab">Открытка от ${esc(nm(c.author))}</div>${condRows(c.cond).map(r=>`<div class="cond"><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join("")}${fxRows(p).map(r=>`<div class="cond fx"><span>${esc(r[0])}</span><b>${esc(r[1])}</b></div>`).join("")}${c.note?`<p><q>${esc(c.note)}</q></p>`:""}${p.pendingGarland?`<p><b>Гирлянда +${p.pendingGarland}% на эту игру</b></p>`:""}`}
 if(p.phase==="wheel")return `<div class="lab">Консткап</div><p class="muted">Собираем предложения — панель с колесом выше.</p>`;
 return `<div class="lab">Игра</div><p class="muted">${esc(statusOf(p))}</p>`;
}
const UI={q:"",manual:false};
function actionBlock(p){
 const c=p.cr||{};let h=`<div class="acts">`;
 if(p.phase==="play"&&p.game)h+=`<button class="btn" id="aDone">${p.game.movie?"Посмотрел":"Прошёл"}</button>${p.game.movie?"":`<button class="btn ghost" id="aDrop">Дроп</button>`}${canReroll(p)?`<button class="btn ghost" id="aRe">Реролл (${rrLeft(p)})</button>`:""}${p.game.movie?"":`<button class="btn ghost" id="aSwap">Заменить</button>`}`;
 if(p.phase==="card"&&p.card&&!p.card.golden&&!isManual(p.card))h+=`<button class="btn" id="aRoll"${S.gamesReady?"":" disabled"}>Ролл!</button>`;
 if(p.phase==="idle"){
  ["n","g","v"].forEach(t=>{if(c[t])h+=`<button class="btn gold" data-crack="${t}">${crIcon(t).replace("<svg",'<svg width="30" height="20"')} Открыть (${c[t]})</button>`});
  (p.mini||[]).forEach(k=>h+=`<button class="btn gold" data-mini="${k}">Сыграть: ${esc(E[k].n)}</button>`);
  if(p.owed>0)h+=`<a class="btn" href="#meshok">Положить открытку (${p.owed})</a>`;
  else if(!(c.n||c.g||c.v)&&!(p.mini||[]).length)h+=`<button class="btn" id="aDraw">Тянуть открытку · в мешке ${S.cards.filter(x=>x.status==="bag"&&x.author!==S.me&&!x.golden).length}</button>`;
  h+=`<span class="muted" style="font-size:14px">${has(p,"goldticket")?"Следующая открытка — золотая":(PITYN()?"До гарантированной золотой: "+Math.max(0,PITYN()-(p.sinceGold||0)):"Гарантии золотой нет")}</span>`;
 }
 h+=`</div>`;
 if(p.phase==="card"&&p.card&&isManual(p.card)){
  if(!p.card.golden&&!p.card.personal)h+=`<div class="golden" style="margin-top:12px"><div class="lab">Ролл на PickAGame</div><p style="margin:4px 0">У открытки свой жанр — заролль игру на PickAGame по всем условиям выше${fxRows(p).length?" и с учётом эффектов":""}, потом найди её здесь или впиши руками.</p>${S.config.pickUrl?`<a class="btn gold sm" href="${esc(S.config.pickUrl)}" target="_blank" rel="noopener">Открыть PickAGame</a>`:""}</div>`;
  h+=`<div style="margin-top:12px"><label class="fld">Поиск игры в базе<input type="text" id="gS" value="${esc(UI.q)}" placeholder="Начни вводить название" autocomplete="off"></label><div class="res" id="gR">${searchHTML(UI.q)}</div>
  <details style="margin-top:10px"${UI.manual?" open":""}><summary class="lab" style="cursor:pointer">Игры нет в базе</summary><div class="grid3" style="margin-top:8px"><label class="fld">Название<input type="text" id="mN" maxlength="80"></label><label class="fld">Время по HLTB${hmHTML("mT")}</label><label class="fld">Год<input type="number" id="mY" min="1975" max="2027"></label></div><div class="acts"><button class="btn sm" id="mOk">Взять эту игру</button></div></details></div>`;
 }
 return h;
}
function searchHTML(q){
 const n=norm(q);if(n.length<2||!S.gamesReady)return"";
 const played=new Set((me().played||[]).map(norm));
 const r=G.filter(g=>norm(g.n).includes(n)).sort((a,b)=>b.f-a.f).slice(0,12);
 return r.map(g=>`<button data-pick="${esc(g.n)}"${played.has(norm(g.n))?" disabled":""}><b>${esc(g.n)}</b> <span class="muted">${g.y} · ${fmtH(g.h)}${g.d>=0?" · "+esc(DEVS[g.d]):""}</span></button>`).join("")||`<span class="muted">Ничего не нашлось</span>`;
}
function effPopup(id,who){
 const p=S.players[who];const x=(p.eff||[]).find(e=>e.id===id);if(!x)return;const e=E[x.k];const mine=who===S.me;
 openDlg(`<div class="bigef">${med(x.k)}<span class="kind" style="--c:${CATC[e.c]}">${P.CAT_1[e.c]}</span><h2>${esc(e.n)}${x.up?" ★":""}</h2><p>${esc(e.d)}</p>${x.up&&e.up?`<p><b>Усилено:</b> ${esc(e.up)}</p>`:""}${x.data&&x.data.l?`<p><b>${esc(x.data.l)}</b></p>`:""}${x.k==="holiday"&&x.data?`<p><b>Выпало: ${esc(E[x.data.g].n)}${x.data.g==="fever"?" — "+esc(P.CATS[x.data.cat].n):""}</b></p>`:""}${x.from?`<p class="muted">От: ${esc(nm(x.from))}</p>`:""}<p class="lab">${P.T_N[e.t]||""}${e.ph?" · "+P.PH_N[e.ph]:""}</p>${x.on?`<p><b>Применено${x.onGame?" на «"+esc(x.onGame)+"»":""} — действует до конца игры.</b></p>`:mine&&e.t==="man"?`<button class="btn" id="useE">Использовать</button>`:""}</div>`);
 const u=$("#useE");if(u)u.onclick=()=>useEffect(id);
}

/* ---------- рендер: мешок ---------- */
const BLD={mode:"n",tags:[],h:null,y:null,mc:null,dev:"",note:"",task:"",custom:""};
function renderBag(){
 const bag=S.cards.filter(c=>c.status==="bag");const mine=bag.filter(c=>c.author===S.me);const p=me();
 const n=countFor(BLD);
 if(!S.owner&&BLD.mode==="g")BLD.mode="n";
 let b=`<div class="head"><h2>Открытка в мешок</h2>${S.owner?`<div class="chips"><button class="chip ${BLD.mode==="n"?"on":""}" data-mode="n">Обычная</button><button class="chip ${BLD.mode==="g"?"on":""}" data-mode="g">Золотая</button></div>`:""}</div>`;
 if(BLD.mode==="n"){
  b+=`<p class="muted">Сайт сам роллит игру по этим условиям. Тегов можно выбрать до трёх — у игры должны быть все.</p>`;
  P.TAG_GROUPS.forEach(([g,ts])=>{b+=`<div class="lab" style="margin-top:10px">${g}</div><div class="chips">${ts.map(t=>`<button class="chip ${BLD.tags.includes(t)?"on":""}" data-tag="${esc(t)}"${!BLD.tags.includes(t)&&BLD.tags.length>=3?" disabled":""}>${esc(tagRu(t))}</button>`).join("")}</div>`});
  b+=`<div class="lab" style="margin-top:10px">Свой жанр или условие</div><input type="text" id="bCustom" maxlength="80" value="${esc(BLD.custom)}" placeholder="Метроидвания, соулслайк, игры про поезда…"><p class="muted" style="margin:4px 0 0;font-size:14px">Если заполнено — сайт не роллит сам: вытянувший роллит игру на PickAGame по всем условиям открытки и вписывает, что выпало.</p>`;
  const grp=(lab,key,arr)=>`<div class="lab" style="margin-top:10px">${lab}</div><div class="chips"><button class="chip ${BLD[key]==null?"on":""}" data-k="${key}" data-v="">Любая</button>${arr.map((a,i)=>`<button class="chip ${BLD[key]===i?"on":""}" data-k="${key}" data-v="${i}">${esc(a[0])}</button>`).join("")}</div>`;
  b+=grp("Длительность по HLTB","h",P.HOURS)+grp("Годы выхода","y",P.YEARS);
  {const lo=BLD.mc?BLD.mc[0]:0,hi=BLD.mc?BLD.mc[1]:100;b+=`<div class="lab" style="margin-top:10px">Оценка Metacritic</div><div class="mcr"><div class="mcr-v" id="mcV">${BLD.mc?lo+" – "+hi:"любая"}</div><div class="mcr-s"><div class="mcr-t"></div><div class="mcr-f" id="mcF" style="left:${lo}%;right:${100-hi}%"></div><input type="range" id="mcLo" min="0" max="100" step="1" value="${lo}" aria-label="Оценка от"><input type="range" id="mcHi" min="0" max="100" step="1" value="${hi}" aria-label="Оценка до"></div><div class="mcr-sc"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div><p class="muted" style="margin:4px 0 0;font-size:13px">Если ползунок сдвинут, попадут только игры с оценкой критиков на Metacritic (она есть примерно у половины базы, у известных игр почти у всех).</p></div>`}
  b+=`<div class="lab" style="margin-top:10px">Пожелание (необязательно)</div><input type="text" id="bNote" maxlength="80" value="${esc(BLD.note)}" placeholder="С Новым годом, страдай">`;
  const cust=!!BLD.custom.trim();
  const owed=p?Math.max(0,p.owed||0):0;
  b+=`<div class="acts"><button class="btn" id="bPut"${(!cust&&n<3)||!p||!owed?" disabled":""}>Положить в мешок${p?` (${owed})`:""}</button>${cust?`<b>Ролл на PickAGame</b>`:`<b>Подходит игр: <span id="bCnt">${S.gamesReady?n:"…"}</span></b>${n<3&&S.gamesReady?`<span class="muted">— слишком жёстко</span>`:""}`}</div>`;
 }else{
  b+=`<p class="muted">Золотые открытки кладёт только судья. Они лежат в отдельном запасе и выпадают с шансом ${Math.round(goldChance()*100)}%, ${PITYN()?`гарантированно после ${PITYN()} обычных подряд`:"без гарантии"} или по «Золотому билету». Свободное задание — вытянувший сам выбирает игру. Даёт +5 лапок к прохождению.</p><textarea id="bTask" maxlength="200" placeholder="Пройди игру с самым новогодним вайбом">${esc(BLD.task)}</textarea><div class="acts"><button class="btn gold" id="bPut"${!p?" disabled":""}>Положить золотую открытку</button></div>`;
 }
 if(p&&BLD.mode==="n"&&!(p.owed>0))b+=`<div class="golden" style="margin-top:12px">Сейчас класть нечего. Новая открытка открывается за каждую пройденную игру (дроп и кино не считаются). На старте у всех по две.</div>`;
 if(!p)b+=`<p class="muted">Чтобы класть открытки, вступи в папсназ на вкладке «Участники».</p>`;
 const env=bag.filter(c=>!c.golden).map(c=>c.author===S.me?"":`<div class="env"><span class="seal"></span></div>`).join("");
 const my=mine.map(c=>`<div class="hi"><div>${c.golden?`<b>Золотая:</b> ${esc(c.task)}`:condRows(c.cond).filter(r=>!/^люб/.test(r[1])).map(r=>esc(r[1])).join(" · ")||"без условий"}</div><button class="btn ghost sm" data-delc="${esc(c.id)}">Забрать</button></div>`).join("");
 return `<div class="cols" style="grid-template-columns:minmax(0,1fr) minmax(0,360px)"><div class="parch">${b}</div><div class="parch"><h3>Мешок Деда Мороза</h3><p class="muted">Обычных открыток: ${bag.filter(c=>!c.golden).length} · золотых в запасе: ${bag.filter(c=>c.golden).length} · шанс золотой ${Math.round(goldChance()*100)}%</p>${env?`<div class="bag">${env}</div>`:`<div class="empty">Чужих открыток нет</div>`}<div class="divider"></div><div class="lab">Твои открытки в мешке</div>${my?`<div class="hist">${my}</div>`:`<p class="muted">Нет</p>`}</div></div>`;
}

/* ---------- рендер: правила, эффекты, лента, мастерская ---------- */
function renderRules(){
 const r=P.RULES.find(x=>x.k===S.rule)||P.RULES[0];
 const prizes=S.config.prizes?`<div class="golden">${esc(S.config.prizes).replace(/\n/g,"<br>")}</div>`:"";
 const pun=(S.config.punish||[]).length?`<div class="lab" style="margin-top:12px">Наказания за дроп</div><ol>${S.config.punish.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`:"";
 let body=r.h;if(r.k==="prizes")body=body.replace('<div id="prizeList"></div>',prizes);if(r.k==="drop")body+=pun;
 return `<div class="cols"><div class="parch side">${P.RULES.map(x=>`<button class="sec ${x.k===r.k?"on":""}" data-rule="${x.k}">${esc(x.n)}</button>`).join("")}</div><div class="parch"><h2>${esc(r.n)}</h2><div class="prose">${body}</div></div></div>`;
}
function renderEffects(){
 const k=E[S.eff]?S.eff:"gift4";const e=E[k];
 const side=Object.keys(P.CAT_N).map(c=>`<div class="cat" style="color:${CATC[c]}">${P.CAT_N[c]}</div>${Object.keys(E).filter(x=>E[x].c===c).map(x=>`<button class="sec ${x===k?"on":""}" data-effk="${x}">${esc(E[x].n)}</button>`).join("")}`).join("");
 const tbl=e.tbl?`<table class="tbl">${e.tbl.map(r=>`<tr><td>${esc(r[0])}</td><td class="n">${r[1]>0?"+":""}${r[1]}</td></tr>`).join("")}</table>`:"";
 return `<div class="cols"><div class="parch side scrolly" style="max-height:75vh;overflow:auto">${side}</div><div class="parch" id="effDetail"><div class="bigef">${med(k)}<span class="kind" style="--c:${CATC[e.c]}">${P.CAT_1[e.c]}</span><h2>${esc(e.n)}</h2><p class="prose">${esc(e.d)}</p>${e.up?`<p class="prose"><b>Усиление «Бабушкиным рецептом»:</b> ${esc(e.up)}</p>`:""}${tbl}<p class="lab">${e.t?P.T_N[e.t]:""}${e.ph?" · "+P.PH_N[e.ph]:""}</p></div></div></div>`;
}
function ago(ts){const m=Math.round((now()-ts)/6e4);if(m<1)return"сейчас";if(m<60)return m+" мин";const h=Math.round(m/60);if(h<24)return h+" ч";return Math.round(h/24)+" д"}
function renderFeed(){
 const f=S.feed.slice(0,250);
 return `<div class="parch"><h2>Лента</h2>${f.length?`<div class="feed">${f.map(x=>{const t=esc(String(x.msg||"")).replace("{a}","<b>"+esc(nm(x.uid))+"</b>").replace("{b}","<b>"+esc(nm(x.b))+"</b>");const pp=typeof x.pts==="number"&&x.pts!==0?`<span class="p ${x.pts>0?"plus":"minus"}">${x.pts>0?"+":""}${x.pts}</span>`:"<span></span>";return `<div class="fe"><time>${ago(x.ts||0)}</time><div>${t}</div>${pp}</div>`}).join("")}</div>`:`<div class="empty">Тут будут прохождения, хлопушки и гадости</div>`}</div>`;
}
const ADM={pun:""};
function logDlg(who){
 const ids=[...new Set([...Object.keys(S.players),...S.feed.map(f=>f.uid).filter(Boolean)])];
 const list=S.feed.filter(f=>!who||f.uid===who||f.b===who).slice(0,400);
 const fmtT=t=>{const d=new Date(t||0);return d.toLocaleDateString("ru-RU",{day:"2-digit",month:"2-digit"})+" "+d.toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"})};
 const skipK=new Set(["id","ts","uid","b","msg","pts"]);
 const det=f=>{const o={};for(const k in f)if(!skipK.has(k))o[k]=f[k];return Object.keys(o).length?`<details class="cpeek"><summary>Подробности</summary><div class="cpeek-b">${Array.isArray(f.lines)?`<table class="tbl">${f.lines.map(l=>`<tr><td>${esc(l[0])}</td><td class="n">${l[1]>0?"+":""}${l[1]}</td></tr>`).join("")}</table>`:""}<pre class="logjson">${esc(JSON.stringify(o,null,1))}</pre></div></details>`:""};
 openDlg(`<h2>Журнал</h2><div class="acts" style="margin-top:0"><select id="lgW"><option value="">Все участники</option>${ids.map(i=>`<option value="${esc(i)}"${i===who?" selected":""}>${esc(nm(i))}</option>`).join("")}</select><span class="muted">${list.length} записей${who?" · итого "+pts(who):""}</span></div>
 <div class="loglist">${list.map(f=>{const t=esc(String(f.msg||"")).replace("{a}","<b>"+esc(nm(f.uid))+"</b>").replace("{b}","<b>"+esc(nm(f.b))+"</b>");return `<div class="logi"><div class="logh"><span class="muted">${fmtT(f.ts)}</span>${typeof f.pts==="number"&&f.pts?`<b class="${f.pts>0?"plus":"minus"}">${f.pts>0?"+":""}${f.pts}</b>`:""}</div><div>${t}</div>${det(f)}</div>`}).join("")||`<p class="muted">Пусто</p>`}</div>`);
 $("#lgW").onchange=e=>logDlg(e.target.value);
}
function renderAdm(){
 if(!S.owner)return"";
 const ids=Object.keys(S.players);const opt=ids.map(i=>`<option value="${esc(i)}"${ADM.p===i?" selected":""}>${esc(nm(i))}</option>`).join("");
 const bag=S.cards.filter(c=>c.status==="bag");const gl=globals();
 return `<div class="cols" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)">
 <div class="parch" style="grid-column:1/-1"><h3>Журнал</h3><p class="muted" style="margin:4px 0 8px;font-size:14px">Всё, что происходило в ивенте, с подробностями: кто, когда, сколько лапок и как посчитано. Выгрузку можно скинуть Claude для разбора.</p><div class="acts" style="margin-top:0"><button class="btn sm" id="aLog">Открыть журнал</button><button class="btn ghost sm" id="aDump">Скачать всё (JSON)</button></div></div>
 <div class="parch" style="grid-column:1/-1"><h3>Наказания игроков</h3><p class="muted" style="margin:4px 0 8px;font-size:14px">Последние дропы. «Перероллить» выдаёт другое случайное наказание из списка, само наказание из списка не удаляется.</p>${(()=>{const dr=S.feed.filter(f=>f.kind==="drop").slice(0,12);return dr.length?`<div class="hist">${dr.map(f=>`<div class="hi"><div><b>${esc(nm(f.uid))}</b> · «${esc(f.game)}»<br><span>${esc(f.punish||"—")}</span>${(f.punishOld||[]).length?`<br><span class="muted" style="font-size:12px">Было: ${f.punishOld.map(esc).join(" → ")}</span>`:""}</div><button class="btn ghost sm" data-repun="${esc(f.id)}">Перероллить</button></div>`).join("")}</div>`:`<p class="muted">Дропов пока не было</p>`})()}</div>
 <div class="parch"><h3>Наказания за дроп</h3><p class="muted">При дропе выпадает случайное из списка</p><ol>${(S.config.punish||[]).map((x,i)=>`<li>${esc(x)} <button class="btn ghost sm" data-delp="${i}">Убрать</button></li>`).join("")}</ol><div class="acts"><input type="text" id="aPun" maxlength="160" placeholder="Например: спеть «В лесу родилась ёлочка» в голосовом" value="${esc(ADM.pun)}"><button class="btn sm" id="aPunOk">Добавить</button></div>
 <div class="divider"></div><h3>Награды</h3><textarea id="aPrz" maxlength="600" placeholder="1 место — ...">${esc(S.config.prizes||"")}</textarea>
 <div class="divider"></div><h3>Гарантированная золотая</h3><input type="number" id="aPity" min="0" max="50" value="${PITYN()}" style="max-width:140px"><p class="muted" style="margin:4px 0 0;font-size:14px">После скольких обычных открыток подряд следующая гарантированно золотая. 0 — без гарантии.</p><div class="divider"></div><h3>Шанс золотой открытки, %</h3><input type="number" id="aGold" min="0" max="100" value="${esc(S.config.goldChance==null?10:S.config.goldChance)}" style="max-width:140px"><div class="divider"></div><h3>Фикса за прохождение</h3><input type="number" id="aFix" min="0" max="30" value="${FIX()}" style="max-width:140px"><p class="muted" style="margin:4px 0 0;font-size:14px">Столько лапок даёт любая пройденная игра сверху к очкам за время. Игры короче часа получают долю. После изменения нажми «Пересчитать лапки», чтобы старые прохождения тоже обновились.</p><div class="divider"></div><h3>Рероллов на открытку</h3><div class="acts" style="margin-top:0;align-items:center"><input type="number" id="aRR" min="0" max="9" value="${maxRR()<0?2:maxRR()}" style="max-width:100px"${maxRR()<0?" disabled":""}><label style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="aRRinf"${maxRR()<0?" checked":""}> бесконечно</label></div><p class="muted" style="margin:4px 0 0;font-size:14px">Сколько раз можно перебросить выпавшую игру по одной открытке. Бесконечно — работает сразу у всех; число — со следующей открытки.</p><div class="divider"></div><h3>Ссылка на PickAGame</h3><input type="text" id="aPick" maxlength="200" value="${esc(S.config.pickUrl||"")}" placeholder="https://..."><div class="divider"></div><h3>Финал ивента</h3><div class="acts"><input type="date" id="aEnd" value="${esc(S.config.end||"")}" style="max-width:220px"><button class="btn sm" id="aSave">Сохранить настройки</button></div></div>
 <div class="parch"><h3>Судейская хлопушка</h3><p class="muted">Случайный судейский эффект или глобальное событие</p><div class="acts"><button class="btn gold" id="aJudge">Открыть</button></div>
 <div class="lab" style="margin-top:10px">Или запустить конкретное событие</div><div class="acts"><select id="aGl">${Object.keys(E).filter(k=>E[k].c==="glob").map(k=>`<option value="${k}">${esc(E[k].n)}</option>`).join("")}</select><button class="btn sm" id="aGlOk">Запустить</button></div>${globals().length?`<div class="lab" style="margin-top:10px">Идут сейчас</div><div class="hist">${globals().map((g,i)=>`<div class="hi"><div><b>${esc(E[g.k]?E[g.k].n:g.k)}</b>${g.k==="fever"&&P.CATS[g.cat]?" ("+esc(P.CATS[g.cat].n)+")":""} <span class="muted">· ещё ${fmtH((g.until-now())/36e5)}</span></div><button class="btn ghost sm" data-glcancel="${i}">Отменить</button></div>`).join("")}</div>`:""}
 ${gl.length?`<p>Сейчас идут: ${gl.map(g=>esc(E[g.k].n)+(g.k==="fever"?" ("+esc(P.CATS[g.cat].n)+")":"")+" до "+new Date(g.until).toLocaleString("ru",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})).join(", ")}</p>`:""}
 <div class="divider"></div><h3>Участник</h3><select id="aP">${opt}</select>
 <div class="grid3" style="margin-top:8px"><label class="fld">Лапки<input type="number" id="aPts" value="5"></label><label class="fld" style="grid-column:span 2">Причина<input type="text" id="aWhy" maxlength="80"></label></div>
 ${S.http?`<div class="acts"><input type="text" id="aNick" maxlength="24" placeholder="Новый ник" style="flex:1"><button class="btn sm gold" id="aNickOk">Сменить ник</button></div>`:""}
 <div class="lab" style="margin-top:10px">Выдать игру</div><div class="acts" style="margin-top:4px"><input type="text" id="agN" maxlength="120" placeholder="Название игры" autocomplete="off" style="flex:1"></div><div id="agHint" class="muted" style="font-size:13px;min-height:1.2em;margin-top:2px"></div>
 <div class="grid3" style="margin-top:4px"><label class="fld">Время по HLTB${hmHTML("agT")}</label><label class="fld">Год<input type="number" id="agY" min="1970" max="2030" placeholder="2015"></label><div style="display:flex;align-items:flex-end"><button class="btn sm gold" id="agOk" style="width:100%">Выдать игру</button></div></div>
 <div class="acts"><button class="btn sm" id="aGive">Начислить</button><button class="btn ghost sm" id="aReset">Снять текущую игру</button><button class="btn ghost sm" id="aNewCard">Сменить открытку</button></div><div class="acts" style="align-items:center"><span class="muted" style="font-size:14px">До золотой открытки:</span><input type="number" id="aPityLeft" min="0" max="50" value="${(()=>{const pl=S.players[ADM.p||""];return pl?Math.max(0,PITYN()-(pl.sinceGold||0)):""})()}" style="max-width:90px"><button class="btn ghost sm" id="aPityOk">Поставить</button></div><div class="row2" id="aLiqBox" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px"></div>
 <div class="acts"><select id="aEff">${Object.keys(E).filter(k=>["pos","neu","neg","vile","judge"].includes(E[k].c)&&E[k].t).map(k=>`<option value="${k}"${ADM.e===k?" selected":""}>${esc(P.CAT_1[E[k].c])}: ${esc(E[k].n)}</option>`).join("")}</select><button class="btn sm" id="aEffOk">Выдать эффект</button></div>
 <div class="lab" style="margin-top:10px">Предметы участника</div><div class="hist" id="aEffList"></div>
 <div class="acts"><label class="btn sm gold" style="cursor:pointer">Загрузить спрайт<input type="file" id="avIn" accept="image/png,image/webp,image/jpeg,image/gif" hidden></label><button class="btn ghost sm" id="avDel">Убрать спрайт</button></div>${GAL.length?`<div class="acts"><select id="avG">${GAL.map(g=>`<option value="${esc(g.f)}">${esc(g.n||g.f)}</option>`).join("")}</select><button class="btn sm" id="avGOk">Поставить из готовых</button></div>`:""}
 <div class="acts"><select id="aCr"><option value="n">Обычная хлопушка</option><option value="g">Подарочная</option><option value="v">Чахликова</option></select><button class="btn sm" id="aCrOk">Выдать хлопушку</button></div>
 ${S.http?`<div class="divider"></div><h3>Удалить участника</h3><p class="muted" style="margin:4px 0 8px;font-size:14px">Берётся участник, выбранный выше. Его обычные открытки из мешка удалятся, а чужая открытка, которую он держит, вернётся в мешок. Лента остаётся.</p><div class="acts" style="margin-top:0"><button class="btn ghost sm" id="aKick">Удалить участника</button></div>`:""}
 <div class="divider"></div><h3>Пересчёт по новой формуле</h3><p class="muted" style="margin:4px 0 8px;font-size:14px">Подгоняет уже записанные прохождения и дропы под текущую формулу и фиксу. Эффекты, которые тогда действовали, сохраняются как разница. Можно жать после каждого изменения фиксы — лишнего не начислит.</p><div class="acts" style="margin-top:0"><button class="btn ghost sm" id="aRecalc">Пересчитать лапки</button></div>
 <div class="divider"></div><h3>Тестовые открытки</h3><p class="muted" style="margin:4px 0 8px;font-size:14px">Обычные открытки со случайными условиями от «Эльфа-тестера» — их может тянуть кто угодно, включая тебя. Полный сброс их удалит.</p><div class="acts" style="margin-top:0"><input type="number" id="aTestN" min="1" max="30" value="5" style="max-width:100px"><button class="btn sm" id="aTestOk">Накидать в мешок</button></div>
 ${S.http?`<div class="divider"></div><h3>Сброс для тестов</h3><p class="muted" style="margin:4px 0 8px;font-size:14px">Обнуляет прогресс всех участников, ленту, лапки, хлопушки, эффекты и обычные открытки. Остаются: участники и их ники, спрайты, наказания, награды, настройки и все золотые открытки (вернутся в запас).</p><button class="btn ghost sm" id="aReset2">Полный сброс</button>`:""}
 <div class="divider"></div><h3>Открытки в мешке (${bag.length})</h3><div class="hist">${bag.map(c=>`<div class="hi"><div><b>${esc(nm(c.author))}</b>: ${c.golden?"золотая — "+esc(c.task):condRows(c.cond).map(r=>esc(r[1])).join(" · ")}</div><button class="btn ghost sm" data-delc="${esc(c.id)}">Убрать</button></div>`).join("")||`<p class="muted">Пусто</p>`}</div></div></div>`;
}
async function judgeCracker(eff){
 const k=eff||rnd(Object.keys(E).filter(x=>E[x].c==="judge"||E[x].c==="glob"));const e=E[k];const ids=Object.keys(S.players);
 if(e.c==="glob"){
  if(k==="plague"){for(const i of ids)await send({target:i,from:S.me,kind:"vile",key:rnd(VILE)});}
  else{const g={k,until:now()+e.hours*36e5};if(k==="fever")g.cat=Math.floor(Math.random()*P.CATS.length);await saveConfig({globals:[...globals(),g]})}
  addFeed({uid:S.me,msg:"Глобальное событие: «"+e.n+"»"+(k==="fever"?"":"")});return toast("Запущено: "+e.n)}
 if(!ids.length)return toast("Нет участников");
 if(k==="elfgift"||k==="elftrick"){const t=await choose(e.n,e.d,ids.map(i=>({v:i,html:"<b>"+esc(nm(i))+"</b>"})));if(!t)return;await send({target:t,from:S.me,kind:"give",key:k});addFeed({uid:t,msg:"Судья: «"+e.n+"» для {a}"});return}
 if(k==="grinchrun"){const t=rnd(ids);const v=rnd(VILE);await send({target:t,from:S.me,kind:"vile",key:v});addFeed({uid:t,msg:"Чахлик сбежал от судьи и кинул «"+E[v].n+"» в {a}"});return toast("Чахлик прилетел в "+nm(t))}
 if(k==="voice"){const t=rnd(ids);const r=await choose(e.n,nm(t)+" должен спеть новогоднюю песню",[{v:5,html:"<b>Спел</b> — +5"},{v:-5,html:"<b>Отказался</b> — −5"}]);if(r==null)return;addFeed({uid:t,pts:r,msg:"Лучший голос папсназа: {a} "+(r>0?"поёт":"отказывается петь")});return}
}

function fitNames(){document.querySelectorAll(".pname").forEach(el=>{let s=46;el.style.fontSize=s+"px";while(s>14&&el.scrollWidth>el.clientWidth+1){s-=1;el.style.fontSize=s+"px"}})}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fitNames());
addEventListener("resize",()=>fitNames());
/* ---------- обложки игр (Steam через наш сервер) ---------- */

function paintCover(el,c){const sn=el.dataset.cover;if(c&&c.appid&&sn)document.querySelectorAll("a[data-steam]").forEach(a=>{if(a.dataset.steam===sn)a.href=steamUrl(sn)});const u=(c&&c.urls)||[];if(!u.length||el.querySelector(".covimg"))return;let i=0;const img=new Image();img.alt="";img.className="covimg";img.onload=()=>{if(!el.querySelector(".covimg"))el.append(img)};img.onerror=()=>{if(++i<u.length)img.src=u[i]};img.src=u[0]}
function loadCovers(){
 if(!S.http)return;
 document.querySelectorAll("[data-cover]").forEach(el=>{const n=el.dataset.cover;if(!n)return;
  if(COV[n]&&COV[n].then)return COV[n].then(c=>paintCover(el,c));if(COV[n]&&(COV[n].appid||now()-(COV[n].t||0)<9e4))return paintCover(el,COV[n]);
  COV[n]=api("GET","cover?name="+encodeURIComponent(n)).then(c=>{COV[n]=c&&c.appid?c:{...(c||{}),t:now()};document.querySelectorAll("[data-cover]").forEach(e=>{if(e.dataset.cover===n)paintCover(e,c)});return c}).catch(()=>{COV[n]={t:now()};return {}})});
}
/* ---------- маршруты и события ---------- */
const VIEWS=["uchastniki","meshok","pravila","effekty","lenta","masterskaya"];
const view=()=>{const h=location.hash.slice(1);return VIEWS.includes(h)&&(h!=="masterskaya"||S.owner)?h:"uchastniki"};
let rt=0;function schedule(){cancelAnimationFrame(rt);rt=requestAnimationFrame(render)}
function render(){
 const v=view();document.querySelectorAll("#tabs a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+v));$("#admTab").hidden=!S.owner;
 const ids=Object.keys(S.players);$("#pCount").textContent=ids.length+" "+plural(ids.length,"участник","участника","участников");
 {const t=$("#pTimer");if(S.config.end){const ms=new Date(S.config.end+"T23:59:59")-now();if(ms>0){const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4);t.textContent="осталось "+d+" "+plural(d,"день","дня","дней")+", "+String(h).padStart(2,"0")+":"+String(m).padStart(2,"0")}else t.textContent="ивент завершён"}}
 const pm=$("#pMine");pm.hidden=!me();if(me())pm.textContent=mand(pts(S.me));
 if(!S.ready)return;
 const a=document.activeElement;if(a&&$("#view").contains(a)&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA"||a.tagName==="SELECT"))return;
 const html=v==="uchastniki"?renderPlayers():v==="meshok"?renderBag():v==="pravila"?renderRules():v==="effekty"?renderEffects():v==="lenta"?renderFeed():renderAdm();
 const keep=[...document.querySelectorAll("#view .side,#view .res")].map(e=>e.scrollTop);
 const openD=new Set([...document.querySelectorAll("#view details.cpeek[open]")].map(d=>d.dataset.pk));
 const oldV={};document.querySelectorAll("#view video[data-av]").forEach(v=>{oldV[v.dataset.av+"|"+v.className]=v});
 $("#view").innerHTML=html;
 document.querySelectorAll("#view details.cpeek").forEach(d=>{if(openD.has(d.dataset.pk))d.open=true});
 document.querySelectorAll("#view video[data-av]").forEach(v=>{const k=v.dataset.av+"|"+v.className,o=oldV[k];if(o){delete oldV[k];v.replaceWith(o);o.play().catch(()=>{})}});
 document.querySelectorAll("#view .side,#view .res").forEach((e,i)=>{if(keep[i])e.scrollTop=keep[i]});
 bindView();fitNames();processInbox();resolveNames();loadCovers();
}
function bindView(){
 const on=(sel,f)=>{const el=$(sel);if(el)el.onclick=f};
 on("#join",join);on("#aDraw",draw);on("#aRoll",()=>roll(false));on("#aRe",async()=>{const p=me();const n=p&&p.game&&p.game.n;const r=await doReroll();if(r)snowfall(r.list,r.pick,[],false)});on("#aDone",completeForm);on("#aSwap",swapForm);
 on("#aDrop",async()=>{const p=me();const mx=maxOf(p,p.game);const ok=await choose("Дропнуть игру?","Дроп можно только после часа игры. Потеряешь "+Math.round(DROP*100)+"% от максимума ("+Math.round(mx*DROP)+"), эффекты могут это изменить, и получишь случайное наказание.",[{v:1,html:"<b>Да, дропаю</b>"},{v:0,html:"Нет, ещё поиграю"}]);if(ok)dropGame()});
 const ai=$("#avIn");if(ai)ai.onchange=()=>uploadAvatar(ai.files[0],$("#aP").value);
 on("#avGOk",async()=>{const i=$("#aP").value,f=$("#avG").value;if(!i||!f)return;const src="img/avatars/"+f;await S.db.collection("avatars").doc(i).set({img:src}).catch(err);S.av[i]=src;toast("Аватарка для "+nm(i)+" стоит");schedule()});
 on("#avDel",()=>{const i=$("#aP").value;if(!i||!S.av[i])return;S.db.collection("avatars").doc(i).delete().catch(err);delete S.av[i];schedule()});
 const gs=$("#gS");if(gs){gs.oninput=()=>{UI.q=gs.value;$("#gR").innerHTML=searchHTML(UI.q)}}
 on("#mOk",()=>{const n=$("#mN").value.trim(),h=hmRead("mT"),y=+$("#mY").value;if(!n||!(h>0)||!(y>1970))return toast("Впиши название, время и год");UI.q="";pickGolden({n,h,y,f:100,tags:[],dev:"",manual:1})});
 // мешок

 const bc=$("#bCustom");if(bc){bc.oninput=()=>{BLD.custom=bc.value};bc.onblur=()=>schedule()}
 on("#bTagOk",()=>{const v=($("#bTag").value||"").trim().toLowerCase();if(!v)return;const t=TAGS.find(x=>x.toLowerCase()===v||tagRu(x).toLowerCase()===v||(tagRu(x)+" ("+x+")").toLowerCase()===v);if(!t)return toast("Такого тега нет в базе HLTB — выбери из подсказок");if(!BLD.tags.includes(t)&&BLD.tags.length<3)BLD.tags=[...BLD.tags,t];$("#bTag").value="";$("#bTag").blur();schedule()});
 const nt=$("#bNote");if(nt)nt.oninput=()=>BLD.note=nt.value;
 const ml=$("#mcLo"),mh=$("#mcHi");if(ml&&mh){const upd=fin=>{let lo=+ml.value,hi=+mh.value;if(lo>hi){if(document.activeElement===ml){lo=hi;ml.value=lo}else{hi=lo;mh.value=hi}}
   BLD.mc=lo<=0&&hi>=100?null:[lo,hi];$("#mcF").style.left=lo+"%";$("#mcF").style.right=(100-hi)+"%";$("#mcV").textContent=BLD.mc?lo+" – "+hi:"любая";
   const c=$("#bCnt");if(c&&S.gamesReady){const n=countFor(BLD);c.textContent=n;const bp=$("#bPut");if(bp&&!BLD.custom.trim())bp.disabled=n<3||!me()||!(me().owed>0)}if(fin){ml.blur();mh.blur();schedule()}};
  [ml,mh].forEach(el=>{el.oninput=()=>upd(false);el.onchange=()=>upd(true)})}
 const tk=$("#bTask");if(tk)tk.oninput=()=>BLD.task=tk.value;
 on("#bPut",async()=>{const b=$("#bPut");b.disabled=true;let ok;
  if(BLD.mode==="g"){const t=BLD.task.trim();if(t.length<3){b.disabled=false;return toast("Напиши задание")}ok=await putCard({golden:true,task:t.slice(0,200)});if(ok)BLD.task=""}
  else{ok=await putCard({golden:false,cond:{tags:BLD.tags,h:BLD.h,y:BLD.y,mc:BLD.mc,dev:null,custom:BLD.custom.trim().slice(0,80)||null},note:BLD.note.slice(0,80)});if(ok){Object.assign(BLD,{tags:[],h:null,y:null,f:null,dev:"",note:"",custom:""})}}
  schedule()});
 // админ
 on("#aPunOk",()=>{const v=$("#aPun").value.trim();if(!v)return;ADM.pun="";saveConfig({punish:[...(S.config.punish||[]),v.slice(0,160)]})});
 on("#aRRinf",()=>{$("#aRR").disabled=$("#aRRinf").checked});on("#aSave",()=>{const pu=$("#aPick").value.trim();saveConfig({pity:Math.max(0,Math.min(50,Math.round(+$("#aPity").value||0))),fix:Math.max(0,Math.min(30,Math.round(+$("#aFix").value||0))),rerolls:$("#aRRinf").checked?-1:Math.max(0,Math.min(9,Math.round(+$("#aRR").value||0))),goldChance:Math.max(0,Math.min(100,+$("#aGold").value||0)),prizes:$("#aPrz").value.slice(0,600),end:$("#aEnd").value||null,pickUrl:/^https:\/\//.test(pu)?pu:null});toast("Сохранено")});
 on("#aJudge",()=>judgeCracker());document.querySelectorAll("[data-glcancel]").forEach(b=>b.onclick=async()=>{const g=globals()[+b.dataset.glcancel];if(!g)return;const n=E[g.k]?E[g.k].n:g.k;
  const ok=await choose("Отменить «"+n+"»?","Событие сразу перестанет действовать. Уже начисленные лапки не изменятся.",[{v:1,html:"<b>Отменить событие</b>"},{v:0,html:"Нет"}]);if(!ok)return;
  await saveConfig({globals:(S.config.globals||[]).filter(x=>!(x.k===g.k&&x.until===g.until))});addFeed({uid:S.me,msg:"Судья отменил событие «"+n+"»"});toast("Отменено: "+n);schedule()});on("#aGlOk",()=>judgeCracker($("#aGl").value));
 [["#aP","p"],["#aEff","e"],["#aCr","c"],["#aGl","g"]].forEach(([s,k])=>{const el=$(s);if(el){if(ADM[k]&&k!=="p"&&k!=="e")el.value=ADM[k];el.onchange=()=>{ADM[k]=el.value}}});
 on("#aKick",async()=>{const i=$("#aP").value;if(!i)return toast("Выбери участника");const n=nm(i);
  const v=await choose("Удалить «"+n+"»?","Его карточка, эффекты и хлопушки пропадут. Это не отменить.",[{v:1,html:"<b>Убрать из ивента</b><br><span class='muted'>аккаунт останется, сможет вступить заново</span>"},...(i!==S.me?[{v:2,html:"<b>Удалить вместе с аккаунтом</b><br><span class='muted'>ник освободится, войти по паролю будет нельзя</span>"}]:[]),{v:0,html:"Отмена"}]);
  if(!v)return;try{await api("POST","kick",{uid:i,account:v===2});delete S.players[i];if(S.sel===i)S.sel=null;addFeed({uid:S.me,msg:"Судья удалил из ивента: "+n});toast(n+" удалён");schedule()}catch(e){toast(e.message||"Не вышло")}});
 on("#aDump",()=>{const d={exported:new Date().toISOString(),config:S.config,names:S.names,players:S.players,feed:S.feed,cards:S.cards,wheels:S.wheels,wheelitems:S.witems,inbox:S.inbox};
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(d,null,1)],{type:"application/json"}));a.download="papsnaz-dump-"+new Date().toISOString().slice(0,16).replace(/[:T]/g,"-")+".json";document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000)});
 on("#aLog",()=>logDlg(""));
 document.querySelectorAll("[data-repun]").forEach(b=>b.onclick=async()=>{const f=S.feed.find(x=>x.id===b.dataset.repun);if(!f)return;const list=(S.config.punish||[]).filter(x=>x!==f.punish);if(!list.length)return toast("В списке нет других наказаний");
  const np=rnd(list);await S.db.collection("feed").doc(f.id).update({punish:np,punishOld:[...(f.punishOld||[]),f.punish].filter(Boolean),msg:"{a} дропает «"+f.game+"». Наказание: "+np}).catch(err);
  addFeed({uid:f.uid,msg:"Судья перероллил наказание {a} за «"+f.game+"»: "+np});toast("Новое наказание: "+np);schedule()});
 on("#aRecalc",async()=>{if(!S.gamesReady)return toast("База игр ещё грузится");
  const oldAge=y=>y<2000?10:y<=2005?7:y<=2011?5:y<=2017?3:y<=2021?1:0,oldFame=f=>f<30?8:f<200?5:f<1000?2:0;const FV=2;
  /* версии формулы: 0 — плоские бонусы, 1 — проценты, 2 — проценты + фикса */
  const base=(g,actual,v,F)=>{const hl=g.h;const T=actual==null?hl:(actual>=hl||hl<=5?hl:(actual+hl)/2);const tm=Math.round(ladder(T));if(v===0)return tm+oldAge(g.y)+oldFame(g.f);const p=tm+Math.round(tm*ageK(g.y)/100)+Math.round(tm*fameK(g.f)/100);return v===1?p:p+fixFor(hl,F)};
  const ch=[],skip=[];
  for(const f of S.feed){const fxLine=Array.isArray(f.lines)?f.lines.find(l=>l[0]==="Прохождение"):null;const pv=f.rc||(fxLine?2:0),pF=f.rcf!=null?f.rcf:fxLine?fxLine[1]:5,nF=FIX();const pR=f.kind==="drop"?(f.rcr!=null?f.rcr:f.rr!=null?f.rr:.5):null;if((pv>=FV&&pF===nF&&(f.kind!=="drop"||pR===DROP||f.rr===DROP_PLAID||f.rr===0||f.rr===1))||(f.kind!=="done"&&f.kind!=="drop")||typeof f.pts!=="number")continue;
   let g=G.find(x=>norm(x.n)===norm(f.game));if(!g&&f.hltb>0)g={n:f.game,h:f.hltb,y:f.year||0,f:f.fame==null?100:f.fame};if(!g){skip.push(nm(f.uid)+": «"+f.game+"» ("+(f.pts>0?"+":"")+f.pts+")");continue}
   let np;if(f.kind==="done"){if(typeof f.hours!=="number"||!(f.hours>0)){skip.push(f.game);continue}np=f.pts+base(g,f.hours,FV,nF)-base(g,f.hours,pv,pF)}
   else{const o=base(g,null,pv,pF),n=base(g,null,FV,nF);const k=(pR===.5||pR===DROP)?DROP/pR:1;np=o?Math.round(f.pts*n/o*k):f.pts}
   ch.push({f,np})}
  if(!ch.length){if(skip.length)await choose("Пересчитывать нечего","Не пересчитываются (игры нет в базе, вписана вручную): "+skip.join("; ")+". Их можно поправить вручную через «Начислить/снять лапки».",[{v:1,html:"Понятно"}]);else toast("Нечего пересчитывать");return}
  const sel=await new Promise(res=>{openDlg(`<h2>Пересчёт лапок</h2><p class="muted">Сними галочку с записей, которые трогать не надо (например, если там действовал эффект, который пересчёт не видит).</p><div class="loglist">${ch.map((c,i)=>`<label class="logi" style="display:flex;gap:10px;align-items:center;cursor:pointer"><input type="checkbox" data-rc="${i}" checked style="width:auto;min-height:0"><span style="flex:1"><b>${esc(nm(c.f.uid))}</b> · ${c.f.kind==="drop"?"дроп":"прохождение"} «${esc(c.f.game)}»</span><b>${c.f.pts} → ${c.np}</b></label>`).join("")}</div>${skip.length?`<p class="muted" style="margin-top:8px">Не пересчитываются (игры нет в базе): ${skip.map(esc).join("; ")}. Их можно поправить через «Начислить».</p>`:""}<div class="acts" style="justify-content:flex-end"><button class="btn ghost" data-close>Отмена</button><button class="btn" id="rcOk">Применить</button></div>`);
   $("#rcOk").onclick=()=>{const s=[...document.querySelectorAll("[data-rc]")].filter(x=>x.checked).map(x=>ch[+x.dataset.rc]);closeDlg();res(s)};dlg.addEventListener("close",()=>res(null),{once:true})});
  if(!sel||!sel.length)return;
  for(const c of sel)await S.db.collection("feed").doc(c.f.id).update({pts:c.np,rc:FV,rcf:FIX(),...(c.f.kind==="drop"?{rcr:DROP}:{}),...(c.f.pts0==null?{pts0:c.f.pts}:{})}).catch(err);
  toast("Пересчитано: "+sel.length);schedule()});
 on("#aTestOk",async()=>{if(!S.gamesReady)return toast("База игр ещё грузится");const n=Math.max(1,Math.min(30,+$("#aTestN").value||5));const genres=P.TAG_GROUPS[0][1];let made=0;
  for(let i=0;i<n;i++){let cond;for(let t=0;t<20;t++){cond={tags:Math.random()<.85?[rnd(genres)]:[],h:Math.random()<.6?Math.floor(Math.random()*5):null,y:Math.random()<.4?Math.floor(Math.random()*P.YEARS.length):null,mc:Math.random()<.3?[50+Math.floor(Math.random()*35),100]:null,dev:null,custom:null};if(countFor(cond)>=3)break}
   await S.db.collection("cards").add({author:"elf-tester",ts:now(),status:"bag",takenBy:null,golden:false,cond,note:"тестовая открытка"}).catch(err);made++}
  toast("В мешке +"+made+" тестовых открыток")});
 on("#aReset2",async()=>{const ok=await choose("Полный сброс?","Весь прогресс, лента и обычные открытки будут удалены без возможности вернуть. Участники, спрайты, наказания и золотые открытки останутся.",[{v:1,html:"<b>Да, сбросить всё</b>"},{v:0,html:"Отмена"}]);if(!ok)return;try{const r=await api("POST","reset");toast("Сброшено. Участников: "+r.players);S.db.poll&&S.db.poll()}catch(e){toast(e.message)}});
 on("#aNickOk",async()=>{const i=$("#aP").value,n=$("#aNick").value.trim();if(!i||!n)return toast("Выбери участника и впиши ник");try{const r=await api("POST","rename",{uid:i,name:n});S.names[i]=r.name;$("#aNick").value="";toast("Ник изменён: "+r.name+". Входить теперь под новым ником, пароль тот же");schedule()}catch(e){toast(e.message)}});
 on("#aGive",()=>{const i=$("#aP").value,v=Math.round(+$("#aPts").value||0);if(!i||!v)return;addFeed({uid:i,pts:v,msg:"Судья: {a} "+(v>0?"получает":"теряет")+" лапки"+($("#aWhy").value?" — "+$("#aWhy").value.slice(0,80):"")});toast("Готово")});
 on("#aEffOk",()=>{const i=$("#aP").value;if(!i)return;send({target:i,from:S.me,kind:"give",key:$("#aEff").value});addFeed({uid:i,msg:"Судья выдаёт {a} эффект «"+E[$("#aEff").value].n+"»"});toast("Отправлено")});
 on("#aCrOk",()=>{const i=$("#aP").value;if(!i)return;send({target:i,from:S.me,kind:"cracker",key:$("#aCr").value});toast("Отправлено")});
 {const N=$("#agN");if(N){let found=null;N.oninput=()=>{const v=norm(N.value.trim());found=v&&S.gamesReady?G.find(g=>norm(g.n)===v)||null:null;
   if(found){hmSet("agT",found.h);$("#agY").value=found.y;$("#agHint").textContent="Нашлась в базе: "+found.n+" · "+found.y+" · "+fmtH(found.h)}else $("#agHint").textContent=N.value.trim()?"В базе нет — впиши время и год":""};
  on("#agOk",async()=>{const i=$("#aP").value,n=N.value.trim(),h=hmRead("agT"),y=+$("#agY").value;if(!i)return toast("Выбери участника");if(!n)return toast("Впиши название");if(!found&&(!(h>0)||!(y>1970)))return toast("Впиши время и год");
   const game=found?gameObj(found):{n,h,y,f:100,m:0,tags:[],dev:"",manual:1};if(found&&h>0)game.h=h;
   const pl=S.players[i];if(pl&&pl.game&&pl.phase==="play"){const ok=await choose("Заменить игру?","У "+nm(i)+" сейчас «"+pl.game.n+"». Выдать вместо неё «"+game.n+"»?",[{v:1,html:"<b>Да</b>"},{v:0,html:"Отмена"}]);if(!ok)return}
   send({target:i,from:S.me,kind:"setgame",game});addFeed({uid:i,msg:"Судья выдаёт {a} игру «"+game.n+"»"});N.value="";$("#agHint").textContent="";toast("Отправлено — игра появится, когда "+nm(i)+" зайдёт на сайт")})}}
 {const sp=$("#aP"),pi=$("#aPityLeft");const upd=()=>{const pl=S.players[sp.value];if(pi&&pl)pi.value=Math.max(0,PITYN()-(pl.sinceGold||0))};if(sp&&pi){sp.addEventListener("change",upd);upd()}}
 {const sp=$("#aP"),bx=$("#aEffList");const upd=()=>{const pl=S.players[sp.value];if(!bx)return;const l=pl?effs(pl):[];
  bx.innerHTML=!sp.value?'<p class="muted">Выбери участника</p>':l.length?l.map(e=>`<div class="hi"><div><b>${esc(E[e.k]?E[e.k].n:e.k)}</b>${E[e.k]?' <span class="muted">· '+esc(P.CAT_1[E[e.k].c]||"")+'</span>':""}</div><button class="btn ghost sm" data-takeeff="${esc(e.id||"")}" data-tk="${esc(e.k)}">Забрать</button></div>`).join(""):'<p class="muted">Предметов нет</p>';
  bx.querySelectorAll("[data-takeeff]").forEach(b=>b.onclick=async()=>{const i=sp.value,n=E[b.dataset.tk]?E[b.dataset.tk].n:b.dataset.tk;if(!b.dataset.takeeff)return toast("У предмета нет id");
   const ok=await choose("Забрать «"+n+"» у "+nm(i)+"?","Предмет пропадёт без срабатывания.",[{v:1,html:"<b>Забрать</b>"},{v:0,html:"Отмена"}]);if(!ok)return;
   send({target:i,from:S.me,kind:"takeeff",id:b.dataset.takeeff});addFeed({uid:i,msg:"Судья забирает у {a} «"+n+"»"});b.closest(".hi").remove();toast("Заберётся, когда "+nm(i)+" будет на сайте")})};
  if(sp&&bx){sp.addEventListener("change",upd);upd()}}
 {const sp=$("#aP"),bx=$("#aLiqBox");const upd=()=>{if(!bx)return;const i=sp.value;if(!i){bx.innerHTML="";return}
  bx.innerHTML=isLiq(i)?`<span class="muted">Ликвидирован${LIQ()[i]?": "+esc(LIQ()[i]):""}</span><button class="btn ghost sm" id="aUnliq">Восстановить</button>`:`<input id="aLiqR" placeholder="Причина ликвидации" maxlength="200" style="flex:1;min-width:180px"><button class="btn ghost sm" id="aLiq">Ликвидировать</button>`;
  const b1=$("#aLiq");if(b1)b1.onclick=async()=>{const r=$("#aLiqR").value.trim();if(!r)return toast("Впиши причину");const ok=await choose("Ликвидировать "+nm(i)+"?","Опустится в самый низ таблицы, лапки сохранятся, действовать больше не сможет.",[{v:1,html:"<b>Ликвидировать</b>"},{v:0,html:"Отмена"}]);if(!ok)return;
   await saveConfig({liq:{...LIQ(),[i]:r}});addFeed({uid:i,msg:"Судья ликвидирует {a}: "+r});toast("Ликвидирован");schedule()};
  const b2=$("#aUnliq");if(b2)b2.onclick=async()=>{const l={...LIQ()};delete l[i];await saveConfig({liq:l});addFeed({uid:i,msg:"Судья восстанавливает {a} в папсназе"});toast("Восстановлен");schedule()}};
  if(sp&&bx){sp.addEventListener("change",upd);upd()}}
 on("#aPityOk",()=>{const i=$("#aP").value;if(!i)return toast("Выбери участника");if(!PITYN())return toast("Гарантия золотой выключена в настройках");const left=Math.max(0,Math.min(50,Math.round(+$("#aPityLeft").value||0)));
  send({target:i,from:S.me,kind:"setpity",since:PITYN()-left});toast(left?nm(i)+": до золотой "+left:nm(i)+": следующая открытка золотая")});
 on("#aNewCard",async()=>{const i=$("#aP").value;if(!i)return toast("Выбери участника");const pl=S.players[i];const c=pl&&pl.card;
  if(!c)return toast("У "+nm(i)+" сейчас нет открытки");
  const v=await choose("Сменить открытку "+nm(i)+"?","Сейчас: "+(c.golden?"золотая — "+c.task:condRows(c.cond||{}).map(r=>r[1]).join(" · "))+(pl.game?". Текущая игра «"+pl.game.n+"» снимется без штрафа":"")+". Потом он тянет новую открытку из мешка.",[{v:1,html:"<b>Вернуть открытку в мешок</b>"},{v:2,html:"<b>Выкинуть открытку</b><br><span class='muted'>удалится насовсем</span>"},{v:0,html:"Отмена"}]);
  if(!v)return;
  if(c.id){if(v===1)await S.db.collection("cards").doc(c.id).update({status:"bag",takenBy:null}).catch(err);else await S.db.collection("cards").doc(c.id).delete().catch(err)}
  send({target:i,from:S.me,kind:"reset"});addFeed({uid:i,msg:"Судья меняет открытку {a}"+(v===1?" (старая вернулась в мешок)":" (старая выкинута)")+" — тянет новую"});toast("Готово — "+nm(i)+" может тянуть новую открытку")});
 on("#aReset",()=>{const i=$("#aP").value;if(!i)return;send({target:i,from:S.me,kind:"reset"});addFeed({uid:i,msg:"Судья снимает текущую игру {a} без штрафа"});toast("Отправлено")});
}
document.addEventListener("click",e=>{
 const t=e.target;let b;
 if(b=t.closest("[data-sel]")){S.sel=b.dataset.sel;S.selManual=b.dataset.sel!==S.me;UI.q="";return render()}
 if(b=t.closest("[data-review]"))return reviewDlg(b.dataset.review,false);
 if(b=t.closest("[data-eff]"))return effPopup(b.dataset.eff,b.dataset.who);
 if(b=t.closest("[data-crack]"))return openCracker(b.dataset.crack);
 if(b=t.closest("[data-mini]"))return playMini(b.dataset.mini);
 if(b=t.closest("[data-pick]")){const g=G.find(x=>x.n===b.dataset.pick);if(g){UI.q="";pickGolden(gameObj(g))}return}
 if(b=t.closest("[data-wsend]")){const i=document.querySelector(`[data-wsug="${b.dataset.wsend}"]`);if(i){suggestMovie(b.dataset.wsend,i.value);i.value=""}return}
 if(b=t.closest("[data-wspin]"))return spinWheel(b.dataset.wspin);
 if(b=t.closest("[data-rule]")){S.rule=b.dataset.rule;return render()}
 if(b=t.closest("[data-effk]")){S.eff=b.dataset.effk;render();if(innerWidth<=820){const d=document.querySelector("#effDetail");if(d)d.scrollIntoView({behavior:"smooth",block:"start"})}return}
 if(b=t.closest("[data-mode]")){BLD.mode=b.dataset.mode;return render()}
 if(b=t.closest("[data-tag]")){const v=b.dataset.tag;BLD.tags=BLD.tags.includes(v)?BLD.tags.filter(x=>x!==v):[...BLD.tags,v].slice(0,3);return render()}
 if(b=t.closest("[data-k]")){BLD[b.dataset.k]=b.dataset.v===""?null:+b.dataset.v;return render()}
 if(b=t.closest("[data-delc]")){S.db.collection("cards").doc(b.dataset.delc).delete().then(async()=>{const c=S.cards.find(x=>x.id===b.dataset.delc);if(c&&c.author===S.me&&!c.golden&&me()){const q=clone(me());q.owed=(q.owed||0)+1;await savePlayer(q)}}).catch(err);return}
 if(b=t.closest("[data-delp]")){const a=[...(S.config.punish||[])];a.splice(+b.dataset.delp,1);saveConfig({punish:a});return}
});
addEventListener("hashchange",()=>{render();scrollTo({top:0})});
let nreq=0;async function resolveNames(){
 if(S.http||S.demo||!S.user||!S.user.profiles)return;
 const ids=[...new Set([...Object.keys(S.players),...S.feed.map(f=>f.uid),...S.feed.map(f=>f.b),...S.cards.map(c=>c.author)].filter(Boolean))].filter(i=>!(i in S.names));
 if(!ids.length)return;const n=++nreq;
 try{const ps=await S.user.profiles(ids);if(n!==nreq)return;ids.forEach(i=>S.names[i]=(ps&&ps[i]&&ps[i].name)||"Боец");schedule()}catch(e){}
}

/* ---------- декор ---------- */
(function(){const s=$("#lights");const n=26;let h='<path d="M0 6 '+Array.from({length:n},(_,i)=>`Q${(i+.5)*1160/n} 22 ${(i+1)*1160/n} 6`).join(" ")+'" fill="none" stroke="#1d2a1d" stroke-width="2"/>';
 const cols=["#ff4d5e","#ffd166","#5ee08f","#5ab8ff","#ff8bd1"];for(let i=0;i<n;i++){const x=(i+.5)*1160/n;h+=`<g class="b" style="animation-delay:${(i%5)*.45}s"><rect x="${x-2.5}" y="13" width="5" height="4" fill="#555"/><ellipse cx="${x}" cy="22" rx="5" ry="7" fill="${cols[i%5]}"/><ellipse cx="${x}" cy="22" rx="9" ry="11" fill="${cols[i%5]}" opacity=".25"/></g>`}s.innerHTML=h})();
{const bi=new Image();bi.onload=()=>{const b=$("#bgimg");b.style.backgroundImage="url(img/bg.jpg)";b.hidden=false;$("#scene").style.display="none"};bi.src="img/bg.jpg"}
(function(){const c=$("#snow");const x=c.getContext("2d");let W,H,fl=[];
 const rs=()=>{W=c.width=innerWidth*devicePixelRatio;H=c.height=innerHeight*devicePixelRatio;fl=Array.from({length:Math.round(W/12)},()=>({x:Math.random()*W,y:Math.random()*H,r:(Math.random()*2+.6)*devicePixelRatio,s:Math.random()*.6+.25,d:Math.random()*6}))};
 addEventListener("resize",rs);rs();
 if(matchMedia("(prefers-reduced-motion: reduce)").matches){x.fillStyle="rgba(255,255,255,.8)";fl.forEach(f=>{x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill()});return}
 let t=0;const tick=()=>{t+=.01;x.clearRect(0,0,W,H);x.fillStyle="rgba(255,255,255,.85)";for(const f of fl){f.y+=f.s*devicePixelRatio;f.x+=Math.sin(t+f.d)*.3;if(f.y>H){f.y=-4;f.x=Math.random()*W}x.beginPath();x.arc(f.x,f.y,f.r,0,7);x.fill()}requestAnimationFrame(tick)};tick();
})();
render();loadGames();setInterval(()=>{if(S.ready)render()},60000);
boot().catch(e=>{console.log(e);banner("Не удалось запустить страницу","red")});

/* если сайт задеплоили заново — подтянуть новую версию, чтобы не считать по старым правилам */
(function(){let tag=null,warned=false;const chk=async()=>{try{const r=await fetch("app.js",{method:"HEAD",cache:"no-store"});const t=r.headers.get("etag")||r.headers.get("last-modified");if(!t)return;if(tag==null){tag=t;return}if(t!==tag){const busy=(typeof dlg!=="undefined"&&dlg.open)||/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||"");if(!busy)location.reload();else if(!warned){warned=true;toast("Сайт обновился — после этого действия обнови страницу")}}}catch(e){}};chk();setInterval(chk,120000);document.addEventListener("visibilitychange",()=>{if(!document.hidden)chk()})})();
/* снег на экране входа */
(function(){const cv=document.getElementById("introSnow"),intro=document.getElementById("intro");if(!cv||!intro)return;
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const x=cv.getContext("2d");let W,H,dpr;const fit=()=>{dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)};fit();addEventListener("resize",fit);
 const N=Math.round(Math.min(340,W*H/4500));
 const mk=y=>{const z=Math.random();return{x:Math.random()*W,y:y==null?Math.random()*H:y,z,r:.6+z*2.8,s:.3+z*1.4,a:Math.random()*6.28,w:.004+Math.random()*.01,o:.35+z*.6}};
 const F=Array.from({length:N},()=>mk());let wind=0,t0=performance.now();
 const tick=now=>{if(!intro.isConnected||intro.classList.contains("gone")||intro.hidden||getComputedStyle(intro).display==="none"){x.clearRect(0,0,W,H);return}
  const t=(now-t0)/1000;wind=Math.sin(t*.13)*.6+Math.sin(t*.37)*.25;x.clearRect(0,0,W,H);
  for(const f of F){f.a+=f.w;f.y+=f.s;f.x+=Math.sin(f.a)*.45*f.z+wind*f.s*.8;if(f.y>H+6){Object.assign(f,mk(-6))}if(f.x>W+6)f.x=-6;else if(f.x<-6)f.x=W+6;
   x.globalAlpha=f.o;x.fillStyle="#fff";if(f.r>2.4){x.shadowColor="rgba(255,255,255,.8)";x.shadowBlur=6}else x.shadowBlur=0;x.beginPath();x.arc(f.x,f.y,f.r,0,6.283);x.fill()}
  x.globalAlpha=1;x.shadowBlur=0;requestAnimationFrame(tick)};
 requestAnimationFrame(tick)})();
}
