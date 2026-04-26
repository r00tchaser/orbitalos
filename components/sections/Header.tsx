import { defaultLocale, getDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const navClass = cn(
  "text-sm text-slate-300 transition-colors",
  "hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan/60 focus-visible:ring-offset-2 focus-visible:ring-offset-space-950"
);

export default function Header() {
  const { nav, shell } = getDictionary(defaultLocale);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-space-950/75 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-4">
        <a href="#hero" className="font-semibold tracking-tight text-slate-100">
          Orbital OS
        </a>
        <nav aria-label={shell.mainNavAriaLabel} className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <a className={navClass} href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center md:hidden" role="presentation">
          <div
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200 opacity-80"
            aria-hidden
          >
            <span className="flex flex-col gap-1.5">
              <span className="h-0.5 w-5 rounded-full bg-current" />
              <span className="h-0.5 w-5 rounded-full bg-current" />
              <span className="h-0.5 w-5 rounded-full bg-current" />
            </span>
          </div>
          <span className="sr-only">{shell.mobileMenuPlaceholder}</span>
        </div>
      </div>
    </header>
  );
}
