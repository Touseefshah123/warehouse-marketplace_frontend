// Shared loading skeleton for detail pages (two-column layout: left main area + right sidebar).
// Mirrors the standard header + card grid used by Business and Customer detail views so there
// is no layout shift when real data arrives.

const ROW_WIDTHS = ["w-full", "w-full", "w-full", "w-full", "w-full", "w-3/4", "w-2/3"];

const SkeletonCard = ({ rows = 5 }: { rows?: number }) => (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="h-5 w-32 bg-slate-200 rounded animate-pulse mb-2" />
        <div className="h-px bg-slate-200 my-3" />
        <div className="space-y-3 mt-4">
            {Array.from({ length: rows }).map((_, i) => (
                <div key={i} className={`h-4 bg-slate-100 rounded animate-pulse ${ROW_WIDTHS[i % ROW_WIDTHS.length]}`} />
            ))}
        </div>
    </div>
);

interface DetailsViewSkeletonProps {
    /** Number of cards in the main (left) column. Default: 3 */
    leftCards?: number;
    /** Number of cards in the right sidebar. Default: 2 */
    rightCards?: number;
    /** Show a button placeholder on the right side of the header. Default: true */
    showAction?: boolean;
    /** Tailwind width class for the sidebar. Default: "lg:w-[380px]" */
    sidebarWidth?: string;
}

const DetailsViewSkeleton = ({
    leftCards = 3,
    rightCards = 2,
    showAction = true,
    sidebarWidth = "lg:w-[380px]",
}: DetailsViewSkeletonProps) => (
    <div className="space-y-6 pb-10">
        {/* Header */}
        <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
                <div className="w-9 h-9 rounded-lg bg-slate-200 animate-pulse" />
                <div className="h-7 w-44 bg-slate-200 rounded-lg animate-pulse" />
            </div>
            {showAction && (
                <div className="h-9 w-40 bg-slate-200 rounded-lg animate-pulse" />
            )}
        </div>

        {/* Body */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Left column */}
            <div className="flex-1 space-y-6 w-full">
                {Array.from({ length: leftCards }).map((_, i) => (
                    <SkeletonCard key={i} rows={i === 0 ? 5 : 4} />
                ))}
            </div>

            {/* Right sidebar */}
            <div className={`w-full ${sidebarWidth} shrink-0 space-y-6`}>
                {Array.from({ length: rightCards }).map((_, i) => (
                    <SkeletonCard key={i} rows={i === 0 ? 8 : 3} />
                ))}
            </div>
        </div>
    </div>
);

export default DetailsViewSkeleton;
