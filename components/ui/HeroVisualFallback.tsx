import type { HeroContent } from "@/types/content";
import { HERO_VISUAL_OUTER } from "@/lib/heroVisualShell";
import { cn } from "@/lib/utils";
import { HeroVisualOverlays } from "@/components/ui/HeroVisualOverlays";
import { HeroVisualStaticArt } from "@/components/ui/HeroVisualStaticArt";

type HeroVisualFallbackProps = {
  hero: Pick<HeroContent, "hudTelemetry" | "visualCaption">;
  className?: string;
};

/**
 * Статичный / SSR-фолбэк; то же внешнее оформление, что и у HeroGlobe.
 */
export function HeroVisualFallback({ hero, className }: HeroVisualFallbackProps) {
  return (
    <div className={cn(HERO_VISUAL_OUTER, className)} aria-hidden>
      <HeroVisualOverlays hero={hero} main={<HeroVisualStaticArt />} />
    </div>
  );
}
