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
import { useSellerInventories } from "@/hooks/seller/sellerInventory.hooks";
import { formatDate, formatDateRange, formatRelativeTime } from "@/lib/helpers/format";

const PAGINATION_LIMIT = 10;

// ─── Column widths (tables.md Rule 9) ──────────────────────────────────────────

const columnWidths = {
    customer: "w-40",
    warehouse: "w-48",
    storageType: "w-28",
    pallets: "w-28",
    zone: "w-20",
    bookingPeriod: "w-40",
    status: "w-28",
    lastActivity: "w-28",
    actions: "w-24",
};

// ─── Table Header Cell ─────────────────────────────────────────────────────────

const TH = ({
    children,
    className = "",
    title,
}: {
    children?: React.ReactNode;
    className?: string;
    title?: string;
}) => (
    <th
        title={title}
        className={`px-4 py-3 text-left text-sm font-semibold text-[#0a6847] whitespace-nowrap ${className}`}
    >
        {children}
    </th>
);

// ─── Table Data Cell ──────────────────────────────────────────────────────────

const TD = ({
    children,
    className = "",
}: {
    children: React.ReactNode;
    className?: string;
}) => (
    <td className={`px-4 py-4 text-sm text-slate-700 whitespace-nowrap ${className}`}>
        {children}
    </td>
);

const statusConfig: Record<string, { bg: string; text: string; label: string }> = {
    IN_PROGRESS: { bg: "bg-blue-100", text: "text-blue-700", label: "In Progress" },
    COMPLETED: { bg: "bg-green-100", text: "text-green-700", label: "Completed" },
    CANCELLED: { bg: "bg-red-100", text: "text-red-700", label: "Cancelled" },
};

const StatusBadge = ({ status }: { status: string }) => {
    const config = statusConfig[status] ?? { bg: "bg-gray-100", text: "text-gray-700", label: status };
    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}>
            {config.label}
        </span>
    );
};

// ─── Inventory Table ──────────────────────────────────────────────────────────

interface TableProps {
    items: NonNullable<ReturnType<typeof useSellerInventories>["data"]>["items"];
    totalPages: number;
    total: number;
    loading: boolean;
    isError: boolean;
    error: string | null;
    page: number;
    onPageChange: (p: number) => void;
    startDate: string;
    onStartDateChange: (d: string) => void;
    onRetry: () => void;
}

