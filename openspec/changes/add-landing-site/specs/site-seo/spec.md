# site-seo

## ADDED Requirements

### Requirement: Базові метадані
Кожна сторінка SHALL мати унікальні `<title>` і `<meta name="description">`, канонічний URL, побудований від конфігурованої змінної `site` (єдина точка заміни до купівлі домену), та коректний `lang="en"`.

#### Scenario: Метадані головної
- **WHEN** відкрито вихідний код `/`
- **THEN** присутні title з назвою Glimzy і меседжем, description, canonical і `html lang="en"`

### Requirement: Соціальні картки
Сайт SHALL віддавати Open Graph і Twitter Card метатеги з брендованою OG-картинкою 1200×630 (світлий «галерейний» фон, wordmark `glimzy.`, заголовок, фрагмент стіни слів).

#### Scenario: Прев'ю в месенджері
- **WHEN** посилання на сайт вставляють у месенджер або соцмережу
- **THEN** розгортається брендована картка з правильними заголовком, описом і зображенням 1200×630

### Requirement: Sitemap і robots
Білд SHALL генерувати sitemap, а `robots.txt` SHALL дозволяти індексацію і посилатися на sitemap.

#### Scenario: Файли для краулерів
- **WHEN** краулер запитує `/robots.txt` і sitemap за вказаним у ньому шляхом
- **THEN** обидва файли існують, robots.txt містить директиву Sitemap з абсолютним URL

### Requirement: Favicon та іконки
Сайт SHALL мати SVG-favicon (синя крапка Klein на порцеляновому квадраті з hairline-рамкою — знак від wordmark `glimzy.`) з fallback `favicon.ico` і `apple-touch-icon` 180×180.

#### Scenario: Іконка вкладки
- **WHEN** сайт відкрито у вкладці браузера або збережено на домашній екран iOS
- **THEN** показується брендована іконка, а не заглушка

### Requirement: Кастомна 404
Невідомі URL SHALL віддавати брендовану сторінку 404 у голосі продукту з посиланням на головну.

#### Scenario: Неіснуючий шлях
- **WHEN** відвідувач відкриває `/does-not-exist`
- **THEN** рендериться кастомна 404 у спільному лейауті з робочим посиланням на `/`

### Requirement: Структуровані дані
Головна сторінка SHALL містити JSON-LD типу `Organization` з назвою, URL і логотипом.

#### Scenario: Валідність JSON-LD
- **WHEN** JSON-LD головної перевіряється валідатором schema.org
- **THEN** блок парситься без помилок і має тип Organization

### Requirement: Перф-бюджет
Продакшн-білд SHALL вкладатися в бюджет: сумарний JS ≤10KB gzip; шрифти — woff2-сабсети, що завантажуються на головній: ≤8 файлів і ≤200KB сумарно (латиниця + latin-ext + кирилиця на чотири гарнітури v2; statically-subset Literata замість variable — економія ~200KB), критичні з preload; CLS = 0. Lighthouse (mobile) SHALL показувати ≥95 у всіх чотирьох категоріях.

#### Scenario: Аудит білда
- **WHEN** продакшн-білд проганяється через Lighthouse mobile
- **THEN** Performance, Accessibility, Best Practices і SEO — кожна ≥95, а сумарна вага JS у білді ≤10KB gzip
