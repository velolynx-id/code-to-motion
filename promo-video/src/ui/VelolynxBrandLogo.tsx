import React from "react";

/**
 * Official Velolynx Monogram Vector Component
 * Sourced verbatim from src/components/brand/velolynx-logo.tsx (viewBox="0 0 220.89 241.29").
 */
export const VelolynxBrandLogo: React.FC<{
  size?: number;
  color?: string;
}> = ({ size = 24, color = "currentColor" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 220.89 241.29"
    width={size}
    height={size}
    fill={color}
    role="img"
    aria-label="Velolynx Brand Logo"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.75 0l81.07 81.06 -12.61 20.3 37.24 75.97 37.24 -75.97 -12.61 -20.3 81.07 -81.06c9.63,42.28 4.61,76.77 -15.07,103.49 7.45,-23.94 9.25,-48.18 5.24,-72.74l-35.43 54.57 11.36 14.77 -71.79 141.19 -71.79 -141.19 11.36 -14.77 -35.43 -54.57c-4.01,24.56 -2.21,48.8 5.24,72.74 -19.68,-26.72 -24.7,-61.22 -15.07,-103.49zm182.87 109.66l12.64 19.72 -57.12 68.11 44.48 -87.83zm-154.35 0l-12.64 19.72 57.12 68.11 -44.48 -87.83z"
    />
  </svg>
);
