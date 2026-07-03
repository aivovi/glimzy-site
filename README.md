# glimzy-site

Маркетинговий лендінг Glimzy — статичний сайт на Astro. Айдентика v1 («вогник у темряві»),
жива демо-картка стрічки, нуль форм і трекерів.

## Команди

```bash
npm run dev       # дев-сервер на :4321
npm run build     # прод-білд у dist/
npm run preview   # перегляд прод-білда
npm run assets    # регенерація favicon.ico / apple-touch-icon.png / og.jpg
                  # (потрібен запущений dev-сервер і встановлений Chrome)
```

## Плейсхолдери до заміни перед запуском

| Що | Де | Поточне значення |
|---|---|---|
| Домен | `astro.config.mjs` → `site` | `https://glimzy.com` (домен ще не куплено — PRD, питання №1) |
| Email | `Footer.astro`, `privacy.astro`, `terms.astro`, `Base.astro` (JSON-LD) | `volo@glimzy.com` |

## Фото

Сайт v2 фото не використовує (айдентика — чиста типографіка). Промпт-шаблон у
[docs/photo-style.md](docs/photo-style.md) стосується карток майбутнього додатку.

## Структура

Специфікації та дизайн-рішення: `openspec/changes/add-landing-site/`
(proposal → design → specs → tasks).
