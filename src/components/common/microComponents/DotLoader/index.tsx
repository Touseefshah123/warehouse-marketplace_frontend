// DotLoader.tsx — type-safe reusable 3-dot loader component
// Usage: <DotLoader /> | <DotLoader size="sm" /> | <DotLoader size="lg" color="accent" />

import type { CSSProperties } from "react";

// ── Allowed values ────────────────────────────────────────────────────────────

export type DotLoaderSize = "sm" | "md" | "lg";
export type DotLoaderColor = "default" | "primary" | "accent" | "white" | "dark";

// ── Props ─────────────────────────────────────────────────────────────────────

export interface DotLoaderProps {
  /** Visual size of each dot. @default "md" */
  size?: DotLoaderSize;
  /** Dot fill color preset. @default "default" */
  color?: DotLoaderColor;
  /** Extra Tailwind classes forwarded to the wrapper <span>. */
  className?: string;
  /** Accessible label read by screen readers. @default "Loading" */
  label?: string;
}

// ── Maps ──────────────────────────────────────────────────────────────────────

const sizeMap: Record<DotLoaderSize, { dot: string; gap: string }> = {
  sm: { dot: "w-1.5 h-1.5", gap: "gap-1" },
  md: { dot: "w-2.5 h-2.5", gap: "gap-1.5" },
  lg: { dot: "w-4 h-4", gap: "gap-2" },
};

const colorMap: Record<DotLoaderColor, string> = {
  default: "bg-[#006747]",
  primary: "bg-blue-500",
  accent: "bg-violet-500",
  white: "bg-white",
  dark: "bg-gray-900",
};

// ── Component ─────────────────────────────────────────────────────────────────

const DOTS = [0, 1, 2] as const;

export default function DotLoader({
  size = "md",
  color = "default",
  className = "",
  label = "Loading",
}: DotLoaderProps) {
  const { dot, gap } = sizeMap[size];
  const bg = colorMap[color];

  return (
    <span
      role="status"
      aria-label={label}
      className={`inline-flex items-center ${gap} ${className}`}
    >
      {DOTS.map((i) => {
        const style: CSSProperties = {
          animationDelay: `${i * 0.15}s`,
          // animationDuration: "0.6s",
        };
        return (
          <span
            key={i}
            className={`${dot} ${bg} rounded-full animate-dot-bounce`}
            style={style}
          />
        );
      })}
    </span>
  );
}