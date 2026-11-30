# Новогодний папсназ

Сайт ивента: статика в `public/`, API в `functions/api/` (Cloudflare Pages Functions + D1).

## Настройка Cloudflare Pages
- Build command: пусто, Build output directory: `public`
- Settings → Bindings → D1 database, имя переменной `DB`
- Первый зарегистрированный на сайте ник становится судьёй (видит «Мастерскую»).

Локально: `npx wrangler pages dev public --d1 DB=local`
