"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types/content";

const LEVEL_STYLES: Record<
  Testimonial["logLevel"],
  { badge: string; border: string }
> = {
  OK: {
    badge: "border-neon-cyan/45 bg-neon-cyan/15 text-neon-cyan",
    border: "border-l-neon-cyan/50"
  },
  INFO: {
    badge: "border-sky-400/40 bg-sky-500/10 text-sky-300",
    border: "border-l-sky-400/45"
  },
  WARN: {
    badge: "border-amber-400/50 bg-amber-500/10 text-amber-200",
    border: "border-l-amber-400/45"
  }
};

type TestimonialLogEntryProps = {
  item: Testimonial;
  index: number;
};

export function TestimonialLogEntry({ item, index }: TestimonialLogEntryProps) {
  const labelId = `testimonial-${index}-label`;
  const reduced = useReducedMotion() ?? false;
  const level = LEVEL_STYLES[item.logLevel] ?? LEVEL_STYLES.INFO;

  const initial = reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 };
  const inView = { opacity: 1, y: 0 };
  const transition = reduced
    ? { duration: 0 }
    : { duration: 0.5, delay: 0.1 * index, ease: "easeOut" as const };

  return (
    <motion.article
      aria-labelledby={labelId}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-space-900/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm"
      initial={initial}
      transition={transition}
      viewport={{ once: true, amount: 0.2 }}
      whileInView={inView}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(148,163,184,0.04)_2px,rgba(148,163,184,0.04)_3px)] opacity-30"
        aria-hidden
      />
      <div className="relative p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <time className="font-mono text-[11px] text-slate-500" dateTime={item.logTimestamp}>
            {item.logTimestamp}
          </time>
          <span
            className={cn(
              "inline-flex min-w-[3rem] items-center justify-center rounded border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider",
              level.badge
            )}
          >
            {item.logLevel}
          </span>
        </div>
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-white/10 bg-space-800">
            <Image
              alt={item.name}
              className="object-cover"
              height={48}
              sizes="48px"
              src={item.avatar}
              width={48}
            />
          </div>
          <div className="min-w-0 flex-1 font-mono text-sm">
            <p className="text-[11px] text-neon-cyan/80">
              <span aria-hidden>{" > "}LOG /{" "}</span>
              <span className="text-slate-300">{item.company}</span>
            </p>
            <p className="mt-1 text-slate-200" id={labelId}>
              {item.name}
              <span className="text-slate-500"> · {item.role}</span>
            </p>
            <blockquote
              className={cn(
                "mt-3 border-l-2 pl-3 text-pretty text-slate-300/95 leading-relaxed [text-wrap:balance]",
                level.border
              )}
            >
              <span className="text-slate-500">&quot;</span>
              {item.quote}
              <span className="text-slate-500">&quot;</span>
            </blockquote>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
