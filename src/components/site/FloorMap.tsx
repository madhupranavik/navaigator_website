/** Animated indoor floor plan with a flowing navigation route. */
export function FloorMap({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 260"
      role="img"
      aria-label="Illustration of an indoor floor plan with an animated navigation route"
      className={className}
    >
      <defs>
        <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--primary)" />
          <stop offset="100%" stopColor="var(--accent)" />
        </linearGradient>
      </defs>
      <g stroke="currentColor" strokeWidth="1.2" opacity="0.35" fill="none">
        <rect x="14" y="14" width="372" height="232" rx="10" />
        <rect x="34" y="36" width="90" height="66" rx="6" />
        <rect x="34" y="120" width="90" height="106" rx="6" />
        <rect x="150" y="36" width="72" height="52" rx="6" />
        <rect x="150" y="160" width="72" height="66" rx="6" />
        <rect x="252" y="36" width="112" height="86" rx="6" />
        <rect x="252" y="142" width="112" height="84" rx="6" />
      </g>
      <path
        d="M70 200 L70 130 L186 130 L186 62 L308 62 L308 110"
        fill="none"
        stroke="url(#routeGrad)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="path-flow"
      />
      <circle cx="70" cy="200" r="7" fill="var(--primary)" opacity="0.9" />
      <circle cx="308" cy="110" r="7" fill="var(--accent)" />
      <circle cx="308" cy="110" r="13" fill="var(--accent)" opacity="0.18">
        <animate attributeName="r" values="10;19;10" dur="2.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.25;0;0.25" dur="2.8s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}