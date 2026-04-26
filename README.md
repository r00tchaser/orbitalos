# Orbital OS — Платформа управления спутниковыми созвездиями

> Case-сайт космического SaaS-продукта: единая операционная система для мониторинга, маневрирования и передачи данных в реальном времени.

**Слоган:** Дирижируйте орбитальным пространством.

---

## Стек

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript 5**
- **Tailwind CSS 3**
- **Framer Motion 12** — анимации секций и интерактив
- **three 0.180** + **@react-three/fiber 9.6** + **@react-three/drei 10.7** — 3D-глобус Hero (Итерация 3)

## Запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

### Dev-заметки

- При странных ошибках Turbopack вида `Expected file content at node_modules/next/dist/lib/default-transpiled-packages.json` — очистить кэш сборщика:

  ```bash
  rm -rf .next && npm run dev
  ```

- Если Next.js ругается на inferred workspace root (`We couldn't find the Next.js package (next/package.json) from the project directory: /Users/mac/Cursor/Startup Case/app`) — зафиксировать корень Turbopack в `next.config.ts`:

  ```ts
  export default {
    turbopack: { root: __dirname }
  } satisfies import('next').NextConfig;
  ```

## Структура проекта

- `app/` — роутинг, layout, глобальные стили
- `components/sections/` — секции лендинга (Hero, HeroMotion, HeroVisual, HeroGlobe, Features, Pricing, Testimonials, FAQ, Header, Footer)
- `components/three/` — WebGL-сцена Hero (DotGlobe, Orbits, Satellites, DataLines, HeroWebGLContent, FrameDriver, useSceneLifecycle, утилиты сферы Фибоначчи и большого круга)
- `components/ui/` — переиспользуемые UI-компоненты (HeroVisualFallback, HeroVisualStaticArt, HeroVisualOverlays, HeroPartnerMarks, и новые UI по мере итераций)
- `data/` — контент секций, реэкспорт из словаря (features, pricing, testimonials, faq, navigation)
- `lib/i18n.ts` — двуязычный словарь (ru/en), единый источник истины для контента
- `lib/heroVisualShell.ts` — общая оболочка Hero-визуала (гарантирует CLS=0 при подмене fallback на Canvas)
- `types/content.ts` — типы контента

---

## Контент сайта

### 1. Hero
- **Заголовок:** Дирижируйте орбитальным пространством
- **Подзаголовок:** Единая ОС для мониторинга, маневрирования и передачи данных в реальном времени. Масштабируйте вашу спутниковую сеть без инфраструктурных барьеров.
- **CTA:** `Запустить демо`, `Техническая документация`
- **Визуал:** интерактивная 3D-модель Земли с динамической сеткой спутников, реагирующая на скролл и курсор.

### 2. Features
Центральный блок карточек с неоновой индикацией:
- **Real-time Телеметрия** — задержка <10 мс, живой поток данных (metric-badge).
- **Автономное маневрирование** — ИИ-алгоритмы предотвращения столкновений.
- **Квантовое шифрование** — защита данных военного уровня.
- **API-интеграция** — REST и GraphQL для наземных станций.

### 3. Pricing
Три тарифа в стиле glassmorphism:
- **Basic (Observer)** — $0/мес. 1 спутник, базовая аналитика, архив 24ч.
- **Pro (Commander)** [рекомендуемо] — $499/мес. До 10 спутников, приоритетный канал, предиктивная аналитика.
- **Enterprise (Galactic)** — по запросу. Безлимит узлов, менеджер 24/7, выделенная инфраструктура.

### 4. Testimonials
Оформлены как логи системы управления:
- *Маркус Грэм, CTO StarLink Solutions* — «сократили операционные расходы на 40%».
- *Сара Чен, ведущий инженер SpaceDynamics* — «лучший UI для космических данных за 15 лет».

