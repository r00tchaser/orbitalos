import { defaultLocale, getDictionary } from "@/lib/i18n";
import type { FaqItem } from "@/types/content";

export const faqItems: FaqItem[] = getDictionary(defaultLocale).faq.items;
