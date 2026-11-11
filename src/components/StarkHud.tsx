import React from 'react';

/**
 * Reusable Iron Man / Stark Industries SVG graphics:
 * - ArcReactor: Concentric spinning Pd/vibranium core with 10 copper coils & triangular MK LXXXV core
 * - IronManHelmetIcon: Iconic crimson & gold faceplate badge
 * - StarkHudBackdrop: Ambient holographic HUD overlay with corner reticles & telemetry rings
 */

export const ArcReactor: React.FC<{ size?: number; className?: string }> = ({
  size = 180,
  className = '',
}) => (
  <div
    style={{ width: size, height: size }}
    className={`relative inline-flex select-none items-center justify-center ${className}`}
  >
    {/* Ambient cyan plasma bloom */}
    <div className="pointer-events-none absolute inset-2 rounded-full bg-cyan-400/25 blur-2xl animate-pulse" />

    <svg
      viewBox="0 0 240 240"
      className="h-full w-full overflow-visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="arcCoreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="38%" stopColor="#a5f3fc" />
          <stop offset="72%" stopColor="#00f0ff" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="starkArmorRing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e11d2f" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>
      </defs>

      {/* Outer Crimson + Gold Armor Bezel */}
      <circle
        cx="120"
        cy="120"
        r="112"
        stroke="url(#starkArmorRing)"
        strokeWidth="3"
        strokeOpacity="0.8"
      />

      {/* Counter-rotating HUD degree ticks */}
      <g className="origin-center animate-spin-slow">
        <circle
          cx="120"
          cy="120"
          r="102"
          stroke="#00f0ff"
          strokeWidth="1.5"
          strokeDasharray="6 10 22 8"
          strokeOpacity="0.65"
        />
        {Array.from({ length: 10 }, (_, i) => {
          const angle = i * 36;
          return (
            <g key={i} transform={`rotate(${angle} 120 120)`}>
              {/* Copper-Gold Coil Segment */}
              <rect
                x="114"
                y="22"
                width="12"
                height="16"
                rx="2"
                fill="#fbbf24"
                fillOpacity="0.88"
                stroke="#e11d2f"
                strokeWidth="1"
              />
              <line
                x1="120"
                y1="38"
                x2="120"
                y2="58"
                stroke="#00f0ff"
                strokeWidth="2"
                strokeOpacity="0.85"
              />
            </g>
          );
        })}
      </g>

      {/* Reverse-spinning inner telemetry ring */}
      <g className="origin-center animate-spin-reverse">
        <circle
          cx="120"
          cy="120"
          r="76"
          stroke="#00f0ff"
          strokeWidth="3"
          strokeDasharray="18 10"
          strokeOpacity="0.9"
        />
        <circle
          cx="120"
          cy="120"
          r="64"
          stroke="#fbbf24"
          strokeWidth="1.5"
          strokeDasharray="4 8"
          strokeOpacity="0.75"
        />
      </g>

      {/* Glowing Plasma Ring */}
      <circle
        cx="120"
        cy="120"
        r="52"
        fill="url(#arcCoreGlow)"
        stroke="#a5f3fc"
        strokeWidth="2.5"
      />

      {/* Mark LXXXV Triangular/Hexagonal Vibranium Core */}
      <polygon
        points="120,76 160,142 80,142"
        fill="rgba(0, 240, 255, 0.22)"
        stroke="#ffffff"
        strokeWidth="2.5"
      />
      <polygon
        points="120,90 146,135 94,135"
        fill="#e0f2fe"
        stroke="#00f0ff"
        strokeWidth="1.5"
      />
      <circle cx="120" cy="120" r="12" fill="#ffffff" />
    </svg>
  </div>
);