### 5. FAQ
Интерактивный аккордеон:
- Безопасность облачного управления.
- Поддержка старых моделей спутников.
- Сроки внедрения (от 48 часов).

### 6. Footer
«Orbital OS. Проектируем будущее за пределами атмосферы.»
Ссылки: Twitter · LinkedIn · GitHub.
© 2026 Space-Tech Web Design Agency Case Study.

---

## Визуальные референсы

В исходном брифе (`маркдаун кейса`) визуальных референсов не было — только текстовые дескрипторы стиля («неоновая индикация», «glassmorphism», «логи системы управления», «интерактивный аккордеон», «3D-модель Земли»). Ниже зафиксировано то, как эти дескрипторы интерпретированы, плюс неявный «коридор» эстетики. Скрины/ссылки не обязательны для Итерации 4, но желательны перед Итерациями 5 и 6.

### Принятые интерпретации

| Секция | Формулировка из брифа | Интерпретация |
|---|---|---|
| Hero | «Интерактивная 3D-модель Земли с динамической сеткой спутников» | wireframe dot-globe + data-packet lines (Итерация 3) |
| Features | «карточки с неоновой индикацией» | бордер white/10 → glow `shadow-neon-cyan` при hover, cyan/violet по чередованию |
| Pricing | «эффект стеклянного блюра (Glassmorphism)» | `backdrop-blur-md` + border white/10, акцент на Commander через scale и бейдж |
| Testimonials | «как логи из системы управления» | моно-шрифт, префиксы `> LOG`, поля `logTimestamp` и `logLevel` |
| Pro-тариф | «[РЕКОМЕНДУЕМО]» | `isRecommended: true`, визуальный scale-up, бейдж |

### Палитра (зафиксирована)

- Deep space: `#05060a` (`space.950`)
- Accent cyan: `#22d3ee` (`neon.cyan`)
- Accent violet: `#a78bfa` (`neon.violet`)
- Accent magenta (резерв): `#e879f9` (`neon.magenta`)
- Muted text: `#8b9bb4` (`muted`)
- Surface (glass): `rgba(15, 23, 42, 0.55)` (`surface`)

### Неявный бенчмарк эстетики

Сдержанный dark-space без перегруза неоном:

- Linear.app — чистота и grainy-текстура
- Stripe.com — плавные градиенты и «ощутимые» карточки
- Cobe.js / Vercel `/globe` — форма глобуса точками
- Railway.app, SpaceX.com — HUD-подписи моно-шрифтом
- Arc browser, ElevenLabs — тонкий glassmorphism без «фроста»

Если целевая эстетика ближе к Apple Vision Pro, Octane-рендеру или cyberpunk — понадобятся скрины/moodboard перед Итерациями 5–6, иначе сдвиг заметнее после Pricing.

---

## Итерации разработки

Статусы:
- **[DONE]** — выполнено.
- **[NEXT]** — следующий шаг, промт для Composer 2 зафиксирован.
- **[PLANNED]** — запланировано, промт будет сформулирован позже.

### Итерация 0 — Каркас и инфраструктура [DONE]
- Инициализация Next.js (App Router) + TypeScript.
- Подключение Tailwind, PostCSS, ESLint.
- Базовый `layout.tsx`: тёмная космическая тема, шрифты, SEO-метаданные.
- Настройка токенов палитры в `tailwind.config.ts` (deep space, neon cyan/violet акценты).
- Заготовка каталогов `components/sections`, `components/ui`, `data`, `lib`, `types`.

**Результат:** пустая страница с корректной темой и типографикой.

---

### Итерация 1 — Контент-слой и типы [DONE]
- Типы в `types/content.ts` (Feature, PricingTier, Testimonial, FaqItem, HeroContent, SiteDictionary, FeatureIcon, TierName, LocaleCode).
- Двуязычный словарь в `lib/i18n.ts` (ru — базовый, en — синхронный), `getDictionary(locale)`, `getLocaleFromHeader`.
- Файлы `/data/*` — тонкие реэкспорты из словаря (без литералов).
- Заложены поля для будущих итераций: `Feature.metric`, `PricingTier.audience` / `tagline`, `Testimonial.logTimestamp` / `logLevel`, `FaqItem.id`.

