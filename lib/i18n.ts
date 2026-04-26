import type { LocaleCode, SiteDictionary } from "@/types/content";

export type Locale = LocaleCode;

export const defaultLocale: Locale = "en";

const ru: SiteDictionary = {
  meta: {
    title: "Orbital OS — платформа управления спутниковыми созвездиями",
    description:
      "Панель mission control для LEO/MEO: субсекундная телеметрия, автономные манёвры, защищённые каналы и API в одном окне. Сокращайте время реакции на аномалии и масштабируйте флот без разрастания наземной инфраструктуры.",
    ogTitle: "Orbital OS — платформа управления спутниковыми созвездиями",
    ogDescription:
      "Одна ОС для орбиты: поток телеметрии, ИИ-маневры, квантово-устойчивые линки и интеграции. Пилотируйте сеть, а не Excel."
  },
  nav: [
    { label: "Возможности", href: "#features" },
    { label: "Тарифы", href: "#pricing" },
    { label: "Отзывы", href: "#testimonials" },
    { label: "FAQ", href: "#faq" }
  ],
  shell: {
    mainNavAriaLabel: "Основная навигация",
    mobileMenuPlaceholder: "Мобильное меню появится в следующей итерации"
  },
  hero: {
    badge: "LIVE · сетка орбит онлайн",
    titleHighlight: "орбитальным пространством",
    title: "Дирижируйте орбитальным пространством",
    subtitle:
      "Соберите телеметрию, план манёвров и доставку полезной нагрузки в едином потоке. Сокращайте MTTR, держите орбитальные слоты в допусках — без лишнего кластера и «зоопарка» стеков на земле.",
    primaryCta: "Запустить демо",
    secondaryCta: "Техническая документация",
    trustCaption: "Созвездия LEO / MEO · операторы наземного сегмента · интеграторы",
    hudTelemetry: "TELEMETRY <10ms",
    visualCaption: "Интерактивная сцена: точечный глобус, орбиты и потоки данных"
  },
  features: {
    eyebrow: "Возможности",
    title: "Системные возможности Orbital OS",
    subtitle:
      "От потока телеметрии до внешних систем: единая модель данных, прозрачные служебные уровни и API без «клея» вокруг.",
    items: [
      {
        icon: "Signal",
        title: "Телеметрия в реальном времени",
        description:
          "Сглаженные ряды, пороги и тревоги в одной шкале времени. Критичные контуры с приоритетом в плане доставки — без обрывов на пике нагрузки.",
        metric: { value: "<10 мс", label: "медианная задержка" }
      },
      {
        icon: "Orbit",
        title: "Автономное маневрирование",
        description:
          "Профили дельта-V, сочетание с картой объектов, подсказки по окнам сводки. Меньше ручного ввода, больше предсказуемости, когда плотность орбит растёт."
      },
      {
        icon: "ShieldLock",
        title: "Квантовое шифрование",
        description:
          "Сквозное шифрование каналов, ротация ключей, жёсткая идентификация спутника и наземки. Соответствие требованиям к защищённым миссиям — без обходных «костылей»."
      },
      {
        icon: "Network",
        title: "API-интеграция",
        description:
          "REST и GraphQL, webhooks, единая схема событий. Подключайте MES, биллинг, ServiceNow — без копипаста контрактов между средами."
      }
    ]
  },
  pricing: {
    eyebrow: "Тарифы",
    title: "Тарифные планы",
    subtitle:
      "Старт с бесплатного наблюдения, рост в операционные команды и выход на enterprise — с понятной матрицей лимитов и SLA.",
    recommendedLabel: "Рекомендуем",
    tiers: [
      {
        name: "Observer",
        tagline: "Basic (Observer)",
        price: "$0",
        period: "/мес",
        audience: "Пилот на одном аппарате: смотрите health, снимайте срезы и оценивайте Orbital OS без обязательств.",
        description: "Basic (Observer)",
        features: [
          "1 спутник в панели",
          "дашборды и базовая аналитика",
          "архив телеметрии 24 ч",
          "email-уведомления"
        ],
        cta: "Начать бесплатно"
      },
      {
        name: "Commander",
        tagline: "Pro (Commander)",
        price: "$499",
        period: "/мес",
        audience: "Средние флоты: приоритетный канал к наземке, сценарии «что-если» и SLA на задержки.",
        description: "Pro (Commander)",
        features: [
          "до 10 спутников в одной орг-структуре",
          "приоритетный канал и лимит на burst API",
          "предиктивные подсказки и отчёты",
          "поддержка в рабочие часы (SLA)"
        ],
        cta: "Выбрать Commander",
        isRecommended: true
      },
      {
        name: "Galactic",
        tagline: "Enterprise (Galactic)",
        price: "По запросу",
        period: "",
        audience: "Полный контроль, выделенные контуры и гибкие соглашения для крупного созвездия и строгого комплаенса.",
        description: "Enterprise (Galactic)",
        features: [
          "безлимит узлов и отдельные контуры",
          "выделенные каналы к наземке и HSM",
          "кастомные SLA и DPA",
          "персональный миссион-менеджер 24/7"
        ],
        cta: "Связаться"
      }
    ]
  },
  testimonials: {
    eyebrow: "Системные логи",
    title: "Что говорят операторы",
    subtitle: "Сырые «лог-строки» из панели: кто, когда и что сказал о внедрении.",
    items: [
      {
        name: "Маркус Грэм",
        role: "CTO",
        company: "StarLink Solutions",
        quote:
          "Операционные расходы снизились примерно на 40%: один экран вместо трёх внутренних тулзов, флот из 50+ аппаратов теперь ведётся интуитивно.",
        avatar: "https://orbital-os.space/case/avatars/marcus-graham.svg",
        logTimestamp: "2026.03.11 02:17 UTC",
        logLevel: "OK"
      },
      {
        name: "Сара Чен",
        role: "ведущий инженер",
        company: "SpaceDynamics",
        quote:
          "За 15 лет в космической телеметрии не видела UI, который так спокойно ведёт по инциденту: контекст, кто что сделал, и ссылка на runbook в одной колонке.",
        avatar: "https://orbital-os.space/case/avatars/sarah-chen.svg",
        logTimestamp: "2026.03.10 19:44 UTC",
        logLevel: "INFO"
      }
    ]
  },
  faq: {
    eyebrow: "FAQ",
    title: "Вопросы и ответы",
    subtitle: "Безопасность, совместимость с флотом и то, за сколько вы выходите в прод.",
    items: [
      {
        id: "cloud-control-security",
        question: "Как устроена безопасность облачного управления?",
        answer:
          "Плоскость управления разбита на изолированные контуры, ключи в аппаратных модулях, сетевые политики по ролям. Аудит входа и смена секретов — по расписанию, без «ручного» SSH в ядро."
      },
      {
        id: "legacy-satellite-compatibility",
        question: "Есть ли совместимость со старыми моделями спутников?",
        answer:
          "Да. Универсальный наземный шлюз нормализует протоколы примерно за последние 10 лет; миграция идёт поэтапно: сначала телеметрия, затем манёвры и сценарии доставки."
      },
      {
        id: "implementation-timeline",
        question: "Каковы сроки внедрения?",
        answer:
          "Пилот в облаке: от 48 часов после проверки доступа к наземной станции и NDA. Полный ввод с интеграцией в ваши системы — по дорожной карте, обычно 4–8 недель в зависимости от флота."
      }
    ]
  },
  footer: {
    tagline:
      "Orbital OS — панель для тех, кто ведёт орбиту как продукт: от сырых пакетов до решений в реальном времени. Проектируем будущее за пределами атмосферы вместе с вашей командой миссий.",
    copyright: "© 2026 Space-Tech Web Design Agency Case Study",
    contactsLabel: "Контакты",
    socialsLabel: "Соцсети",
    contacts: [
      { label: "hello@orbital-os.space", href: "mailto:hello@orbital-os.space" },
      { label: "+0 (000) 000-00-00", href: "tel:+00000000000" }
    ],
    socials: [
      { label: "Twitter", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "GitHub", href: "#" }
    ]
  }
};

