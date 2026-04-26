import { defaultLocale, getDictionary } from "@/lib/i18n";
import type { Testimonial } from "@/types/content";

export const testimonials: Testimonial[] = getDictionary(defaultLocale).testimonials.items;
