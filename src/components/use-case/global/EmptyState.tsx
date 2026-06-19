"use client";

import TypographyComponent from "@/components/common/TypographyComponent";
import React, { useEffect, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export type EmptyStateVariant =
    | "default"
    | "search-empty"
    | "error-empty"
    | "no-permission"
    | "no-bookings"
    | "no-listings"
    | "offline";

export interface EmptyStateProps {
    title: string;
    description: string;
    icon?: React.ReactNode;
    illustrationSrc?: string;
    ctaLabel?: string;
    onCtaClick?: () => void;
    secondaryCtaLabel?: string;
    onSecondaryCtaClick?: () => void;
    variant?: EmptyStateVariant;
    className?: string;
    children?: React.ReactNode;
    fullHeight?: boolean;
}

// ─── Variant config ───────────────────────────────────────────────────────────

type VariantConfig = {
    iconWrapClass: string;
    iconColorClass: string;
    ringClass: string;
    defaultIcon: React.ReactNode;
};

const VARIANT_CONFIG: Record<EmptyStateVariant, VariantConfig> = {
    default: {
        iconWrapClass: "bg-[#e8f5e9]",
        iconColorClass: "text-[#1a5c38]",
        ringClass: "border-[#1a5c38]/20",
        defaultIcon: <InboxIcon />,
    },
    "search-empty": {
        iconWrapClass: "bg-amber-50",
        iconColorClass: "text-amber-500",
        ringClass: "border-amber-400/25",
        defaultIcon: <SearchIcon />,
    },
    "error-empty": {
        iconWrapClass: "bg-red-50",
        iconColorClass: "text-red-500",
        ringClass: "border-red-400/25",
        defaultIcon: <ErrorIcon />,
    },
    "no-permission": {
        iconWrapClass: "bg-slate-100",
        iconColorClass: "text-slate-500",
        ringClass: "border-slate-400/25",
        defaultIcon: <LockIcon />,
    },
    "no-bookings": {
        iconWrapClass: "bg-[#e8f5e9]",
        iconColorClass: "text-[#1a5c38]",
        ringClass: "border-[#1a5c38]/20",
        defaultIcon: <CalendarIcon />,
    },
    "no-listings": {
        iconWrapClass: "bg-[#e8f5e9]",
        iconColorClass: "text-[#1a5c38]",
        ringClass: "border-[#1a5c38]/20",
        defaultIcon: <ListIcon />,
    },
    offline: {
        iconWrapClass: "bg-slate-100",
        iconColorClass: "text-slate-400",
        ringClass: "border-slate-300/40",
        defaultIcon: <OfflineIcon />,
    },
};

// ─── Component ────────────────────────────────────────────────────────────────

export const EmptyState: React.FC<EmptyStateProps> = ({
    title,
    description,
    icon,
    illustrationSrc,
    ctaLabel,
    onCtaClick,
    secondaryCtaLabel,
    onSecondaryCtaClick,
    variant = "default",
    className = "",
    children,
    fullHeight = false,
}) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const id = requestAnimationFrame(() => setVisible(true));
        return () => cancelAnimationFrame(id);
    }, []);

    const cfg = VARIANT_CONFIG[variant];
    const resolvedIcon = icon ?? cfg.defaultIcon;
    const hasCta = Boolean(ctaLabel && onCtaClick);
    const hasSecondaryCta = Boolean(secondaryCtaLabel && onSecondaryCtaClick);

    return (
        <div
            className={[
                "flex items-center justify-center p-8",
                fullHeight ? "min-h-full flex-1" : "",
                className,
            ]
                .filter(Boolean)
                .join(" ")}
            role="status"
            aria-live="polite"
        >
            {/* Card */}
            <div
                className={[
                    "relative flex flex-col items-center text-center gap-6",
                    "w-full max-w-sm",
                    // "bg-white rounded-2xl border border-slate-200/80 shadow-sm",
                    "px-8 py-10 overflow-hidden",
                    "transition-all duration-500 ease-out",
                    visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
                ].join(" ")}
            >
                {/* Subtle corner glow — tight inline needed for the exact brand green */}
                {/* <span
                    className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-primary opacity-[0.06] blur-3xl"
                    aria-hidden
                />
                <span
                    className="pointer-events-none absolute -bottom-12 -left-12 w-36 h-36 rounded-full bg-primary opacity-[0.05] blur-2xl"
                    aria-hidden
                /> */}

                {/* Visual */}
                <div aria-hidden>
                    {illustrationSrc ? (
                        <img
                            src={illustrationSrc}
                            alt=""
                            draggable={false}
                            className="w-32 h-32 object-contain animate-[float_4s_ease-in-out_infinite]"
                        />
                    ) : (
                        <div className="relative flex items-center justify-center w-20 h-20">
                            {/* Outer ring */}
                            <span
                                className={[
                                    "absolute inset-[-12px] rounded-full border",
                                    cfg.ringClass,
                                    "animate-[spin_12s_linear_infinite]",
                                ].join(" ")}
                            />
                            {/* Inner ring */}
                            <span
                                className={[
                                    "absolute inset-[-4px] rounded-full border",
                                    cfg.ringClass,
                                    "animate-[spin_8s_linear_infinite_reverse]",
                                ].join(" ")}
                            />
                            {/* Icon bubble */}
                            <div
                                className={[
                                    "relative z-10 flex items-center justify-center",
                                    "w-14 h-14 rounded-2xl",
                                    cfg.iconWrapClass,
                                    cfg.iconColorClass,
                                    "animate-[float_4s_ease-in-out_infinite]",
                                ].join(" ")}
                            >
                                <div className="w-7 h-7">{resolvedIcon}</div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Text */}
                <div className="flex flex-col gap-2">
                    <TypographyComponent className="text-base font-semibold text-[#1a2e1a] tracking-tight leading-snug">
                        {title}
                    </TypographyComponent>
                    <TypographyComponent className="text-sm text-slate-500 leading-relaxed max-w-[26ch] mx-auto">
                        {description}
                    </TypographyComponent>
                </div>

                {/* Actions */}
                {(hasCta || hasSecondaryCta) && (
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        {hasCta && (
                            <button
                                type="button"
                                onClick={onCtaClick}
                                className={[
                                    "inline-flex items-center justify-center gap-1.5",
                                    "px-5 py-2.5 rounded-lg",
                                    "bg-[#1a5c38] text-white text-sm font-medium",
                                    "transition-all duration-150",
                                    "hover:bg-[#154d30] active:scale-[0.97]",
                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a5c38]/50",
                                ].join(" ")}
                            >
                                {ctaLabel}
                            </button>
                        )}
                        {hasSecondaryCta && (
                            <button
                                type="button"
                                onClick={onSecondaryCtaClick}
                                className={[
                                    "inline-flex items-center justify-center gap-1.5",
                                    "px-5 py-2.5 rounded-xl",
                                    "border border-slate-200 bg-white text-sm font-medium text-slate-500",
                                    "transition-all duration-150",
                                    "hover:border-slate-300 hover:text-slate-700 active:scale-[0.97]",
                                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300",
                                ].join(" ")}
                            >
                                {secondaryCtaLabel}
                            </button>
                        )}
                    </div>
                )}

                {/* Custom children slot */}
                {children && (
                    <div className="w-full border-t border-slate-100 pt-5 -mb-1">
                        {children}
                    </div>
                )}
            </div>
        </div>
    );
};

