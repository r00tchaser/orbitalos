import { defaultLocale, getDictionary } from "@/lib/i18n";
import type { SiteDictionary } from "@/types/content";

export const content: SiteDictionary = getDictionary(defaultLocale);

export function t<Section extends keyof SiteDictionary>(section: Section): SiteDictionary[Section] {
  return content[section];
}