const en: SiteDictionary = {
  meta: {
    title: "Orbital OS — constellation operations platform",
    description:
      "Mission control for LEO/MEO: sub-second telemetry, autonomous maneuvers, hardened links, and APIs in one pane. Cut MTTR and scale the fleet without sprawling ground stacks.",
    ogTitle: "Orbital OS — satellite constellation command",
    ogDescription:
      "One OS for the sky: telemetry streams, AI-assisted burns, quantum-grade links, and integrations. Fly the network, not the spreadsheet."
  },
  nav: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" }
  ],
  shell: {
    mainNavAriaLabel: "Main navigation",
    mobileMenuPlaceholder: "Mobile navigation coming in a future update"
  },
  hero: {
    badge: "LIVE · orbital grid online",
    titleHighlight: "the orbital expanse",
    title: "Conduct the orbital expanse",
    subtitle:
      "Unify telemetry, maneuver plans, and payload handoffs in one stream. Drive down MTTR, keep slots within tolerances—without extra ground clusters or tool sprawl.",
    primaryCta: "Launch demo",
    secondaryCta: "Technical documentation",
    trustCaption: "LEO / MEO constellations · ground-segment operators · systems integrators",
    hudTelemetry: "TELEMETRY <10ms",
    visualCaption: "Interactive scene: dot globe, orbits, and data paths"
  },
  features: {
    eyebrow: "Features",
    title: "Orbital OS capabilities",
    subtitle:
      "From live telemetry to external systems: one data model, clear service tiers, and APIs without glue code.",
    items: [
      {
        icon: "Signal",
        title: "Real-time telemetry",
        description:
          "Smoothed series, thresholds, and alerts on a single timeline. Priority for safety-critical paths—no gaps when load spikes.",
        metric: { value: "<10 ms", label: "median latency" }
      },
      {
        icon: "Orbit",
        title: "Autonomous maneuvering",
        description:
          "Delta-v profiles layered with conjunction data, burn windows, and less manual typing. More predictability as orbital density grows."
      },
      {
        icon: "ShieldLock",
        title: "Quantum-grade encryption",
        description:
          "End-to-end channel encryption, rotating keys, and hard identity for spacecraft and ground. Mission-grade compliance without bolt-on workarounds."
      },
      {
        icon: "Network",
        title: "API integration",
        description:
          "REST, GraphQL, webhooks, and a single event schema. Wire in MES, billing, or ITSM—without copy-pasting contracts across environments."
      }
    ]
  },
  pricing: {
    eyebrow: "Pricing",
    title: "Plans",
    subtitle:
      "Start with free observation, grow into operational fleets, and graduate to enterprise—with clear limits and SLAs.",
    recommendedLabel: "Recommended",
    tiers: [
      {
        name: "Observer",
        tagline: "Basic (Observer)",
        price: "$0",
        period: "/mo",
        audience: "Pilot one vehicle: watch health, slice telemetry, and evaluate Orbital OS with no strings attached.",
        description: "Basic (Observer)",
        features: [
          "1 satellite in the console",
          "dashboards & baseline analytics",
          "24 h telemetry archive",
          "email alerts"
        ],
        cta: "Start free"
      },
      {
        name: "Commander",
        tagline: "Pro (Commander)",
        price: "$499",
        period: "/mo",
        audience: "Mid-size fleets: priority ground access, what-if runs, and latency SLAs that operations can trust.",
        description: "Pro (Commander)",
        features: [
          "up to 10 satellites in one org",
          "priority channel + burst API headroom",
          "predictive hints and scheduled reports",
          "business-hours support (SLA)"
        ],
        cta: "Choose Commander",
        isRecommended: true
      },
      {
        name: "Galactic",
        tagline: "Enterprise (Galactic)",
        price: "On request",
        period: "",
        audience: "Full control, dedicated enclaves, and flexible agreements for large constellations and strict compliance.",
        description: "Enterprise (Galactic)",
        features: [
          "unlimited nodes & isolated enclaves",
          "dedicated ground pipes and HSM-backed keys",
          "custom SLA and DPA",
          "dedicated mission manager 24/7"
        ],
        cta: "Contact us"
      }
    ]
  },
  testimonials: {
    eyebrow: "System logs",
    title: "What operators say",
    subtitle: "Raw console lines: who, when, and what they said about the rollout.",
    items: [
      {
        name: "Marcus Graham",
        role: "CTO",
        company: "StarLink Solutions",
        quote:
          "Operating costs are down roughly 40%: one screen instead of three internal tools, and a 50+ vehicle fleet finally feels intuitive to run.",
        avatar: "https://orbital-os.space/case/avatars/marcus-graham.svg",
        logTimestamp: "2026.03.11 02:17 UTC",
        logLevel: "OK"
      },
      {
        name: "Sarah Chen",
        role: "Lead Engineer",
        company: "SpaceDynamics",
        quote:
          "In 15 years of space telemetry I have not seen a UI that walks you through an incident this calmly: context, ownership, and the runbook link in one column.",
        avatar: "https://orbital-os.space/case/avatars/sarah-chen.svg",
        logTimestamp: "2026.03.10 19:44 UTC",
        logLevel: "INFO"
      }
    ]
  },
  faq: {
    eyebrow: "FAQ",
    title: "Questions and answers",
    subtitle: "Security, fleet compatibility, and how fast you can reach production.",
    items: [
      {
        id: "cloud-control-security",
        question: "How is security handled for cloud-based control?",
        answer:
          "The control plane is split into isolated enclaves, root keys are kept in hardware, and access is role-based at the network edge. Auditing and secret rotation are scheduled—no ad-hoc SSH to the core."
      },
      {
        id: "legacy-satellite-compatibility",
        question: "Is there compatibility with older satellite models?",
        answer:
          "Yes. A universal ground gateway normalizes traffic for protocols from roughly the last decade, and you phase in: telemetry first, then maneuvers and higher-level automations."
      },
      {
        id: "implementation-timeline",
        question: "What is the implementation timeline?",
        answer:
          "A cloud pilot can start in about 48 hours after NDA and ground access checks. Deeper integration with your stack typically lands on a 4–8 week roadmap depending on fleet size."
      }
    ]
  },
  footer: {
    tagline:
      "Orbital OS is mission control for teams who run orbit as a product—from raw frames to real-time calls. We design the future beyond the atmosphere with your flight operations crew.",
    copyright: "© 2026 Space-Tech Web Design Agency Case Study",
    contactsLabel: "Contact",
    socialsLabel: "Social",
    contacts: [
      { label: "hello@orbital-os.space", href: "mailto:hello@orbital-os.space" },
      { label: "+0 (000) 000-00-00", href: "tel:+00000000000" }
    ],
    socials: [
      { label: "Twitter", href: "#" },
      { label: "LinkedIn", href: "#" },
      { label: "GitHub", href: "#" }
    ]
  }
};

export const dictionaries: Record<Locale, SiteDictionary> = {
  ru,
  en
};

export function getDictionary(locale: Locale): SiteDictionary {
  return dictionaries[locale];
}

export function getLocaleFromHeader(acceptLanguage: string | undefined): Locale {
  if (!acceptLanguage) {
    return defaultLocale;
  }
  const primary = acceptLanguage.split(",")[0]?.trim().toLowerCase() ?? "";
  if (primary.startsWith("ru")) {
    return "ru";
  }
  return "en";
}
