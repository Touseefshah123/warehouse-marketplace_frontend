"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, X } from "lucide-react";
import StatsCard from "@/components/common/StatsCard";
import StyledDivider from "@/components/common/StyledDivider";
import LinkComponent from "@/components/common/LinkComponent";
import TableSkeleton from "@/components/common/TableSkeleton";
import EmptyState from "@/components/use-case/global/EmptyState";
import MainViewSkeleton from "@/components/common/MainViewSkeleton";
import PaginationSummary from "@/components/common/PaginationSummary";
import { useSellerFinanceList } from "@/hooks/seller/sellerFinance.hooks";
import { formatDate, formatDateRange } from "@/lib/helpers/format";

const LIMIT = 10;

const columnWidths = {
    timePeriod: "w-52",
    revenue: "w-36",
    commission: "w-36",
    netEarnings: "w-36",
    payoutDate: "w-36",
    status: "w-28",
    actions: "w-24",
};

// ─── Table Header Cell ─────────────────────────────────────────────────────────

const TH = ({ children, className = "" }: { children?: React.ReactNode; className?: string }) => (
    <th className={`px-4 py-3 text-left text-sm font-semibold text-[#0a6847] whitespace-nowrap ${className}`}>
        {children}
    </th>
);

// ─── Table Data Cell ──────────────────────────────────────────────────────────

const TD = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <td className={`px-4 py-4 text-sm text-slate-700 ${className}`}>
        {children}
    </td>
);

