# Glimzy — фото-стайлгайд (v0, чернетка з лендінгу)

Цей документ — вхідні дані для відкритого питання №3 PRD (стайлгайд AI-зображень)
**для додатку**. Лендінг v2 фото не використовує взагалі (айдентика — чиста типографіка,
див. design.md v2), тож цей стайлгайд стосується виключно карток у майбутньому застосунку.

## Художній напрям

- Фотореалізм, кінематографічний лук: тепле контрове світло (golden hour / dusk),
  неглибокий фокус, легкий haze
- Один чіткий сюжетний центр у верхніх 2/3 кадру; **нижня третина спокійна і темніша** —
  там лежить текст картки (слово, переклад, речення)
- Палітра тяжіє до бурштину (#E8A33D) у світлі й глибоких синьо-фіолетових у тінях —
  це зшиває фото з айдентикою «вогник у темряві»
- Без людей великим планом (права, різноманітність, старіння стилю), без тексту й
  логотипів у кадрі

## Технічні вимоги

- Вертикаль 9:16, цільова роздільність 1080×1920 (мінімум)
- Експорт для вебу: AVIF/WebP, перший кадр hero ≤120KB
- Батч: 8–12 кандидатів на слово-набір, ручний відбір найкращих 5

## Промпт-шаблон

```
Photorealistic vertical photograph, 9:16, cinematic look.
Subject: {SUBJECT — конкретна сцена для слова}.
Warm backlight at golden hour, gentle atmospheric haze, shallow depth of field.
Amber and deep indigo palette, calm darker lower third of the frame.
Shot on 35mm, f/2.0, natural grain. No people in focus, no text, no logos.
```

### Приклади для п'яти демо-слів лендінгу

| Слово | SUBJECT |
|---|---|
| sunrise | first light over a quiet sea horizon, thin clouds catching amber |
| harbor | small fishing boats resting in a dusk harbor, warm lights on water |
| ember | last embers glowing in a dark fire pit, sparks rising |
| lantern | single paper lantern drifting over calm water at night |
| glimmer | faint golden light shimmering between dark waves |

## Критерії ручного QC (перед потраплянням у продукт)

1. Слово вгадується з кадру без підпису (предметність)
2. Нижня третина не конфліктує з текстом (контраст після скриму)
3. Немає AI-артефактів: зайві пальці/об'єкти, поламана геометрія, «пластик»
4. Кадр тримає палітру набору (бурштин + індиго), не випадає зі стрічки
5. Вертикальна композиція виживає обрізання під різні екрани (safe area зверху)

## Як підключити фото в лендінг

1. Покласти відібрані кадри в `src/assets/cards/{id}.jpg` (id з `src/data/cards.ts`)
2. У `DemoCard.astro` замінити `<div class="scene scene--{id}">` на `<Image>` з
   `astro:assets` (AVIF, `loading="eager"` + preload лише для першого кадру)
3. Прибрати відповідні `.scene--*` градієнти; скрим і зерно залишити — вони працюють
   і поверх фото
4. Перевірити контраст тексту на нових кадрах (шкала: WCAG ≥4.5:1 для body-тексту)
