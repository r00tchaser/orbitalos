import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { defaultLocale, getDictionary } from "@/lib/i18n";

export default function FAQ() {
  const block = getDictionary(defaultLocale).faq;

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-20 border-t border-white/10 py-24 lg:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-space-950/20 to-transparent"
        aria-hidden
      />
      <div className="container relative z-[1]">
        <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-neon-cyan">
          {block.eyebrow}
        </p>
        <h2
          className="text-[clamp(1.5rem,1rem+1.8vw,2.5rem)] font-semibold leading-tight tracking-tight text-slate-50"
          id="faq-heading"
        >
          {block.title}
        </h2>
        <p className="mt-4 max-w-[60ch] text-pretty text-base leading-relaxed text-muted">{block.subtitle}</p>

        <div className="mt-10 max-w-3xl lg:mt-14">
          <FaqAccordion items={block.items} />
        </div>
      </div>
    </section>
  );
}