const Table_CustomerInventories = ({
    items,
    totalPages,
    total,
    loading,
    isError,
    error,
    page,
    onPageChange,
    startDate,
    onStartDateChange,
    onRetry,
}: TableProps) => {
    const [showDatePicker, setShowDatePicker] = useState(false);
    const datePickerRef = useRef<HTMLDivElement>(null);
    const hasFilter = Boolean(startDate);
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

    const clearFilter = () => {
        onStartDateChange("");
        onPageChange(1);
        setShowDatePicker(false);
    };

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-5">
                <div className="flex flex-row items-center justify-between mb-2.5">
                    <h2 className="text-xl font-bold text-slate-900">Customer Inventories</h2>
                    <div className="flex items-center gap-3 text-[#0a6847]">
                        {/* Start date filter */}
                        <div ref={datePickerRef} className="relative">
                            {/* <button
                                onClick={() => setShowDatePicker((v) => !v)}
                                title="Filter by start date"
                                className={`relative p-1 rounded transition-colors ${showDatePicker ? "text-[#0a6847]" : "hover:opacity-70"}`}
                            >
                                <Calendar size={18} />
                                {hasFilter && (
                                    <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#0a6847] rounded-full" />
                                )}
                            </button> */}

                            {showDatePicker && (
                                <div className="absolute right-0 top-8 z-20 bg-white border border-slate-200 rounded-xl shadow-lg p-4 w-60 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold text-slate-700">Filter by Start Date</span>
                                        {hasFilter && (
                                            <button
                                                onClick={clearFilter}
                                                className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 transition-colors"
                                            >
                                                <X size={12} /> Clear
                                            </button>
                                        )}
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <label className="text-xs font-medium text-slate-500">From</label>
                                        <input
                                            type="date"
                                            value={startDate}
                                            onChange={(e) => { onStartDateChange(e.target.value); onPageChange(1); }}
                                            className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0a6847]/30 focus:border-[#0a6847] w-full"
                                        />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Pagination controls */}
                        <PaginationSummary page={page} limit={PAGINATION_LIMIT} total={total} className="mr-1" />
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
                <table className="w-full min-w-[960px]">
                    <thead className="border-b border-slate-100 bg-white">
                        <tr>
                            <TH className={columnWidths.customer}>Customer</TH>
                            <TH className={columnWidths.warehouse}>Warehouse</TH>
                            <TH className={columnWidths.storageType}>Storage</TH>
                            <TH className={columnWidths.pallets} title="Used / Allocated">Pallets</TH>
                            <TH className={columnWidths.zone}>Zone</TH>
                            <TH className={columnWidths.bookingPeriod}>Period</TH>
                            <TH className={columnWidths.status}>Status</TH>
                            <TH className={columnWidths.lastActivity}>Last Activity</TH>
                            <th className={`px-4 py-3 ${columnWidths.actions}`} />
                        </tr>
                    </thead>
                    {loading && <TableSkeleton columns={8} rows={PAGINATION_LIMIT} />}
                    {!loading && (
                        <tbody className="divide-y divide-slate-100">
                            {isError && (
                                <tr>
                                    <td colSpan={9} className="px-4 py-10">
                                        <EmptyState
                                            variant="error-empty"
                                            title="Couldn't load inventories"
                                            description={error ?? "Something went wrong while fetching inventories."}
                                            ctaLabel="Retry"
                                            onCtaClick={onRetry}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!isError && items.length === 0 && (
                                <tr>
                                    <td colSpan={9} className="px-4 py-10">
                                        <EmptyState
                                            title={hasFilter ? "No inventory for this period" : "No inventories yet"}
                                            description={
                                                hasFilter
                                                    ? "Try adjusting the start date or clear the filter."
                                                    : "Customer stock will appear here once bookings are allocated to your warehouses."
                                            }
                                            ctaLabel={hasFilter ? "Clear Filter" : "Refresh"}
                                            onCtaClick={hasFilter ? clearFilter : onRetry}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!isError && items.map((item) => (
                                <tr
                                    key={item.inventoryId}
                                    className="hover:bg-slate-50 transition-colors"
                                >
                                    <TD>
                                        <span className="font-medium text-slate-800 block max-w-[11rem] truncate cursor-default" title={item.customer}>
                                            {item.customer}
                                        </span>
                                    </TD>
                                    <TD>
                                        <div className="flex flex-col gap-0.5 max-w-[13rem]">
                                            <span className="font-medium text-slate-800 truncate cursor-default" title={item.warehouse.name}>{item.warehouse.name}</span>
                                            <span className="text-xs text-slate-400 truncate cursor-default" title={item.warehouse.location}>{item.warehouse.location}</span>
                                        </div>
                                    </TD>
                                    <TD>{item.storageType}</TD>
                                    <TD>
                                        <span className="font-medium text-slate-800">{item.storedPallets}</span>
                                        <span className="text-slate-400"> / {item.allocatedPallets}</span>
                                    </TD>
                                    <TD>{item.zone ?? "—"}</TD>
                                    <TD>{formatDateRange(item.bookingPeriod.startDate, item.bookingPeriod.endDate)}</TD>
                                    <TD>
                                        <StatusBadge status={item.bookingStatus} />
                                    </TD>
                                    <TD className="text-slate-500 cursor-default">
                                        <span title={formatDate(item.lastActivity)}>{formatRelativeTime(item.lastActivity)}</span>
                                    </TD>
                                    <TD className="text-right">
                                        <LinkComponent
                                            to={`/business/inventory/${item.inventoryId}`}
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

const InventoryView_Business = () => {
    const [page, setPage] = useState(1);
    const [startDate, setStartDate] = useState("");

    const { data, isLoading, isFetching, isError, error, refetch } = useSellerInventories({
        page,
        limit: PAGINATION_LIMIT,
        startDate: startDate || undefined,
    });

    if (isLoading) return <MainViewSkeleton actionCount={0} />;

    const stats = data?.stats ?? null;
    const items = data?.items ?? [];
    const totalPages = data?.pagination.totalPages ?? 1;
    const total = data?.pagination.total ?? 0;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900 leading-tight">Inventory</h1>
                <p className="text-slate-500 mt-1">Monitor customer stock levels</p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard title="Total Allocated Pallets" value={stats?.totalAllocatedPallets != null ? String(stats.totalAllocatedPallets) : "—"} />
                <StatsCard title="Total Stored Pallets" value={stats?.totalStoredPallets != null ? String(stats.totalStoredPallets) : "—"} />
                <StatsCard title="Active Bookings" value={stats?.totalActiveBookings != null ? String(stats.totalActiveBookings) : "—"} />
                <StatsCard title="Total Customers" value={stats?.totalCustomers != null ? String(stats.totalCustomers) : "—"} />
            </div>

            <Table_CustomerInventories
                items={items}
                totalPages={totalPages}
                total={total}
                loading={isFetching}
                isError={isError}
                error={error?.message ?? null}
                page={page}
                onPageChange={setPage}
                startDate={startDate}
                onStartDateChange={setStartDate}
                onRetry={refetch}
            />
        </div>
    );
};

export default InventoryView_Business;
