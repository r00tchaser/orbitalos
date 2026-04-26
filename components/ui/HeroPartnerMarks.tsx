/**
 * Монохромные плейсхолдеры логотипов (декоративно).
 */
export function HeroPartnerMarks() {
  return (
    <div
      className="flex flex-wrap items-center justify-start gap-7 sm:gap-8"
      aria-hidden
    >
      <svg className="h-6 w-20 text-slate-400" viewBox="0 0 80 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="6" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.2" />
        <path d="M18 8h44M18 12h32M18 16h36" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <svg className="h-6 w-20 text-slate-400" viewBox="0 0 80 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.2" />
        <path d="M24 6h44a3 3 0 013 3v6a3 3 0 01-3 3H24V6z" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <svg className="h-6 w-20 text-slate-400" viewBox="0 0 80 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 18L14 6l8 12M22 6l8 12 8-12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
      <svg className="h-6 w-20 text-slate-400" viewBox="0 0 80 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="1.2" />
        <path d="M28 6h8v4h-4v4h-4V6zM40 6h8v4h-4v4h-4V6z" fill="currentColor" />
      </svg>
    </div>
  );
}
