import { TestimonialLogEntry } from "@/components/ui/TestimonialLogEntry";
import { defaultLocale, getDictionary } from "@/lib/i18n";

export default function Testimonials() {
  const block = getDictionary(defaultLocale).testimonials;

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative scroll-mt-20 border-t border-white/10 py-24 lg:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-space-950/20 to-space-950/50"
        aria-hidden
      />
      <div className="container relative z-[1]">
        <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-neon-cyan">
          {block.eyebrow}
        </p>
        <h2
          className="text-[clamp(1.5rem,1rem+1.8vw,2.5rem)] font-semibold leading-tight tracking-tight text-slate-50"
          id="testimonials-heading"
        >
          {block.title}
        </h2>
        <p className="mt-4 max-w-[60ch] text-pretty text-base leading-relaxed text-muted">{block.subtitle}</p>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-2 lg:gap-8">
          {block.items.map((item, index) => (
            <TestimonialLogEntry index={index} item={item} key={`${item.name}-${item.logTimestamp}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
