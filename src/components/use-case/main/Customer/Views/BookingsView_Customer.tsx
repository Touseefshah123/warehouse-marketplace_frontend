"use client";

import { useRef, useState, useEffect } from "react";
import StatsCard from "@/components/common/StatsCard";
import { useBuyerBookings } from "@/hooks/buyer/buyerBookings.hooks";
import PaginationSummary from "@/components/common/PaginationSummary";
import {
    BuyerBookingItem,
    BuyerBookingMeta,
    BookingDisplayStatus,
} from "@/api/buyer/booking.api";
import {
    ArrowUpRight,
    Calendar,
    ChevronLeft,
    ChevronRight,
    ArrowRight,
    X,
} from "lucide-react";
import StyledDivider from "@/components/common/StyledDivider";
import Link from "next/link";
import { useRouter } from "next/navigation";
import StatusBadge, { StatusConfigMap } from "@/components/common/badges/StatusBadge";
import EmptyState from "@/components/use-case/global/EmptyState";
import { formatDate } from "@/lib/helpers/format";
import MainViewSkeleton from "@/components/common/MainViewSkeleton";

const BOOKING_STATUS_CONFIG: StatusConfigMap = {
    ACTIVE:      { className: "bg-green-100 text-green-700",   label: "Active"      },
    ENDING_SOON: { className: "bg-orange-100 text-orange-700", label: "Ending Soon" },
    INACTIVE:    { className: "bg-slate-100 text-slate-500",   label: "Inactive"    },
};

const storageLabel = (s: string) =>
    s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "—";

const columnWidths = {
    warehouse:     "w-56",
    storageType:   "w-28",
    capacity:      "w-32",
    bookingPeriod: "w-52",
    monthlyCost:   "w-36",
    status:        "w-28",
    actions:       "w-24",
};

// ─── Table Helpers ─────────────────────────────────────────────────────────────

const TH = ({ children, className = "" }: { children?: React.ReactNode; className?: string }) => (
    <th className={`px-4 py-3 text-left text-sm font-semibold text-[#0a6847] whitespace-nowrap ${className}`}>
        {children}
    </th>
);

const TD = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <td className={`px-4 py-4 text-sm text-slate-700 ${className}`}>
        {children}
    </td>
);

const TableSkeleton = ({ rows }: { rows: number }) => (
    <tbody className="divide-y divide-slate-100">
        {Array.from({ length: rows }).map((_, i) => (
            <tr key={i}>
                <td className="px-4 py-4">
                    <div className="h-4 bg-slate-200 rounded animate-pulse w-40" />
                    <div className="h-3 bg-slate-100 rounded animate-pulse w-28 mt-1.5" />
                </td>
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-16" /></td>
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-20" /></td>
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-44" /></td>
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-24" /></td>
                <td className="px-4 py-4"><div className="h-6 bg-slate-200 rounded-full animate-pulse w-20" /></td>
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-14 ml-auto" /></td>
            </tr>
        ))}
    </tbody>
);

// ─── Bookings Table ────────────────────────────────────────────────────────────

interface TableProps {
    bookings: BuyerBookingItem[];
    meta: BuyerBookingMeta | null;
    loading: boolean;
    error: string | null;
    page: number;
    onPageChange: (p: number) => void;
    fromDate: string;
    toDate: string;
    onFromDateChange: (d: string) => void;
    onToDateChange: (d: string) => void;
    limit: number;
}

