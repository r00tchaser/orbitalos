"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types/content";

type FaqAccordionProps = {
  items: FaqItem[];
};

function Chevron({ className, open }: { className?: string; open: boolean }) {
  return (
    <svg
      aria-hidden
      className={cn("h-5 w-5 shrink-0 text-neon-cyan/80 transition-transform duration-200 ease-out motion-reduce:transition-none", open && "rotate-180", className)}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.75}
      />
    </svg>
  );
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const baseId = useId();

  const toggle = (id: string) => {
    setOpenId((c) => (c === id ? null : id));
  };

  return (
    <div
      className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm"
      role="presentation"
    >
      {items.map((item) => {
        const open = openId === item.id;
        const controlId = `${baseId}-control-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div className="bg-transparent" key={item.id}>
            <h3 className="m-0 text-left text-base font-medium">
              <button
                aria-controls={panelId}
                aria-expanded={open}
                className="flex w-full items-start justify-between gap-3 px-4 py-4 text-left transition-colors sm:px-5 sm:py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-cyan/60"
                id={controlId}
                onClick={() => {
                  toggle(item.id);
                }}
                type="button"
              >
                <span className="min-w-0 flex-1 text-pretty pr-1 leading-snug text-slate-100 sm:text-lg">
                  {item.question}
                </span>
                <Chevron open={open} />
              </button>
            </h3>
            <div
              aria-labelledby={controlId}
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none",
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              )}
              id={panelId}
              role="region"
            >
              <div
                className="min-h-0 overflow-hidden"
                inert={open ? undefined : (true as boolean)}
              >
                <p className="px-4 pb-4 pt-0 text-sm leading-relaxed text-muted sm:px-5 sm:pb-5 sm:pt-0 sm:text-base">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
