import { defaultLocale, getDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const linkClass = cn(
  "text-sm text-slate-400 transition-colors",
  "hover:text-neon-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan/60 focus-visible:ring-offset-2 focus-visible:ring-offset-space-950"
);

export default function Footer() {
  const f = getDictionary(defaultLocale).footer;
  const contactLabelId = "footer-contacts-label";
  const socialLabelId = "footer-socials-label";

  return (
    <footer
      className="border-t border-white/10 bg-gradient-to-b from-space-900/20 to-space-950"
      role="contentinfo"
    >
      <div className="container py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
          <div className="lg:col-span-5">
            <p className="max-w-lg text-pretty text-sm leading-relaxed text-slate-300 sm:text-base">
              {f.tagline}
            </p>
          </div>
          <div className="lg:col-span-3">
            <p
              className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-neon-cyan/90"
              id={contactLabelId}
            >
              {f.contactsLabel}
            </p>
            <ul
              aria-labelledby={contactLabelId}
              className="mt-3 list-none space-y-2.5 p-0"
              role="list"
            >
              {f.contacts.map((c) => (
                <li key={c.href}>
                  <a className={linkClass} href={c.href}>
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4">
            <p
              className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-neon-cyan/90"
              id={socialLabelId}
            >
              {f.socialsLabel}
            </p>
            <nav aria-labelledby={socialLabelId} className="mt-3">
              <ul className="flex list-none flex-wrap gap-x-6 gap-y-2 p-0" role="list">
                {f.socials.map((s) => (
                  <li key={s.label}>
                    <a className={linkClass} href={s.href}>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-8 text-xs text-slate-500 md:text-right">
          {f.copyright}
        </p>
      </div>
    </footer>
  );
}
