interface PaginationSummaryProps {
    /** Current 1-based page number. */
    page: number;
    /** Page size. */
    limit: number;
    /** Total number of records across all pages. */
    total: number;
    className?: string;
}

/**
 * Renders "Showing X–Y of N" for a paginated table (tables.md Rule 7).
 * Returns null when there is nothing to show.
 */
const PaginationSummary = ({ page, limit, total, className = "" }: PaginationSummaryProps) => {
    if (!total) return null;
    const start = (page - 1) * limit + 1;
    const end = Math.min(page * limit, total);
    return (
        <span className={`text-sm text-slate-500 tabular-nums ${className}`}>
            Showing {start}–{end} of {total}
        </span>
    );
};

export default PaginationSummary;
