import { defaultLocale, getDictionary } from "@/lib/i18n";
import type { PricingTier } from "@/types/content";

export const pricingTiers: PricingTier[] = getDictionary(defaultLocale).pricing.tiers;
