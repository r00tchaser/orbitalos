import { cn } from "@/lib/utils";

/**
 * Внешняя оболочка визуала Hero — общая с HeroVisualFallback и HeroGlobe (без CLS).
 */
export const HERO_VISUAL_OUTER = cn(
  "relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15",
  "bg-surface/80 shadow-[0_0_0_1px_rgba(255,255,255,0.06),inset_0_0_40px_rgba(34,211,238,0.04)]",
  "backdrop-blur-md md:aspect-square",
  "max-md:aspect-auto max-md:min-h-[50vh] max-md:max-h-[60vh] max-md:w-full"
);
