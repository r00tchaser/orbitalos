import { defaultLocale, getDictionary } from "@/lib/i18n";
import { HeroMotion } from "@/components/sections/HeroMotion";
import HeroVisual from "@/components/sections/HeroVisual";

export default function Hero() {
  const { hero } = getDictionary(defaultLocale);

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[calc(100svh-5rem)] border-b border-white/10"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05060a] via-space-900 to-[#0a0f1e]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[repeating-radial-gradient(circle_1.5px_at_center,rgba(255,255,255,0.11)_0.2px,transparent_0.6px),repeating-radial-gradient(circle_1.5px_at_center,rgba(34,211,238,0.04)_0.1px,transparent_0.6px)] bg-[size:32px_32px,48px_48px] opacity-35 mix-blend-screen"
        aria-hidden
      />
      <div className="absolute inset-0 bg-grid-radial opacity-40" aria-hidden />
      <div className="container relative z-[1] py-6 pb-12 pt-5 sm:pb-16 sm:pt-6 lg:pt-7">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="order-1 min-w-0 lg:order-none lg:col-span-6">
            <HeroMotion hero={hero} />
          </div>
          <div className="order-2 flex w-full min-w-0 max-lg:min-h-[60vh] max-lg:max-h-[60vh] max-lg:items-stretch max-lg:justify-center lg:order-none lg:col-span-6 lg:justify-end">
            <div className="w-full max-w-md lg:max-w-none">
              <HeroVisual hero={hero} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
