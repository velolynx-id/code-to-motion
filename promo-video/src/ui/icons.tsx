import React from "react";

type IconProps = { size?: number; color?: string; strokeWidth?: number };

const Svg: React.FC<IconProps & { children: React.ReactNode }> = ({
  size = 20,
  color = "currentColor",
  strokeWidth = 1.9,
  children,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

export const IconGrid: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="2" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="2" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="2" />
  </Svg>
);

export const IconStore: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <path d="M4 9.5 5.5 4h13L20 9.5" />
    <path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0" />
    <path d="M5.5 12v8h13v-8" />
    <path d="M10 20v-4.5h4V20" />
  </Svg>
);

export const IconBox: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z" />
    <path d="M4 7.5 12 12l8-4.5" />
    <path d="M12 12v9" />
  </Svg>
);

export const IconFactory: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <path d="M3.5 20.5V10l5 3V10l5 3V10l5 3V4h2v16.5z" />
    <path d="M7 17h2M12 17h2" />
  </Svg>
);

export const IconWallet: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <rect x="3.5" y="6" width="17" height="13" rx="3" />
    <path d="M16 12.5h4.5" />
    <path d="M6 6V5a2 2 0 0 1 2.4-2l8.6 1.6" />
  </Svg>
);

export const IconUsers: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <circle cx="9" cy="8.5" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
    <path d="M16 5.2a3.4 3.4 0 0 1 0 6.6" />
    <path d="M18.5 14.5a6 6 0 0 1 3 5.5" />
  </Svg>
);

export const IconSettings: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7" />
  </Svg>
);

export const IconCheck: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Svg>
);

export const IconCloud: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <path d="M7 18.5h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.5 9.6 4.5 4.5 0 0 0 7 18.5z" />
  </Svg>
);

export const IconChip: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <rect x="6" y="6" width="12" height="12" rx="2" />
    <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
    <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
  </Svg>
);

export const IconAlert: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <path d="M12 3.5 21 19.5H3z" />
    <path d="M12 10v4M12 17h.01" />
  </Svg>
);

export const IconBell: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z" />
    <path d="M10 20.5a2 2 0 0 0 4 0" />
  </Svg>
);

export const IconScan: React.FC<IconProps> = (p) => (
  <Svg {...p}>
    <path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16" />
    <path d="M4 12h16" />
  </Svg>
);

/** Official Velolynx monogram path (src/components/brand/velolynx-logo.tsx). */
export const VelolynxMark: React.FC<{ size?: number; color?: string }> = ({
  size = 28,
  color = "#f8fafc",
}) => (
  <svg width={size} height={(size * 241.29) / 220.89} viewBox="0 0 220.89 241.29" fill={color}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.75 0l81.07 81.06 -12.61 20.3 37.24 75.97 37.24 -75.97 -12.61 -20.3 81.07 -81.06c9.63,42.28 4.61,76.77 -15.07,103.49 7.45,-23.94 9.25,-48.18 5.24,-72.74l-35.43 54.57 11.36 14.77 -71.79 141.19 -71.79 -141.19 11.36 -14.77 -35.43 -54.57c-4.01,24.56 -2.21,48.8 5.24,72.74 -19.68,-26.72 -24.7,-61.22 -15.07,-103.49zm182.87 109.66l12.64 19.72 -57.12 68.11 44.48 -87.83zm-154.35 0l-12.64 19.72 57.12 68.11 -44.48 -87.83z"
    />
  </svg>
);
