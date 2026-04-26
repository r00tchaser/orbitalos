"use client";

import dynamic from "next/dynamic";
import { Suspense, useMemo } from "react";
import { HeroVisualFallback } from "@/components/ui/HeroVisualFallback";
import type { HeroContent } from "@/types/content";

type VisualHero = Pick<HeroContent, "hudTelemetry" | "visualCaption">;

const DynamicHeroSpline = dynamic(
  () => import("@/components/sections/HeroSpline"),
  { ssr: false }
);

type HeroVisualProps = {
  hero: HeroContent;
};

/**
 * Spline-визуал (iframe my.spline) на клиенте, лениво подключаемый чанк.
 * Фолбэк — во время загрузки / Suspense.
 */
export default function HeroVisual({ hero }: HeroVisualProps) {
  const pick = useMemo<VisualHero>(
    () => ({
      hudTelemetry: hero.hudTelemetry,
      visualCaption: hero.visualCaption
    }),
    [hero.hudTelemetry, hero.visualCaption]
  );

  return (
    <Suspense fallback={<HeroVisualFallback hero={pick} />}>
      <DynamicHeroSpline hero={pick} />
    </Suspense>
  );
}
