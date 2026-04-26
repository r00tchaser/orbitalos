"use client";

import { useReducedMotion } from "framer-motion";
import { motion } from "framer-motion";
import { HeroPartnerMarks } from "@/components/ui/HeroPartnerMarks";
import { cn } from "@/lib/utils";
import type { HeroContent } from "@/types/content";
import { useMemo } from "react";

type HeroMotionProps = {
  hero: HeroContent;
};

const SECONDARY_ARROW = String.fromCodePoint(0x2192);

function renderTitle(hero: HeroContent) {
  const { title, titleHighlight } = hero;
  const i = title.indexOf(titleHighlight);
  if (i < 0) {
    return <>{title}</>;
  }
  const before = title.slice(0, i);
  const after = title.slice(i + titleHighlight.length);
  return (
    <>
      {before}
      <span className="bg-gradient-to-r from-neon-cyan to-neon-violet bg-clip-text text-transparent">
        {titleHighlight}
      </span>
      {after}
    </>
  );
}

function heroTransition(index: number, reduced: boolean) {
  if (reduced) {
    return { duration: 0, delay: 0 };
  }
  return { duration: 0.6, delay: 0.08 * index, ease: "easeOut" } as const;
}

export function HeroMotion({ hero }: HeroMotionProps) {
  const reduced = useReducedMotion() ?? false;

  const itemBase = useMemo(
    () => ({
      initial: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 } as const,
      viewport: { once: true, amount: 0.3, margin: "0px 0px -8% 0px" } as const
    }),
    [reduced]
  );

  return (
    <div className="flex flex-col">
      <motion.div
        {...itemBase}
        transition={heroTransition(0, reduced)}
        className="mb-6 w-fit"
      >
        <span
          className={cn(
            "inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5",
            "font-mono text-[11px] font-medium uppercase tracking-[0.15em] text-slate-200"
          )}
        >
          <span
            className="hero-pulsar-bead inline-block h-2 w-2 rounded-full bg-neon-cyan shadow-neon-cyan/40 animate-hero-pulsar"
            aria-hidden
          />
          <span className="text-left">{hero.badge}</span>
        </span>
      </motion.div>
      <motion.h1
        className="relative z-10 max-w-[20ch] text-balance font-semibold leading-[1.08] tracking-tight text-slate-50 [font-size:clamp(2.25rem,5vw,4.5rem)]"
        id="hero-heading"
        {...itemBase}
        transition={heroTransition(1, reduced)}
      >
        {renderTitle(hero)}
      </motion.h1>
      <motion.p
        className="mt-5 max-w-[56ch] text-pretty text-base leading-relaxed text-muted sm:text-lg"
        {...itemBase}
        transition={heroTransition(2, reduced)}
      >
        {hero.subtitle}
      </motion.p>
      <motion.div
        className="mt-8 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:items-stretch"
        {...itemBase}
        transition={heroTransition(3, reduced)}
      >
        <a
          href="#"
          className={cn(
            "inline-flex w-full min-h-[3rem] items-center justify-center rounded-xl px-6 text-sm font-semibold sm:w-auto",
            "bg-gradient-to-b from-cyan-400/90 to-cyan-500/80 text-space-950",
            "transition duration-200 hover:-translate-y-0.5 hover:brightness-105 active:brightness-95",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-cyan"
          )}
        >
          {hero.primaryCta}
        </a>
        <a
          href="#"
          className={cn(
            "inline-flex w-full min-h-[3rem] items-center justify-center gap-2 rounded-xl border border-white/20",
            "bg-white/5 px-6 text-sm font-medium text-slate-100 backdrop-blur-sm sm:w-auto",
            "transition duration-200 hover:border-white/30 hover:bg-white/10",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-200"
          )}
        >
          <span>{hero.secondaryCta}</span>
          <span className="text-lg text-neon-cyan" aria-hidden>
            {SECONDARY_ARROW}
          </span>
        </a>
      </motion.div>
      <motion.div className="mt-10" {...itemBase} transition={heroTransition(4, reduced)}>
        <HeroPartnerMarks />
        <p className="mt-4 text-xs text-slate-500 sm:text-sm">{hero.trustCaption}</p>
      </motion.div>
    </div>
  );
}
