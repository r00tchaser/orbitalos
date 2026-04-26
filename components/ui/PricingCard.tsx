"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { PricingTier } from "@/types/content";

type PricingCardProps = {
  tier: PricingTier;
  index: number;
  recommendedLabel: string;
};

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      width={16}
      height={16}
    >
      <path
        d="M5 12l3.2 3.2L19 4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
      />
    </svg>
  );
}

export function PricingCard({ tier, index, recommendedLabel }: PricingCardProps) {
  const titleId = `pricing-${tier.name}-title`;
  const reduced = useReducedMotion() ?? false;
  const isRec = Boolean(tier.isRecommended);

  const initial = reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 };
  const inView = { opacity: 1, y: 0 };
  const transition = reduced
    ? { duration: 0 }
    : { duration: 0.5, delay: 0.09 * index, ease: "easeOut" as const };

  return (
    <motion.article
      aria-labelledby={titleId}
      className={cn(
        "relative flex h-full flex-col overflow-visible rounded-2xl p-5 md:p-6",
        "border bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
        "backdrop-blur-md transition-[box-shadow,transform] duration-300",
        isRec
          ? "z-[2] border-neon-cyan/45 bg-white/[0.07] shadow-neon-cyan/25 ring-1 ring-inset ring-white/5 md:scale-105"
          : "z-[1] border-white/10 hover:border-white/20 hover:bg-white/[0.05]"
      )}
      initial={initial}
      tabIndex={0}
      transition={transition}
      viewport={{ once: true, amount: 0.2 }}
      whileInView={inView}
    >
      {isRec ? (
        <p
          className="absolute -top-3 left-1/2 z-[3] w-max -translate-x-1/2 rounded-full border border-white/20 bg-gradient-to-r from-neon-cyan/90 to-neon-violet/90 px-3 py-0.5 text-center font-mono text-[10px] font-semibold uppercase tracking-wider text-space-950 shadow-neon-cyan/30"
        >
          {recommendedLabel}
        </p>
      ) : null}
      <div className="min-h-0 flex-1">
        <p className="mb-0.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-neon-cyan/90">
          {tier.tagline}
        </p>
        <h3
          className="text-2xl font-semibold tracking-tight text-slate-50"
          id={titleId}
        >
          {tier.name}
        </h3>
        <div className="mt-4 flex items-baseline gap-0.5">
          <span className="text-3xl font-semibold tabular-nums text-slate-50 sm:text-4xl">{tier.price}</span>
          {tier.period ? (
            <span className="text-sm text-muted">{tier.period}</span>
          ) : null}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-muted">{tier.audience}</p>
        <ul className="mt-6 space-y-2.5" role="list">
          {tier.features.map((f) => (
            <li
              className="flex items-start gap-2.5 text-sm leading-snug text-slate-300"
              key={f}
            >
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center text-neon-cyan">
                <CheckIcon className="h-3.5 w-3.5" />
              </span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
      <a
        className={cn(
          "mt-8 flex min-h-12 w-full items-center justify-center rounded-xl text-center text-sm font-semibold",
          "transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
          isRec
            ? "bg-gradient-to-b from-cyan-400/90 to-cyan-500/80 text-space-950 focus-visible:outline-neon-cyan hover:brightness-105 active:brightness-95"
            : "border border-white/15 bg-white/5 text-slate-100 focus-visible:outline-slate-200 hover:border-white/25 hover:bg-white/10"
        )}
        href="#"
      >
        {tier.cta}
      </a>
    </motion.article>
  );
}