const Table_BookingContracts = ({
    bookings,
    meta,
    loading,
    error,
    page,
    onPageChange,
    fromDate,
    toDate,
    onFromDateChange,
    onToDateChange,
    limit,
}: TableProps) => {
    const totalPages = meta?.totalPages ?? 1;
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
    };

    return (
        <div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden bg-white">
            <div className="px-6 py-5">
                <div className="flex flex-row items-center justify-between mb-2.5">
                    <h3 className="text-xl font-bold text-gray-900">Booking Contracts</h3>
                    <div className="flex items-center gap-3 text-[#0a6847]">
                        {/* Date range filter */}
                        <div ref={datePickerRef} className="relative">
                            <button
                                onClick={() => setShowDatePicker((v) => !v)}
                                title="Filter by booking period"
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
                                        <span className="text-sm font-semibold text-slate-700">Filter by Booking Period</span>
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

                        {/* Pagination */}
                        <PaginationSummary page={page} limit={limit} total={meta?.total ?? 0} className="mr-1" />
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
                <table className="w-full min-w-[760px]">
                    <thead className="border-b border-slate-100 bg-white">
                        <tr>
                            <TH className={columnWidths.warehouse}>Warehouse</TH>
                            <TH className={columnWidths.storageType}>Storage type</TH>
                            <TH className={columnWidths.capacity}>Capacity</TH>
                            <TH className={columnWidths.bookingPeriod}>Booking period</TH>
                            <TH className={columnWidths.monthlyCost}>Monthly cost</TH>
                            <TH className={columnWidths.status}>Status</TH>
                            <th className={`px-4 py-3 ${columnWidths.actions}`} />
                        </tr>
                    </thead>
                    {loading && <TableSkeleton rows={limit} />}
                    {!loading && (
                        <tbody className="divide-y divide-slate-100">
                            {error && (
                                <tr>
                                    <td colSpan={7} className="py-10">
                                        <EmptyState
                                            variant="error-empty"
                                            title="Failed to load bookings"
                                            description={error}
                                            ctaLabel="Try Again"
                                            onCtaClick={() => onPageChange(page)}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && bookings.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="py-10">
                                        <EmptyState
                                            variant={hasDateFilter ? "search-empty" : "no-bookings"}
                                            title={hasDateFilter ? "No bookings for this period" : "No bookings yet"}
                                            description={
                                                hasDateFilter
                                                    ? "Try adjusting the date range or clear the filter."
                                                    : "Your storage contracts will appear here once a booking is confirmed."
                                            }
                                            ctaLabel={hasDateFilter ? "Clear Filters" : undefined}
                                            onCtaClick={hasDateFilter ? clearFilters : undefined}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && bookings.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                    <TD className={columnWidths.warehouse}>
                                        <span
                                            title={item.warehouseName}
                                            className="block font-medium text-slate-800 truncate max-w-[13rem]"
                                        >
                                            {item.warehouseName || "—"}
                                        </span>
                                        <span
                                            title={item.warehouseLocation}
                                            className="block text-xs text-slate-400 truncate max-w-[13rem] mt-0.5"
                                        >
                                            {item.warehouseLocation}
                                        </span>
                                    </TD>
                                    <TD className={columnWidths.storageType}>
                                        {storageLabel(item.storageType)}
                                    </TD>
                                    <TD className={columnWidths.capacity}>
                                        {item.numberOfPallets ?? "—"} pallets
                                    </TD>
                                    <TD className={`${columnWidths.bookingPeriod} whitespace-nowrap`}>
                                        {formatDate(item.startDate)}
                                        <span className="text-slate-400 mx-1.5">→</span>
                                        {formatDate(item.endDate)}
                                    </TD>
                                    <TD className={columnWidths.monthlyCost}>
                                        <span className="font-medium text-slate-800">
                                            SAR {(item.monthlyCost ?? 0).toLocaleString()}
                                        </span>
                                    </TD>
                                    <TD className={columnWidths.status}>
                                        <StatusBadge
                                            status={item.displayStatus}
                                            config={BOOKING_STATUS_CONFIG}
                                        />
                                    </TD>
                                    <TD className={`${columnWidths.actions} text-right`}>
                                        <Link
                                            href={`/customer/bookings/${item.id}`}
                                            className="inline-flex items-center gap-1 text-sm font-bold text-[#0a6847] hover:text-[#085036] transition-colors"
                                        >
                                            Details <ArrowRight size={15} />
                                        </Link>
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

// ─── Page Component ────────────────────────────────────────────────────────────

const LIMIT = 10;

const BookingsView_Customer = () => {
    const router = useRouter();
    const [page, setPage] = useState(1);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    const { data, isLoading, error } = useBuyerBookings({
        page,
        startDate: fromDate || undefined,
        endDate: toDate || undefined,
    });
    const bookings = data?.data ?? [];
    const meta = data?.meta ?? null;

    if (isLoading) return <MainViewSkeleton actionCount={1} tableRows={LIMIT} />;

    return (
        <div className="flex flex-col gap-6 w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Bookings</h1>
                    <p className="text-gray-500">Manage your storage contracts</p>
                </div>
                <button
                    onClick={() => router.push("/search")}
                    className="bg-[#0a6847] hover:bg-[#085036] text-white rounded-lg px-6 py-3 text-base font-medium shadow-sm transition-all hover:shadow-md flex items-center justify-center"
                >
                    Find New Warehouse <ArrowUpRight className="ml-2 w-5 h-5" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Active Bookings"
                    value={String(meta?.activeBookings ?? "—")}
                />
                <StatsCard
                    title="Pending Approval"
                    value={String(meta?.pendingApproval ?? "—")}
                />
                <StatsCard
                    title="Ending Soon"
                    value={String(meta?.endingSoon ?? "—")}
                />
                <StatsCard
                    title="Total Monthly Spend"
                    value={meta ? `SAR ${meta.totalMonthlySpend.toLocaleString()}` : "—"}
                />
            </div>

            <Table_BookingContracts
                bookings={bookings}
                meta={meta}
                loading={isLoading}
                error={error?.message ?? null}
                page={page}
                onPageChange={setPage}
                fromDate={fromDate}
                toDate={toDate}
                onFromDateChange={setFromDate}
                onToDateChange={setToDate}
                limit={LIMIT}
            />
        </div>
    );
};

export default BookingsView_Customer;