**Результат:** контент отделён от разметки, секции получают данные через словарь.

---

### Итерация 2 — Hero Section [DONE]
- `Hero.tsx` (серверный): `id="hero"`, двухколоночный грид 6/6 на `lg`, `min-h-[calc(100svh-5rem)]`.
- `HeroMotion.tsx` (клиентский): последовательный stagger badge → h1 → subtitle → CTA → trust-row, градиент `neon-cyan → neon-violet` на `titleHighlight`.
- `HeroVisualFallback.tsx`: SVG/CSS HUD с угловыми рамками, пульсирующими точками и координатной сеткой.
- `HeroVisual.tsx`: серверная обёртка-слот под 3D (позже переработана в Итерации 3).
- `HeroPartnerMarks.tsx`: монохромные SVG-лого в trust-row.
- `prefers-reduced-motion`: анимации корректно отключаются.

**Результат:** первый экран с CTA, анимацией входа и подготовленной зоной под 3D-сцену без layout shift.

---

### Итерация 3 — Интерактивный 3D-глобус (wireframe + data-flow) [DONE]

**Зафиксированная концепция:** `wireframe dot-globe + data-packet lines`. Земля как облако точек по сфере, несколько неоновых рёбер между узлами, по которым бегут светящиеся пакеты. Без текстурированной Земли, без тяжёлых ассетов.

**Реализовано:**
- Зависимости: `three@0.180`, `@react-three/fiber@9.6`, `@react-three/drei@10.7`, `@types/three`.
- `components/sections/HeroGlobe.tsx` — `<Canvas dpr=[1, 1.5] frameloop="demand">`, WebGL-детект с фолбэком на `HeroVisualFallback`, `alpha: true`.
- `components/three/DotGlobe.tsx` — точки по сетке Фибоначчи.
- `components/three/Orbits.tsx` — 2–3 орбиты с разными euler-наклонами.
- `components/three/Satellites.tsx` — спутники-инстансы на орбитах.
- `components/three/DataLines.tsx` — дуги большого круга с шейдером бегущего пакета.
- `components/three/HeroWebGLContent.tsx` — композиция сцены.
- `components/three/FrameDriver.tsx` — invalidate-пайплайн для `frameloop="demand"`.
- `components/three/useSceneLifecycle.ts` — IntersectionObserver + `visibilitychange` для паузы.
- `components/three/fibonacciSphere.ts`, `greatCircle.ts`, `satTrack.ts` — математика сцены.
- `components/sections/HeroVisual.tsx` — `next/dynamic({ ssr: false })` + `useSyncExternalStore` для `prefers-reduced-motion` и `pointer: coarse`, SSR всегда отдаёт fallback.
- `lib/heroVisualShell.ts` — общая оболочка `HERO_VISUAL_OUTER` гарантирует CLS=0 при подмене fallback → Canvas.
- `components/ui/HeroVisualOverlays.tsx`, `HeroVisualStaticArt.tsx` — разделение HUD-оверлеев и декоративного SVG.

**Результат:** «живой космос» в Hero вместо статичной иллюстрации, fallback корректно подхватывается для SSR и пользователей с reduced motion / touch-устройств.

---

### Итерация 4 — Features Section [NEXT]

