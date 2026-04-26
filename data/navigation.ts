import { defaultLocale, getDictionary } from "@/lib/i18n";
import type { FooterLink, NavItem } from "@/types/content";

const dict = getDictionary(defaultLocale);

export const navItems: NavItem[] = dict.nav;
export const footerContacts: FooterLink[] = dict.footer.contacts;
export const footerSocials: FooterLink[] = dict.footer.socials;
