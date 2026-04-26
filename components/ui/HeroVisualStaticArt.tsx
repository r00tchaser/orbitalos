/**
 * Статичный 2D-арт для HeroVisualFallback (без 3D).
 */
export function HeroVisualStaticArt() {
  return (
    <svg className="h-full w-full" viewBox="0 0 400 400" role="presentation">
      <defs>
        <radialGradient id="orbitalCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgb(8, 14, 32)" stopOpacity="1" />
          <stop offset="55%" stopColor="rgb(15, 32, 64)" stopOpacity="0.95" />
          <stop offset="100%" stopColor="rgb(5, 8, 20)" stopOpacity="0.9" />
        </radialGradient>
        <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <rect x="0" y="0" width="400" height="400" fill="url(#orbitalCore)" />
      <g opacity="0.45" stroke="rgba(34,211,238,0.3)" strokeWidth="0.4" fill="none">
        <line x1="0" y1="120" x2="400" y2="120" strokeDasharray="4 6" />
        <line x1="0" y1="200" x2="400" y2="200" strokeDasharray="4 6" />
        <line x1="0" y1="280" x2="400" y2="280" strokeDasharray="4 6" />
        <line x1="120" y1="0" x2="120" y2="400" strokeDasharray="4 6" />
        <line x1="200" y1="0" x2="200" y2="400" strokeDasharray="4 6" />
        <line x1="280" y1="0" x2="280" y2="400" strokeDasharray="4 6" />
      </g>
      <g transform="translate(200, 200)">
        <g className="hero-orb-anim origin-center animate-hero-orbit [transform-box:fill-box]">
          <ellipse
            rx="120"
            ry="64"
            stroke="rgba(34, 211, 238, 0.4)"
            strokeWidth="0.6"
            fill="none"
            transform="rotate(-12)"
          />
          <circle
            r="3"
            fill="rgb(34, 211, 238)"
            className="hero-pulsar-bead animate-hero-pulsar"
            cx="120"
            cy="0"
          />
        </g>
        <g filter="url(#softGlow)">
          <ellipse
            rx="95"
            ry="52"
            stroke="rgba(167, 139, 250, 0.45)"
            strokeWidth="0.5"
            fill="none"
            transform="rotate(18)"
          />
          <circle r="2.2" fill="rgb(167, 139, 250)" cy="-95" opacity="0.95" />
          <circle
            r="1.8"
            fill="rgb(220, 230, 255)"
            cx="68"
            cy="38"
            className="hero-pulsar-bead animate-hero-pulsar"
            style={{ animationDelay: "0.5s" }}
            opacity="0.85"
          />
        </g>
        <circle cx="0" cy="0" r="32" fill="rgb(6, 12, 28)" opacity="0.95" />
        <circle
          cx="0"
          cy="0"
          r="32"
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="0.4"
          opacity="0.5"
        />
      </g>
    </svg>
  );
}
