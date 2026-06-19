// Shared loading skeleton for main list/dashboard pages.
// Mirrors the standard header + stats grid + table card layout used across
// all Business and Customer views so there is no layout shift on initial load.

import StyledDivider from "@/components/common/StyledDivider";

// ─── Internal sub-components ──────────────────────────────────────────────────

const SkeletonStatCard = () => (
    <div className="bg-white p-4 space-y-2 rounded-2xl border border-slate-200 shadow-sm">
        <div className="h-4 w-28 bg-slate-200 rounded animate-pulse" />
        <div className="h-8 w-20 bg-slate-200 rounded animate-pulse" />
    </div>
);

// Thead cell widths vary to mimic real column headers (name, type, date, cost, status, actions).
const THEAD_WIDTHS = ["w-32", "w-20", "w-24", "w-36", "w-16", "w-14"] as const;

// Tbody secondary cell widths (first cell gets the two-line name+subtitle treatment separately).
const TBODY_WIDTHS = ["w-16", "w-20", "w-40", "w-14", "w-20"] as const;

const SkeletonTableCard = ({ rows }: { rows: number }) => (
    <div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden bg-white">
        <div className="px-6 py-5">
            <div className="h-6 w-44 bg-slate-200 rounded animate-pulse mb-2.5" />
            <StyledDivider />
        </div>
        <div className="overflow-x-auto px-6 pb-6">
            <table className="w-full min-w-[700px]">
                <thead className="border-b border-slate-100">
                    <tr>
                        {THEAD_WIDTHS.map((w, i) => (
                            <th key={i} className="px-4 py-3 text-left">
                                <div className={`h-4 bg-slate-200 rounded animate-pulse ${w}`} />
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {Array.from({ length: rows }).map((_, i) => (
                        <tr key={i}>
                            {/* First cell: two-line name + subtitle (mirrors warehouse/customer column) */}
                            <td className="px-4 py-4">
                                <div className="h-4 w-36 bg-slate-200 rounded animate-pulse" />
                                <div className="h-3 w-24 bg-slate-100 rounded animate-pulse mt-1.5" />
                            </td>
                            {TBODY_WIDTHS.map((w, j) => (
                                <td key={j} className="px-4 py-4">
                                    <div className={`h-4 bg-slate-200 rounded animate-pulse ${w}`} />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

// Bar chart shimmer — 5 horizontal bars of descending width match BarChart_Horizontal's shape.
const SkeletonChartCard = () => (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="h-5 w-40 bg-slate-200 rounded animate-pulse mb-4" />
        <div className="space-y-3 mt-4">
            {(["w-full", "w-4/5", "w-3/5", "w-2/3", "w-1/2"] as const).map((w, i) => (
                <div key={i} className="flex items-center gap-3">
                    <div className="h-3 w-20 bg-slate-100 rounded animate-pulse shrink-0" />
                    <div className={`h-5 bg-slate-200 rounded animate-pulse ${w}`} />
                </div>
            ))}
        </div>
    </div>
);

// ─── Public component ─────────────────────────────────────────────────────────

interface MainViewSkeletonProps {
    /** Number of action button placeholders shown in the header. Default: 1 */
    actionCount?: 0 | 1 | 2;
    /** Number of stats cards in the grid. Default: 4 */
    statsCount?: number;
    /** Number of skeleton rows in the table body. Should match the page size. Default: 10 */
    tableRows?: number;
    /** Render a 2-column chart grid below the table (dashboard views only). Default: false */
    showCharts?: boolean;
}

const MainViewSkeleton = ({
    actionCount = 1,
    statsCount = 4,
    tableRows = 10,
    showCharts = false,
}: MainViewSkeletonProps) => (
    <div className="flex flex-col gap-6 w-full">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
                <div className="h-9 w-48 bg-slate-200 rounded-lg animate-pulse" />
                <div className="h-4 w-64 bg-slate-100 rounded animate-pulse mt-2" />
            </div>
            {actionCount > 0 && (
                <div className="flex gap-2">
                    {Array.from({ length: actionCount }).map((_, i) => (
                        <div key={i} className="h-11 w-44 bg-slate-200 rounded-lg animate-pulse" />
                    ))}
                </div>
            )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: statsCount }).map((_, i) => (
                <SkeletonStatCard key={i} />
            ))}
        </div>

        {/* Table Card */}
        <SkeletonTableCard rows={tableRows} />

        {/* Charts Grid — dashboard views only */}
        {showCharts && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SkeletonChartCard />
                <SkeletonChartCard />
            </div>
        )}
    </div>
);

export default MainViewSkeleton;
