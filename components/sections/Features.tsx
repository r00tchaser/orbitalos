import { FeatureCard } from "@/components/ui/FeatureCard";
import { defaultLocale, getDictionary } from "@/lib/i18n";

export default function Features() {
  const { features: block } = getDictionary(defaultLocale);

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative scroll-mt-20 py-24 lg:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-space-950/40"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-grid-radial opacity-30 [mask-image:linear-gradient(180deg,white,transparent_85%)]"
        aria-hidden
      />
      <div className="container relative z-[1]">
        <p className="mb-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-neon-cyan">
          {block.eyebrow}
        </p>
        <h2
          className="max-w-[20ch] text-[clamp(1.75rem,1.1rem+2.2vw,3rem)] font-semibold leading-tight tracking-tight text-slate-50 [text-shadow:0_0_50px_rgba(34,211,238,0.12)]"
          id="features-heading"
        >
          {block.title}
        </h2>
        <p className="mt-4 max-w-[56ch] text-pretty text-base leading-relaxed text-muted">{block.subtitle}</p>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {block.items.map((feature, index) => (
            <FeatureCard
              key={`${feature.icon}-${index}`}
              feature={feature}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
