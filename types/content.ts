/**
 * Публичные типы контента и словаря Orbital OS.
 * Сохраняются имена сущностей, используемые в `/data` и `lib/i18n.ts`.
 */
export type LocaleCode = "ru" | "en";

export type NavItem = {
  label: string;
  href: string;
};

export type HeroContent = {
  badge: string;
  /** Подстрока из `title` для оформления градиентом */
  titleHighlight: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  /** Подпись к строке доверия (логотипы) */
  trustCaption: string;
  /** Статусная строка HUD (моноширинный стиль) */
  hudTelemetry: string;
  /** Подпись под визуалом / 3D-слотом (Итерация 3) */
  visualCaption?: string;
};

export type FeatureIcon = "Satellite" | "Radar" | "ShieldLock" | "Network" | "Orbit" | "Signal";

export type Feature = {
  icon: FeatureIcon;
  title: string;
  description: string;
  metric?: {
    value: string;
    label: string;
  };
};

export type TierName = "Observer" | "Commander" | "Galactic";

export type PricingTier = {
  name: TierName;
  /** Напр. Basic/Pro/Enterprise (приписка к плану) */
  tagline: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  isRecommended?: boolean;
  /** «Для кого» */
  audience: string;
  /** Краткое описание; опционально для гибкости вёрстки */
  description?: string;
};

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
  logTimestamp: string;
  logLevel: "INFO" | "WARN" | "OK";
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type FooterLink = {
  label: string;
  href: string;
};

export type SiteDictionary = {
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
  nav: NavItem[];
  /** Шапка и вспомогательные подписи (a11y) */
  shell: {
    mainNavAriaLabel: string;
    mobileMenuPlaceholder: string;
  };
  hero: HeroContent;
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Feature[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    /** Бейдж на карточке `isRecommended` (например Commander) */
    recommendedLabel: string;
    tiers: PricingTier[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Testimonial[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  footer: {
    tagline: string;
    copyright: string;
    /** Подпись к списку контактов (видимая + для aria) */
    contactsLabel: string;
    /** Подпись к навигации по соцсетям (aria / мелкий заголовок) */
    socialsLabel: string;
    contacts: FooterLink[];
    socials: FooterLink[];
  };
};
