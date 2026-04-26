import type { ReactNode } from "react";
import type { HeroContent } from "@/types/content";

type OverlaysProps = {
  hero: Pick<HeroContent, "hudTelemetry" | "visualCaption">;
  /** Слот под статичный арт (Ит. 0–2) или 3D Canvas (Ит. 3) */
  main: ReactNode;
};

/**
 * Слой фонов, HUD, угловых скоб, подписи — поверх 3D или статики.
 */
export function HeroVisualOverlays({ hero, main }: OverlaysProps) {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,rgba(15,23,42,0.2),transparent_65%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_23px,rgba(148,163,184,0.1)_24px),repeating-linear-gradient(90deg,transparent,transparent_23px,rgba(148,163,184,0.1)_24px)] opacity-25"
        style={{ backgroundSize: "24px 24px" }}
        aria-hidden
      />
      <div className="pointer-events-none absolute left-3 top-3 z-[2] font-mono text-[10px] leading-tight tracking-wide text-neon-cyan/90">
        {hero.hudTelemetry}
      </div>
      <div
        className="absolute inset-4 z-[1] min-h-[12rem] min-w-0 md:min-h-0"
        aria-hidden
      >
        {main}
      </div>
      {hero.visualCaption ? (
        <p className="pointer-events-none absolute bottom-2 left-0 right-0 z-[2] px-3 text-center text-xs text-slate-500 md:bottom-3">
          {hero.visualCaption}
        </p>
      ) : null}
      <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden>
        <svg className="h-full w-full" viewBox="0 0 400 400" role="presentation">
          <g stroke="rgba(34, 211, 238, 0.55)" strokeWidth="0.5" fill="none">
            <path d="M 28 28 L 28 52 M 28 28 L 52 28" />
            <path d="M 372 28 L 372 52 M 372 28 L 348 28" />
            <path d="M 28 372 L 28 348 M 28 372 L 52 372" />
            <path d="M 372 372 L 372 348 M 372 372 L 348 372" />
          </g>
        </svg>
      </div>
    </>
  );
}