**Задачи:**
- `components/sections/Features.tsx` переписать из плейсхолдера в полноценную секцию: серверный компонент, данные из `getDictionary('ru').features`, грид 1 / 2 / 4 колонки.
- `components/ui/FeatureCard.tsx` — клиентский компонент с `whileInView` stagger (delay 0.08·i), rounded-2xl, border white/10, hover glow через `shadow-neon-cyan`, 3D-tilt на `mousemove` (только при `pointer: fine` и без `prefers-reduced-motion`).
- `components/ui/FeatureIcon.tsx` — серверный маппер строкового union `FeatureIcon` на inline SVG (Satellite, Radar, ShieldLock, Network, Orbit, Signal), без внешних иконочных библиотек.
- Metric-badge у Signal-карточки (`<10 мс` / `задержка`) — моно-шрифт, пульсация точки через существующий `animate-hero-pulsar`.
- Чередование cyan/violet по `index % 2`.

**Критерии приёмки:**
- `npm run build` и `npm run lint` — без ошибок.
- В `data/features.ts` изменений нет — контент через словарь.
- Responsive: 360×640, 768, 1920 — без горизонтального скролла.
- CLS секции = 0.
- `prefers-reduced-motion`: анимации и tilt отключены; карточки отрисованы сразу.
- Никаких новых npm-зависимостей.

---

### Итерация 5 — Pricing Section [PLANNED]
- Компонент `GlassPanel` в `components/ui` — стеклянный блюр (`backdrop-filter`).
- Три тарифа с акцентом на «Commander» (scale, бордер, бейдж «Рекомендуемо»).
- Поле `audience` («Для кого») и списки «включено» с иконками-галочками.
- CTA на каждой карточке.
- Адаптивная раскладка: колонка на мобильных, ряд на десктопе.

**Перед стартом:** желательны 1–2 скрина/ссылки с примером нужной интенсивности glassmorphism (Arc / Linear / Apple-style).

---

### Итерация 6 — Testimonials [PLANNED]
- Карточки в стиле терминала: моно-шрифт, префиксы `> LOG`, поля `logTimestamp` и `logLevel`.
- Мигающий курсор, таймстемпы как декоративный элемент.
- Плавное появление при скролле.

**Перед стартом:** решить, насколько «буквально терминал» — sci-fi с ASCII-рамками или сдержанный dev-tool log в духе GitHub Actions.

---

### Итерация 7 — FAQ аккордеон [PLANNED]
- `Accordion` в `components/ui` (headless-логика + анимация высоты через Framer Motion).
- Единичное раскрытие, якоря по `FaqItem.id`.
- Доступность: `aria-expanded`, управление с клавиатуры, focus-ring.

---

### Итерация 8 — Footer и навигация [PLANNED]
- Футер с тэглайном, соц-иконками (Twitter, LinkedIn, GitHub), копирайтом 2026.
- Sticky-хедер с плавной прокруткой к секциям.
- Мобильное меню-дровер.

---

### Итерация 9 — Полировка и производительность [PLANNED]
- Адаптив и responsive-проверка (mobile/tablet/desktop).
- Lighthouse-аудит: оптимизация изображений (`next/image`), шрифтов (`next/font`), динамические импорты тяжёлых сцен.
- Доступность: контрасты, alt-тексты, семантика.
- SEO: OpenGraph, Twitter card, `metadata` в `app/layout.tsx`.
- Переключатель локали ru/en (словарь готов).

---

### Итерация 10 (опционально) — Интеграции [PLANNED]
- Реальная форма «Запустить демо» (Resend / серверный action).
- Аналитика (Plausible / Vercel Analytics).
- CMS-слой (Sanity / Contentlayer) для замены `data/*`.
- CI: GitHub Actions (lint + build + preview на Vercel).

---

## Кастомизация

- **Тексты:** `lib/i18n.ts` (единый источник истины)
- **Features:** `data/features.ts` (реэкспорт из словаря)
- **Pricing:** `data/pricing.ts`
- **Testimonials:** `data/testimonials.ts`
- **FAQ:** `data/faq.ts`
- **Цвета/тема:** `tailwind.config.ts`
- **SEO:** `app/layout.tsx`

---

© 2026 Space-Tech Web Design Agency Case Study.
