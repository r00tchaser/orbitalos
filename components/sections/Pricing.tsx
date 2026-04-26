import { PricingCard } from "@/components/ui/PricingCard";
import { defaultLocale, getDictionary } from "@/lib/i18n";

export default function Pricing() {
  const block = getDictionary(defaultLocale).pricing;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative scroll-mt-20 border-t border-white/10 py-24 lg:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-space-900/30 via-transparent to-space-950/30"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grid-radial opacity-[0.12] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,white,transparent_70%)]"
        aria-hidden
      />
      <div className="container relative z-[1]">
        <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-neon-cyan">
          {block.eyebrow}
        </p>
        <h2
          className="text-[clamp(1.5rem,1rem+1.8vw,2.5rem)] font-semibold leading-tight tracking-tight text-slate-50"
          id="pricing-heading"
        >
          {block.title}
        </h2>
        <p className="mt-4 max-w-[60ch] text-pretty text-base leading-relaxed text-muted">{block.subtitle}</p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:mt-16 md:grid-cols-3 md:items-stretch md:gap-6 lg:gap-8">
          {block.tiers.map((tier, index) => (
            <PricingCard
              key={tier.name}
              index={index}
              recommendedLabel={block.recommendedLabel}
              tier={tier}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
