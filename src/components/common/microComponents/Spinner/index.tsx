// Spinner.tsx — type-safe reusable circular spinner component
// Usage: <Spinner /> | <Spinner size="sm" /> | <Spinner size="lg" color="accent" />

import type { CSSProperties } from "react";

// ── Allowed values ────────────────────────────────────────────────────────────

export type SpinnerSize = "sm" | "md" | "lg";
export type SpinnerColor = "default" | "primary" | "accent" | "white" | "dark";

// ── Props ─────────────────────────────────────────────────────────────────────

export interface SpinnerProps {
  /** Visual size of the spinner. @default "md" */
  size?: SpinnerSize;
  /** Spinner color preset. @default "default" */
  color?: SpinnerColor;
  /** Extra Tailwind classes forwarded to the wrapper <span>. */
  className?: string;
  /** Accessible label read by screen readers. @default "Loading" */
  label?: string;
}

// ── Maps ──────────────────────────────────────────────────────────────────────

const sizeMap: Record<SpinnerSize, string> = {
  sm: "w-4 h-4",
  md: "w-6 h-6",
  lg: "w-9 h-9",
};

const colorMap: Record<SpinnerColor, string> = {
  default: "text-[#006747]",
  primary: "text-blue-500",
  accent: "text-violet-500",
  white: "text-white",
  dark: "text-gray-900",
};

// ── Component ─────────────────────────────────────────────────────────────────

export default function Spinner({
  size = "md",
  color = "default",
  className = "",
  label = "Loading",
}: SpinnerProps) {
  const sizeClass = sizeMap[size];
  const colorClass = colorMap[color];

  const svgStyle: CSSProperties = {
    animation: "spin 0.75s linear infinite",
  };

  return (
    <span
      role="status"
      aria-label={label}
      className={`inline-flex items-center justify-center ${colorClass} ${className}`}
    >
      <svg
        className={sizeClass}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={svgStyle}
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
    </span>
  );
}
