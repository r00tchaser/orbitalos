"use client";

import { useReducedMotion } from "framer-motion";
import { SPLINE_HERO_MOTION_IFRAME_URL } from "@/lib/heroSplineScene";

/**
 * Полноэкранный фон hero: embed Spline (my.spline) под градиентами секции.
 */
export function HeroSplineBackdrop() {
  const reduced = useReducedMotion() ?? false;
  if (reduced) {
    return null;
  }
  return (
    <iframe
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0 h-full min-h-full w-full min-w-full -translate-y-[5%] scale-[1.12] border-0 [transform-origin:center_top]"
      height="100%"
      loading="lazy"
      src={SPLINE_HERO_MOTION_IFRAME_URL}
      title="Decorative background"
      width="100%"
    />
  );
}
