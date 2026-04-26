"use client";

import dynamic from "next/dynamic";

const HeroTitleSatellite = dynamic(
  () => import("@/components/sections/HeroTitleSatellite"),
  { ssr: false, loading: () => null }
);

/**
 * Слой z-0: под сеткой z-10. Размер canvas задаётся в HeroTitleSatellite (view style).
 */
export function HeroSatelliteInCorner() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 flex min-h-0 min-w-0 items-center justify-end"
      aria-hidden
    >
      <div className="shrink-0 pl-1 sm:pl-2">
        <HeroTitleSatellite />
      </div>
    </div>
  );
}
