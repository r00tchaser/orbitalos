import { defaultLocale, getDictionary } from "@/lib/i18n";
import type { Feature } from "@/types/content";

export const features: Feature[] = getDictionary(defaultLocale).features.items;
