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
import { useSellerBookings } from "@/hooks/seller/sellerBookings.hooks";
import { formatDate } from "@/lib/helpers/format";

const LIMIT = 10;

// Status filter tabs — re-enable alongside the commented filter UI below.
// const STATUS_TABS: { label: string; value: string }[] = [
//     { label: "All", value: "" },
//     { label: "Upcoming", value: "UPCOMING" },
//     { label: "Active", value: "IN_PROGRESS" },
//     { label: "Completed", value: "COMPLETED" },
//     { label: "Cancelled", value: "CANCELLED" },
//     { label: "Rejected", value: "REJECTED" },
// ];

const columnWidths = {
    customer: "w-48",
    storageType: "w-32",
    capacity: "w-28",
    startDate: "w-36",
    duration: "w-28",
    revenue: "w-36",
    status: "w-32 text-center",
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

const statusBadgeStyle = (status: string): string => {
    switch (status) {
        case "ACTIVE": return "bg-[#0a6847]";
        case "UPCOMING": return "bg-[#0a6847]";
        case "ENDING_SOON": return "bg-[#e8812c]";
        case "CANCELLED": return "bg-[#DC2626]";
        case "REJECTED": return "bg-[#DC2626]";
        case "COMPLETED": return "bg-[#6B7280]";
        case "INACTIVE": return "bg-[#6B7280]";
        default: return "bg-[#6B7280]";
    }
};

const statusLabel = (status: string): string => {
    switch (status) {
        case "ACTIVE": return "Active";
        case "UPCOMING": return "Upcoming";
        case "ENDING_SOON": return "Ending Soon";
        case "CANCELLED": return "Cancelled";
        case "REJECTED": return "Rejected";
        case "COMPLETED": return "Completed";
        case "INACTIVE": return "Inactive";
        default: return status;
    }
};

const StatusBadge = ({ status }: { status: string }) => (
    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-white ${statusBadgeStyle(status)}`}>
        {statusLabel(status)}
    </span>
);

// ─── Bookings Table ───────────────────────────────────────────────────────────

interface TableProps {
    bookings: NonNullable<ReturnType<typeof useSellerBookings>["data"]>["bookings"];
    totalPages: number;
    total: number;
    loading: boolean;
    error: string | null;
    page: number;
    onPageChange: (p: number) => void;
    status: string;
    onStatusChange: (s: string) => void;
    fromDate: string;
    toDate: string;
    onFromDateChange: (d: string) => void;
    onToDateChange: (d: string) => void;
    onRetry: () => void;
}

const Table_BookingContracts = ({
    bookings,
    totalPages,
    total,
    loading,
    error,
    page,
    onPageChange,
    status,
    onStatusChange,
    fromDate,
    toDate,
    onFromDateChange,
    onToDateChange,
    onRetry,
}: TableProps) => {
    const [showDatePicker, setShowDatePicker] = useState(false);
    const datePickerRef = useRef<HTMLDivElement>(null);
    const hasDateFilter = Boolean(fromDate || toDate);
    const hasAnyFilter = Boolean(status || hasDateFilter);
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
        onStatusChange("");
        onFromDateChange("");
        onToDateChange("");
        onPageChange(1);
        setShowDatePicker(false);
    };

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-5">
                <div className="flex flex-row items-center justify-between mb-3">
                    <h2 className="text-xl font-bold text-slate-900">Booking Contracts</h2>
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
                                                onClick={() => { onFromDateChange(""); onToDateChange(""); onPageChange(1); setShowDatePicker(false); }}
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

                {/* Status filter tabs */}
                {/* <div className="flex items-center gap-2 flex-wrap mb-3">
                    {STATUS_TABS.map((tab) => (
                        <button
                            key={tab.value}
                            onClick={() => { onStatusChange(tab.value); onPageChange(1); }}
                            className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                                status === tab.value
                                    ? "bg-[#0a6847] text-white"
                                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div> */}

                <StyledDivider />
            </div>

            <div className="overflow-x-auto px-6 pb-6">
                <table className="w-full min-w-[860px]">
                    <thead className="border-b border-slate-100 bg-white">
                        <tr>
                            <TH className={columnWidths.customer}>Customer</TH>
                            <TH className={columnWidths.storageType}>Storage Type</TH>
                            <TH className={columnWidths.capacity}>Capacity</TH>
                            <TH className={columnWidths.startDate}>Start Date</TH>
                            <TH className={columnWidths.duration}>Duration</TH>
                            <TH className={columnWidths.revenue}>Monthly Revenue</TH>
                            <TH className={columnWidths.status}>Status</TH>
                            <th className={`px-4 py-3 ${columnWidths.actions}`} />
                        </tr>
                    </thead>
                    {loading && <TableSkeleton columns={8} rows={LIMIT} />}
                    {!loading && (
                        <tbody className="divide-y divide-slate-100">
                            {error && (
                                <tr>
                                    <td colSpan={8} className="py-10">
                                        <EmptyState
                                            title="Failed to load bookings"
                                            description={error}
                                            ctaLabel="Try Again"
                                            onCtaClick={onRetry}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && bookings.length === 0 && (
                                <tr>
                                    <td colSpan={8} className="py-10">
                                        <EmptyState
                                            title={hasAnyFilter ? "No bookings match your filters" : "No bookings yet"}
                                            description={
                                                hasAnyFilter
                                                    ? "Try adjusting the status or date range, or clear all filters."
                                                    : "Booking contracts from customers will appear here."
                                            }
                                            ctaLabel={hasAnyFilter ? "Clear Filters" : undefined}
                                            onCtaClick={hasAnyFilter ? clearFilters : undefined}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && bookings.map((b) => (
                                <tr key={b.id} className="hover:bg-slate-50 transition-colors">
                                    <TD className={columnWidths.customer}>
                                        <span
                                            className="font-medium text-slate-800 truncate block max-w-[11rem]"
                                            title={b.customer}
                                        >
                                            {b.customer || "—"}
                                        </span>
                                    </TD>
                                    <TD className={columnWidths.storageType}>{b.storageType || "—"}</TD>
                                    <TD className={columnWidths.capacity}>{b.numberOfPallets} pallets</TD>
                                    <TD className={`${columnWidths.startDate} whitespace-nowrap`}>
                                        {formatDate(b.startDate)}
                                    </TD>
                                    <TD className={columnWidths.duration}>
                                        {b.durationMonths} {b.durationMonths === 1 ? "month" : "months"}
                                    </TD>
                                    <TD className={columnWidths.revenue}>
                                        SAR {b.monthlyRevenue.toLocaleString()}
                                    </TD>
                                    <TD className={columnWidths.status}>
                                        <StatusBadge status={b.displayStatus} />
                                    </TD>
                                    <TD className={`${columnWidths.actions} text-right`}>
                                        <LinkComponent
                                            to={`/business/bookings/${b.id}`}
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

const BookingView_Business = () => {
    const [page, setPage] = useState(1);
    const [status, setStatus] = useState("");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    const { data, isLoading, isFetching, isError, error, refetch } = useSellerBookings({
        page,
        limit: LIMIT,
        status: status || undefined,
        startDate: fromDate || undefined,
        endDate: toDate || undefined,
    });

    if (isLoading) return <MainViewSkeleton actionCount={0} />;
    if (isError) return (
        <EmptyState
            title="Couldn't load bookings"
            description={error?.message ?? "Error loading bookings"}
            ctaLabel="Retry"
            onCtaClick={() => refetch()}
        />
    );

    const stats = data?.stats ?? null;
    const bookings = data?.bookings ?? [];
    const totalPages = Math.ceil((data?.total ?? 0) / LIMIT);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900 leading-tight">Bookings</h1>
                <p className="text-slate-500 mt-1">Manage requests and contracts</p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                    title="Pending Requests"
                    value={stats?.pendingRequests != null ? String(stats.pendingRequests) : "—"}
                />
                <StatsCard
                    title="Active Contracts"
                    value={stats?.activeContracts != null ? String(stats.activeContracts) : "—"}
                />
                <StatsCard
                    title="Expiring Soon"
                    value={stats?.expiringSoon != null ? String(stats.expiringSoon) : "—"}
                />
                <StatsCard
                    title="Monthly Revenue"
                    value={stats?.monthlyRevenue != null ? `SAR ${stats.monthlyRevenue.toLocaleString()}` : "—"}
                />
            </div>

            <Table_BookingContracts
                bookings={bookings}
                totalPages={totalPages}
                total={data?.total ?? 0}
                loading={isFetching}
                error={null}
                page={page}
                onPageChange={setPage}
                status={status}
                onStatusChange={setStatus}
                fromDate={fromDate}
                toDate={toDate}
                onFromDateChange={setFromDate}
                onToDateChange={setToDate}
                onRetry={refetch}
            />
        </div>
    );
};

export default BookingView_Business;