const StatusBadge = ({ status }: { status: string }) => {
    const isProcessing = status === "PROCESSING";
    return (
        <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-white ${isProcessing ? "bg-[#e8812c]" : "bg-[#0a6847]"}`}
        >
            {status}
        </span>
    );
};

// ─── Earnings Table ───────────────────────────────────────────────────────────

interface TableProps {
    payouts: NonNullable<ReturnType<typeof useSellerFinanceList>["data"]>["payouts"];
    totalPages: number;
    total: number;
    loading: boolean;
    error: string | null;
    page: number;
    onPageChange: (p: number) => void;
    fromDate: string;
    toDate: string;
    onFromDateChange: (d: string) => void;
    onToDateChange: (d: string) => void;
    onRetry: () => void;
}

const Table_EarningsHistory = ({
    payouts,
    totalPages,
    total,
    loading,
    error,
    page,
    onPageChange,
    fromDate,
    toDate,
    onFromDateChange,
    onToDateChange,
    onRetry,
}: TableProps) => {
    const [showDatePicker, setShowDatePicker] = useState(false);
    const datePickerRef = useRef<HTMLDivElement>(null);
    const hasDateFilter = Boolean(fromDate || toDate);
    const isLastPage = page >= totalPages;

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (datePickerRef.current && !datePickerRef.current.contains(e.target as Node)) {
                setShowDatePicker(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const clearFilters = () => {
        onFromDateChange("");
        onToDateChange("");
        onPageChange(1);
        setShowDatePicker(false);
    };

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-5">
                <div className="flex flex-row items-center justify-between mb-2.5">
                    <h2 className="text-xl font-bold text-slate-900">Earnings &amp; Payout History</h2>
                    <div className="flex items-center gap-3 text-[#0a6847]">
                        {/* Date range filter */}
                        <div ref={datePickerRef} className="relative">
                            <button
                                onClick={() => setShowDatePicker((v) => !v)}
                                title="Filter by date"
                                className={`relative p-1 rounded transition-colors ${showDatePicker ? "text-[#0a6847]" : "hover:opacity-70"}`}
                            >
                                <Calendar size={18} />
                                {hasDateFilter && (
                                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#0a6847] rounded-full" />
                                )}
                            </button>

                            {showDatePicker && (
                                <div className="absolute right-0 top-8 z-20 bg-white border border-slate-200 rounded-xl shadow-lg p-4 w-64 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold text-slate-700">Filter by Date</span>
                                        {hasDateFilter && (
                                            <button
                                                onClick={clearFilters}
                                                className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 transition-colors"
                                            >
                                                <X size={12} /> Clear
                                            </button>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex flex-col gap-1">
                                            <label className="text-xs font-medium text-slate-500">From</label>
                                            <input
                                                type="date"
                                                value={fromDate}
                                                onChange={(e) => { onFromDateChange(e.target.value); onPageChange(1); }}
                                                className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0a6847]/30 focus:border-[#0a6847] w-full"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <label className="text-xs font-medium text-slate-500">To</label>
                                            <input
                                                type="date"
                                                value={toDate}
                                                min={fromDate || undefined}
                                                onChange={(e) => { onToDateChange(e.target.value); onPageChange(1); }}
                                                className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0a6847]/30 focus:border-[#0a6847] w-full"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Pagination controls */}
                        <PaginationSummary page={page} limit={LIMIT} total={total} className="mr-1" />
                        <ChevronLeft
                            size={20}
                            className={`transition-opacity ${page === 1 ? "opacity-30 pointer-events-none" : "cursor-pointer hover:opacity-70"}`}
                            onClick={() => onPageChange(page - 1)}
                        />
                        <span className="text-sm font-medium tabular-nums">
                            {page} / {totalPages || 1}
                        </span>
                        <ChevronRight
                            size={20}
                            className={`transition-opacity ${isLastPage ? "opacity-30 pointer-events-none" : "cursor-pointer hover:opacity-70"}`}
                            onClick={() => onPageChange(page + 1)}
                        />
                    </div>
                </div>
                <StyledDivider />
            </div>

            <div className="overflow-x-auto px-6 pb-6">
                <table className="w-full min-w-[800px]">
                    <thead className="border-b border-slate-100 bg-white">
                        <tr>
                            <TH className={columnWidths.timePeriod}>Time Period</TH>
                            <TH className={columnWidths.revenue}>Gross Revenue</TH>
                            <TH className={columnWidths.commission}>Commission</TH>
                            <TH className={columnWidths.netEarnings}>Net Earnings</TH>
                            <TH className={columnWidths.payoutDate}>Payout Date</TH>
                            <TH className={columnWidths.status}>Status</TH>
                            <th className={`px-4 py-3 ${columnWidths.actions}`} />
                        </tr>
                    </thead>
                    {loading && <TableSkeleton columns={7} rows={LIMIT} />}
                    {!loading && (
                        <tbody className="divide-y divide-slate-100">
                            {error && (
                                <tr>
                                    <td colSpan={7} className="py-10">
                                        <EmptyState
                                            title="Failed to load payouts"
                                            description={error}
                                            ctaLabel="Try Again"
                                            onCtaClick={onRetry}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && payouts.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="py-10">
                                        <EmptyState
                                            title={hasDateFilter ? "No payouts for this period" : "No payouts yet"}
                                            description={
                                                hasDateFilter
                                                    ? "Try adjusting the date range or clear the filter."
                                                    : "Your earnings and payout history will appear here."
                                            }
                                            ctaLabel={hasDateFilter ? "Clear Filters" : undefined}
                                            onCtaClick={hasDateFilter ? clearFilters : undefined}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && payouts.map((item, index) => (
                                <tr key={index} className="hover:bg-slate-50 transition-colors">
                                    <TD className={`${columnWidths.timePeriod} whitespace-nowrap`}>
                                        <span className="font-medium text-slate-800">
                                            {formatDateRange(item.periodStart, item.periodEnd)}
                                        </span>
                                    </TD>
                                    <TD className={columnWidths.revenue}>SAR {item.grossRevenue.toLocaleString()}</TD>
                                    <TD className={columnWidths.commission}>SAR {item.commission.toLocaleString()}</TD>
                                    <TD className={columnWidths.netEarnings}>SAR {item.netEarnings.toLocaleString()}</TD>
                                    <TD className={`${columnWidths.payoutDate} whitespace-nowrap`}>
                                        {formatDate(item.payoutDate)}
                                    </TD>
                                    <TD className={columnWidths.status}>
                                        <StatusBadge status={item.status} />
                                    </TD>
                                    <TD className={`${columnWidths.actions} text-right`}>
                                        <LinkComponent
                                            to={`/business/finance/${item.periodKey}`}
                                            className="inline-flex items-center gap-1 text-sm font-bold text-[#0a6847] hover:text-[#085a35] transition-colors"
                                        >
                                            Details <ArrowRight size={15} />
                                        </LinkComponent>
                                    </TD>
                                </tr>
                            ))}
                        </tbody>
                    )}
                </table>
            </div>
        </div>
    );
};

// ─── Page Component ───────────────────────────────────────────────────────────

const FinanceView_Business = () => {
    const [page, setPage] = useState(1);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    const { data, isLoading, isFetching, isError, error, refetch } = useSellerFinanceList({
        page,
        limit: LIMIT,
        startDate: fromDate || undefined,
        endDate: toDate || undefined,
    });

    if (isLoading) return <MainViewSkeleton />;
    if (isError) return (
        <EmptyState
            title="Couldn't load finance details"
            description={error?.message ?? "Error loading finance details"}
            ctaLabel="Retry"
            onCtaClick={() => refetch()}
        />
    );

    const stats = data?.stats ?? null;
    const payouts = data?.payouts ?? [];
    const totalPages = Math.ceil((data?.total ?? 0) / LIMIT);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900 leading-tight">Finance</h1>
                <p className="text-slate-500 mt-1">Track earnings and payouts</p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                    title="This Month's Revenue"
                    value={stats?.thisMonthRevenue ? `SAR ${stats.thisMonthRevenue.toLocaleString()}` : "—"}
                />
                <StatsCard
                    title="Pending Payout"
                    value={stats?.pendingPayout ? `SAR ${stats.pendingPayout.toLocaleString()}` : "—"}
                />
                <StatsCard
                    title="Platform Commission"
                    value={stats?.platformCommission ? `SAR ${stats.platformCommission.toLocaleString()}` : "—"}
                />
                <StatsCard
                    title="Last Payout"
                    value={stats?.lastPayoutDate ? formatDate(stats.lastPayoutDate) : "—"}
                />
            </div>

            <Table_EarningsHistory
                payouts={payouts}
                totalPages={totalPages}
                total={data?.total ?? 0}
                loading={isFetching}
                error={null}
                page={page}
                onPageChange={setPage}
                fromDate={fromDate}
                toDate={toDate}
                onFromDateChange={setFromDate}
                onToDateChange={setToDate}
                onRetry={refetch}
            />
        </div>
    );
};

export default FinanceView_Business;
