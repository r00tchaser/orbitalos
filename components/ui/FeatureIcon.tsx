import type { FeatureIcon as FeatureIconName } from "@/types/content";

type FeatureIconProps = {
  name: FeatureIconName;
  className?: string;
};

const common = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true
};

export function FeatureIcon({ name, className }: FeatureIconProps) {
  switch (name) {
    case "Signal":
      return (
        <svg {...common} className={className}>
          <path d="M4 18c0-3.3 2.2-6 5-6s5 2.7 5 6" />
          <path d="M6.5 15.5C7.7 12.6 9.5 10.5 12 10.5s4.3 2.1 5.5 5" />
          <path d="M9 12.2c.5-1.2 1.5-2.2 3-2.2s2.5 1 3 2.2" />
          <line x1="12" y1="18" x2="12" y2="20" />
        </svg>
      );
    case "Orbit":
      return (
        <svg {...common} className={className}>
          <ellipse cx="12" cy="12" rx="7" ry="4" transform="rotate(-20 12 12)" />
          <circle cx="17" cy="9.5" r="1.25" fill="none" />
        </svg>
      );
    case "ShieldLock":
      return (
        <svg {...common} className={className}>
          <path d="M12 3.5L5 6.5V11.5C5 15.2 7.5 18.3 12 20.5C16.5 18.3 19 15.2 19 11.5V6.5L12 3.5Z" />
          <rect x="9" y="11" width="6" height="5" rx="0.5" />
          <path d="M10.5 11V9.5C10.5 8.4 11.1 7.3 12 7C12.9 7.3 13.5 8.4 13.5 9.5V11" />
        </svg>
      );
    case "Network":
      return (
        <svg {...common} className={className}>
          <circle cx="6" cy="8" r="2" />
          <circle cx="18" cy="6" r="2" />
          <circle cx="16" cy="16" r="2" />
          <line x1="7.4" y1="9.2" x2="15" y2="6.5" />
          <line x1="7.2" y1="9" x2="15.2" y2="15" />
        </svg>
      );
    case "Satellite":
      return (
        <svg {...common} className={className}>
          <rect x="9" y="10" width="6" height="4" rx="0.5" />
          <path d="M6 12H9M15 12H18" />
          <path d="M7 10L9 8M7 14L9 16M15 8L17 10M15 16L17 14" />
          <path d="M12 7V9M12 10V6" />
        </svg>
      );
    case "Radar":
      return (
        <svg {...common} className={className}>
          <line x1="4" y1="20" x2="4" y2="4" />
          <line x1="4" y1="20" x2="20" y2="20" />
          <path d="M4 20 A 16 16 0 0 1 20 4" />
          <path d="M4 20 A 11 11 0 0 1 15 8" />
          <line x1="4" y1="20" x2="16" y2="6" />
        </svg>
      );
    default: {
      const _exhaustive: never = name;
      return _exhaustive;
    }
  }
}
