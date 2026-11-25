import React, { useId } from "react";

/**
 * Bespoke vector mark for Code-to-Motion:
 * Sculpted left angle code bracket (<), dynamic slanted slash beam (/),
 * and right closing bracket fused into a forward motion play chevron with speed trails.
 */
export const CodeToMotionLogo: React.FC<{
  size?: number;
  withFrame?: boolean;
  progress?: number;
}> = ({ size = 96, withFrame = true, progress = 1 }) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const bracketShift = (1 - progress) * -8;
  const playShift = (1 - progress) * 10;

  const mark = (
    <svg
      width={withFrame ? size * 0.68 : size}
      height={withFrame ? size * 0.68 : size}
      viewBox="0 0 64 64"
      fill="none"
      aria-label="Code-to-Motion Emblem"
    >
      <defs>
        <linearGradient id={`${uid}-code`} x1="10" y1="16" x2="34" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <linearGradient id={`${uid}-motion`} x1="28" y1="14" x2="56" y2="50" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="52%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>

      {/* Subtle forward velocity speed trails */}
      <rect
        x="4"
        y="25"
        width={Math.max(2, 9 * progress)}
        height="3"
        rx="1.5"
        fill="#38bdf8"
        opacity={0.72 * progress}
      />
      <rect
        x="2"
        y="36"
        width={Math.max(2, 11 * progress)}
        height="3"
        rx="1.5"
        fill="#10b981"
        opacity={0.72 * progress}
      />

      {/* Left Code Angle Bracket (<) */}
      <path
        d="M25.5 16.5L11.5 32L25.5 47.5"
        stroke={`url(#${uid}-code)`}
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        transform={`translate(${bracketShift.toFixed(2)}, 0)`}
      />

      {/* Forward Slanted Code Slash Morphing Into Kinetic Beam (/) */}
      <path
        d="M34.5 14L27.5 50"
        stroke="#e2e8f0"
        strokeWidth="4.6"
        strokeLinecap="round"
        opacity={0.95}
      />

      {/* Closing Code Bracket Fused Into Kinetic Play Apex (> + ▶) */}
      <g transform={`translate(${playShift.toFixed(2)}, 0)`}>
        <path
          d="M40.5 17.5L56 32L40.5 46.5V35.2L44.2 32L40.5 28.8V17.5Z"
          fill={`url(#${uid}-motion)`}
        />
        <path
          d="M39.5 17.5L55 32L39.5 46.5"
          stroke={`url(#${uid}-motion)`}
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );

  if (!withFrame) {
    return mark;
  }

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.26),
        background:
          "linear-gradient(145deg, rgba(17, 26, 46, 0.96) 0%, rgba(9, 14, 26, 0.98) 100%)",
        border: "1.5px solid rgba(96, 165, 250, 0.42)",
        boxShadow:
          "0 28px 72px rgba(0, 0, 0, 0.85), 0 0 48px rgba(37, 99, 235, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.18)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {mark}
    </div>
  );
};