export default EmptyState;

// ─── Keyframes (add to your global CSS or tailwind.config.js) ────────────────
//
// In tailwind.config.ts:
//
// theme: {
//   extend: {
//     keyframes: {
//       float: {
//         "0%, 100%": { transform: "translateY(0px)" },
//         "50%":       { transform: "translateY(-7px)" },
//       },
//     },
//     animation: {
//       float: "float 4s ease-in-out infinite",
//     },
//   },
// },

// ─── Built-in SVG icons ───────────────────────────────────────────────────────

function InboxIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
            <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
            <path d="M5.45 5.11L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.45-6.89A2 2 0 0016.76 4H7.24a2 2 0 00-1.79 1.11z" />
        </svg>
    );
}

function SearchIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
    );
}

function ErrorIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth={2} />
        </svg>
    );
}

function LockIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0110 0v4" />
        </svg>
    );
}

function CalendarIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
    );
}

function ListIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
            <line x1="8" y1="6" x2="21" y2="6" />
            <line x1="8" y1="12" x2="21" y2="12" />
            <line x1="8" y1="18" x2="21" y2="18" />
            <line x1="3" y1="6" x2="3.01" y2="6" strokeWidth={2} />
            <line x1="3" y1="12" x2="3.01" y2="12" strokeWidth={2} />
            <line x1="3" y1="18" x2="3.01" y2="18" strokeWidth={2} />
        </svg>
    );
}

function OfflineIcon() {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="w-full h-full">
            <line x1="1" y1="1" x2="23" y2="23" />
            <path d="M16.72 11.06A10.94 10.94 0 0119 12.55" />
            <path d="M5 12.55a10.94 10.94 0 015.17-2.39" />
            <path d="M10.71 5.05A16 16 0 0122.56 9" />
            <path d="M1.42 9a15.91 15.91 0 014.7-2.88" />
            <path d="M8.53 16.11a6 6 0 016.95 0" />
            <line x1="12" y1="20" x2="12.01" y2="20" strokeWidth={2} />
        </svg>
    );
}