"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { FeatureIcon } from "@/components/ui/FeatureIcon";
import type { Feature } from "@/types/content";

type FeatureCardProps = {
  feature: Feature;
  index: number;
};

export function FeatureCard({ feature, index }: FeatureCardProps) {
  const titleId = `feature-${index}-title`;
  const reduced = useReducedMotion();
  const rafId = useRef<number | null>(null);
  const elRef = useRef<HTMLElement>(null);
  const [tiltOn, setTiltOn] = useState(false);

  useEffect(() => {
    const m1 = window.matchMedia("(pointer: fine)");
    const m2 = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setTiltOn(m1.matches && !m2.matches);
    };
    sync();
    m1.addEventListener("change", sync);
    m2.addEventListener("change", sync);
    return () => {
      m1.removeEventListener("change", sync);
      m2.removeEventListener("change", sync);
    };
  }, []);

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!tiltOn || !elRef.current) {
        return;
      }
      if (rafId.current != null) {
        cancelAnimationFrame(rafId.current);
      }
      const node = elRef.current;
      rafId.current = requestAnimationFrame(() => {
        const r = node.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        node.style.setProperty("--rx", `${-y * 9}deg`);
        node.style.setProperty("--ry", `${x * 10}deg`);
        rafId.current = null;
      });
    },
    [tiltOn]
  );

  const onLeave = useCallback(() => {
    if (rafId.current != null) {
      cancelAnimationFrame(rafId.current);
      rafId.current = null;
    }
    if (elRef.current) {
      elRef.current.style.setProperty("--rx", "0deg");
      elRef.current.style.setProperty("--ry", "0deg");
    }
  }, []);

  useEffect(
    () => () => {
      if (rafId.current != null) {
        cancelAnimationFrame(rafId.current);
      }
    },
    []
  );

  const neon = index % 2 === 0;
  const iconTone = neon ? "text-neon-cyan" : "text-neon-violet";
  const iconGlow = neon
    ? "drop-shadow-[0_0_8px_rgba(34,211,238,0.5)]"
    : "drop-shadow-[0_0_8px_rgba(167,139,250,0.5)]";

  const motionInit = reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 };
  const motionView = { opacity: 1, y: 0 };
  const transition = reduced
    ? { duration: 0 }
    : { duration: 0.55, delay: index * 0.08, ease: "easeOut" as const };

  return (
    <motion.article
      ref={elRef}
      aria-labelledby={titleId}
      className="relative flex h-full min-h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] outline-none backdrop-blur-sm transition-[border-color,box-shadow] duration-300 will-change-transform [transform:perspective(800px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] hover:border-white/20 hover:shadow-neon-cyan/40 focus-within:border-white/20 focus-within:shadow-neon-cyan/40 focus-visible:ring-2 focus-visible:ring-neon-cyan/45 focus-visible:ring-offset-2 focus-visible:ring-offset-space-950"
      initial={motionInit}
      tabIndex={0}
      transition={transition}
      viewport={{ once: true, amount: 0.25 }}
      whileInView={motionView}
      onMouseLeave={onLeave}
      onMouseMove={onMove}
    >
      <div className="mb-4 flex items-start gap-3">
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 ${iconTone}`}
        >
          <FeatureIcon className={`h-6 w-6 ${iconGlow}`} name={feature.icon} />
        </div>
        {feature.metric ? (
          <div className="ml-auto min-w-0 max-w-[55%] rounded-full border border-neon-cyan/35 bg-space-900/30 px-3 py-1.5 text-right font-mono">
            <div className="flex items-center justify-end gap-1.5">
              <span
                aria-hidden
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-neon-cyan shadow-neon-cyan/40 animate-hero-pulsar"
              />
              <span className="text-sm font-medium tabular-nums text-neon-cyan">{feature.metric.value}</span>
            </div>
            <p className="text-[0.65rem] leading-tight text-muted">{feature.metric.label}</p>
          </div>
        ) : null}
      </div>

      <h3 className="text-lg font-semibold text-slate-50" id={titleId}>
        {feature.title}
      </h3>

      <div className="mt-4 h-px w-full bg-gradient-to-r from-white/10 via-white/5 to-transparent" aria-hidden />

      <p className="mt-4 text-sm leading-relaxed text-slate-400 [max-width:42ch]">{feature.description}</p>
    </motion.article>
  );
}
