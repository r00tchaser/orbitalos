"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect, useMemo, useState } from "react";
import { HeroVisualFallback } from "@/components/ui/HeroVisualFallback";
import type { HeroContent } from "@/types/content";

type VisualHero = Pick<HeroContent, "hudTelemetry" | "visualCaption">;

const DynamicHeroGlobe = dynamic(
  () => import("@/components/sections/HeroGlobe"),
  { ssr: false }
);

type HeroVisualProps = {
  hero: HeroContent;
};

/**
 * Статический фолбэк: только prefers-reduced-motion.
 * `pointer: coarse` не отключает WebGL (плотность/интеракции в самой сцене).
 * До mount на клиенте показываем тот же фолбэк, что и на SSR, без гидратационного конфликта.
 */
function useWebglPathAllowed() {
  const [allowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setAllowed(!mq.matches);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
    };
  }, []);

  return allowed;
}

export default function HeroVisual({ hero }: HeroVisualProps) {
  const pick = useMemo<VisualHero>(
    () => ({
      hudTelemetry: hero.hudTelemetry,
      visualCaption: hero.visualCaption
    }),
    [hero.hudTelemetry, hero.visualCaption]
  );

  const webglPath = useWebglPathAllowed();

  if (webglPath === null || !webglPath) {
    return <HeroVisualFallback hero={pick} />;
  }

  return (
    <Suspense fallback={<HeroVisualFallback hero={pick} />}>
      <DynamicHeroGlobe hero={pick} />
    </Suspense>
  );
}