export const IronManHelmetIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 28,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Outer Crimson Helmet Crown */}
    <path
      d="M32 4L12 12L7 28L11 48L22 59H42L53 48L57 28L52 12L32 4Z"
      fill="#b91c1c"
      stroke="#fbbf24"
      strokeWidth="2"
    />
    {/* Gold Titanium Faceplate */}
    <path
      d="M20 12L25 24H39L44 12L50 25L47 45L39 54H25L17 45L14 25L20 12Z"
      fill="#fbbf24"
      stroke="#78350f"
      strokeWidth="1.4"
    />
    {/* Crimson Forehead V-Crest */}
    <path d="M25 8H39L36 22H28L25 8Z" fill="#e11d2f" />
    {/* Glowing Arc-Cyan Eyes */}
    <polygon
      points="17,29 28,31 27,35 16,33"
      fill="#00f0ff"
      stroke="#ffffff"
      strokeWidth="0.8"
    />
    <polygon
      points="47,29 36,31 37,35 48,33"
      fill="#00f0ff"
      stroke="#ffffff"
      strokeWidth="0.8"
    />
    {/* Iconic Jaw Slit */}
    <path
      d="M22 45L26 42H38L42 45L39 49H25L22 45Z"
      fill="#090c15"
      stroke="#b91c1c"
      strokeWidth="1.2"
    />
  </svg>
);

export const StarkHudBackdrop: React.FC = () => (
  <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none">
    {/* Ambient Crimson / Gold / Arc-Cyan Holographic Fields */}
    <div className="absolute -top-36 left-1/4 h-[42rem] w-[42rem] rounded-full bg-red-600/[0.14] blur-[150px]" />
    <div className="absolute top-1/3 -right-32 h-[36rem] w-[36rem] rounded-full bg-cyan-400/[0.11] blur-[150px]" />
    <div className="absolute bottom-0 left-0 h-[34rem] w-[34rem] rounded-full bg-amber-500/[0.09] blur-[150px]" />

    {/* Top-Left & Top-Right J.A.R.V.I.S. Helmet Visor Corner Brackets */}
    <svg
      className="hidden sm:block fixed top-4 left-4 h-20 w-44 text-cyan-400/35"
      viewBox="0 0 180 80"
      fill="none"
    >
      <path d="M2 60 V14 L18 2 H140" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 46 V20 L20 10 H85" stroke="#fbbf24" strokeOpacity="0.45" strokeWidth="1" />
      <text x="18" y="26" fill="currentColor" fontSize="9" fontFamily="JetBrains Mono, monospace">
        STARK.OS // MK-LXXXV
      </text>
      <text x="18" y="39" fill="#fbbf24" fillOpacity="0.7" fontSize="8" fontFamily="JetBrains Mono, monospace">
        PWR: 3.0 GJ/s [NOMINAL]
      </text>
    </svg>

    <svg
      className="hidden sm:block fixed top-4 right-4 h-20 w-44 text-cyan-400/35"
      viewBox="0 0 180 80"
      fill="none"
    >
      <path d="M178 60 V14 L162 2 H40" stroke="currentColor" strokeWidth="1.5" />
      <path d="M172 46 V20 L160 10 H95" stroke="#e11d2f" strokeOpacity="0.55" strokeWidth="1" />
      <text x="68" y="26" fill="currentColor" fontSize="9" fontFamily="JetBrains Mono, monospace">
        J.A.R.V.I.S. // ONLINE
      </text>
      <text x="82" y="39" fill="#fbbf24" fillOpacity="0.7" fontSize="8" fontFamily="JetBrains Mono, monospace">
        HUD CALIBRATED
      </text>
    </svg>

    {/* Bottom-Left HUD Telemetry Bracket */}
    <svg
      className="hidden md:block fixed bottom-4 left-4 h-16 w-48 text-cyan-400/30"
      viewBox="0 0 200 64"
      fill="none"
    >
      <path d="M2 10 V50 L16 62 H160" stroke="currentColor" strokeWidth="1.5" />
      <text x="18" y="42" fill="currentColor" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
        LOC: 06°55&apos;37&quot;N 79°51&apos;40&quot;E
      </text>
      <text x="18" y="54" fill="#fbbf24" fillOpacity="0.65" fontSize="8" fontFamily="JetBrains Mono, monospace">
        STARK INDUSTRIES // COLOMBO
      </text>
    </svg>
  </div>
);

