"use client";

import { HeroVisualOverlays } from "@/components/ui/HeroVisualOverlays";
import { HERO_VISUAL_OUTER } from "@/lib/heroVisualShell";
import { SPLINE_HERO_MOTION_IFRAME_URL } from "@/lib/heroSplineScene";
import type { HeroContent } from "@/types/content";

type HeroSplineProps = {
  hero: Pick<HeroContent, "hudTelemetry" | "visualCaption">;
};

/**
 * Hero-визуал: embed Spline (my.spline) в той же оболочке, что и раньше.
 */
export default function HeroSpline({ hero }: HeroSplineProps) {
  return (
    <div className={HERO_VISUAL_OUTER} aria-hidden>
      <HeroVisualOverlays
        hero={hero}
        main={
          <div className="absolute inset-0 h-full min-h-0 w-full min-w-0">
            <iframe
              className="block h-full w-full border-0"
              height="100%"
              loading="lazy"
              src={SPLINE_HERO_MOTION_IFRAME_URL}
              title="Spline scene"
              width="100%"
            />
          </div>
        }
      />
    </div>
  );
}
