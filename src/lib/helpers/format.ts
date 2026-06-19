export const formatDate = (d: string | null | undefined): string => {
    if (!d || d === "NOT_APPLICABLE") return "—";
    const date = new Date(d);
    if (isNaN(date.getTime())) return "—";
    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

export const formatDateTime = (d: string | null | undefined): string => {
    if (!d || d === "NOT_APPLICABLE") return "—";
    const date = new Date(d);
    if (isNaN(date.getTime())) return "—";
    const datePart = date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
    const timePart = date.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    });
    return `${datePart}, ${timePart}`;
};

/**
 * Compact range between two dates, e.g. "05 Jun – 12 Jul 2026".
 * Falls back to "—" for either missing/invalid endpoint.
 */
export const formatDateRange = (
    start: string | null | undefined,
    end: string | null | undefined,
): string => {
    const startStr = formatDate(start);
    const endStr = formatDate(end);
    if (startStr === "—" || endStr === "—") return "—";
    return `${startStr} – ${endStr}`;
};

/**
 * Relative "time ago" label for activity feeds (tables.md Rule 5, relative
 * format). Returns "—" for missing/invalid input.
 */
export const formatRelativeTime = (d: string | null | undefined): string => {
    if (!d || d === "NOT_APPLICABLE") return "—";
    const date = new Date(d);
    if (isNaN(date.getTime())) return "—";
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    if (seconds < 60) return "just now";
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days === 1) return "yesterday";
    return `${days} days ago`;
};
