"use client";

import StatsCard from "@/components/common/StatsCard";
import {
    ArrowUpRight,
    Calendar,
    ChevronLeft,
    ChevronRight,
    ArrowRight,
    X,
} from "lucide-react";
import Link from "next/link";
import StyledDivider from "@/components/common/StyledDivider";
import { useState, useRef, useEffect } from "react";
import {
    InventoryItem,
    InventoryMeta,
} from "@/api/buyer/inventory.api";
import { useInventory } from "@/hooks/buyer/buyerInventory.hooks";
import StatusBadge, { StatusConfigMap } from "@/components/common/badges/StatusBadge";
import EmptyState from "@/components/use-case/global/EmptyState";
import { formatDate } from "@/lib/helpers/format";
import MainViewSkeleton from "@/components/common/MainViewSkeleton";
import PaginationSummary from "@/components/common/PaginationSummary";

const INVENTORY_STATUS_CONFIG: StatusConfigMap = {
    EMPTY: {
        className: "bg-slate-100 text-slate-700",
        label: "Empty",
    },
    LOW: {
        className: "bg-orange-100 text-orange-700",
        label: "Low Stock",
    },
    NORMAL: {
        className: "bg-green-100 text-green-700",
        label: "Normal",
    },
    FULL: {
        className: "bg-blue-100 text-blue-700",
        label: "Full",
    },
    OVERSTOCKED: {
        className: "bg-red-100 text-red-700",
        label: "Overstocked",
    },
};

const storageLabel = (s: string) =>
    s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

const columnWidths = {
    warehouse: "w-56",
    againstBooking: "w-40",
    storageType: "w-28",
    pallets: "w-36",
    bookingPeriod: "w-52",
    status: "w-28 text-center",
    actions: "w-24",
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
                <td className="px-4 py-4"><div className="h-6 bg-slate-200 rounded-full animate-pulse w-16" /></td>
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-14 ml-auto" /></td>
            </tr>
        ))}
    </tbody>
);

// ─── Inventory Table ───────────────────────────────────────────────────────────

interface TableProps {
    items: InventoryItem[];
    meta: InventoryMeta | null;
    loading: boolean;
    error: string | null;
    page: number;
    setPage: (p: number) => void;
    fromDate: string;
    toDate: string;
    onFromDateChange: (d: string) => void;
    onToDateChange: (d: string) => void;
    limit: number;
}

const Table_InventoryByLocation = ({
    items,
    meta,
    loading,
    error,
    page,
    setPage,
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
        setPage(1);
    };

    function calculateStockStatus(item: InventoryItem) {
        const { allocatedPallets, storedPallets } = item;

        if (storedPallets === 0) {
            return 'EMPTY';
        }

        if (storedPallets > allocatedPallets) {
            return 'OVERSTOCKED';
        }

        const utilizationPercentage = (storedPallets / allocatedPallets) * 100;

        if (utilizationPercentage >= 90) {
            return 'FULL';
        }

        if (utilizationPercentage >= 70) {
            return 'NORMAL';
        }

        return 'LOW';
    }

    return (
        <div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden bg-white">
            <div className="px-6 py-5">
                <div className="flex flex-row items-center justify-between mb-2.5">
                    <h3 className="text-xl font-bold text-gray-900">Inventory by Location</h3>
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
                                                onChange={(e) => { onFromDateChange(e.target.value); setPage(1); }}
                                                className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0a6847]/30 focus:border-[#0a6847] w-full"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <label className="text-xs font-medium text-slate-500">To</label>
                                            <input
                                                type="date"
                                                value={toDate}
                                                min={fromDate || undefined}
                                                onChange={(e) => { onToDateChange(e.target.value); setPage(1); }}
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
                            onClick={() => setPage(page - 1)}
                        />
                        <span className="text-sm font-medium tabular-nums">
                            {page} / {totalPages || 1}
                        </span>
                        <ChevronRight
                            size={20}
                            className={`transition-opacity ${isLastPage ? "opacity-30 pointer-events-none" : "cursor-pointer hover:opacity-70"}`}
                            onClick={() => setPage(page + 1)}
                        />
                    </div>
                </div>
                <StyledDivider />
            </div>

            <div className="overflow-x-auto px-6 pb-6">
                <table className="w-full min-w-[700px]">
                    <thead className="border-b border-slate-100 bg-white">
                        <tr>
                            <TH className={columnWidths.warehouse}>Warehouse</TH>
                            <TH className={columnWidths.againstBooking}>Against Booking</TH>
                            <TH className={columnWidths.storageType}>Storage type</TH>
                            <TH className={columnWidths.pallets}>Pallets (used / total)</TH>
                            <TH className={columnWidths.bookingPeriod}>Booking period</TH>
                            <TH className={columnWidths.status}>Status</TH>
                            <th className={`px-4 py-3 ${columnWidths.actions}`} />
                        </tr>
                    </thead>
                    {loading && <TableSkeleton rows={limit} />}
                    {!loading && (
                        <tbody className="divide-y divide-slate-100">
                            {error && (
                                <tr>
                                    <td colSpan={6} className="py-10">
                                        <EmptyState
                                            variant="error-empty"
                                            title="Failed to load inventory"
                                            description={error}
                                            ctaLabel="Try Again"
                                            onCtaClick={() => setPage(page)}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && items.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="py-10">
                                        <EmptyState
                                            variant={hasDateFilter ? "search-empty" : "default"}
                                            title={hasDateFilter ? "No inventory for this period" : "No inventory items"}
                                            description={
                                                hasDateFilter
                                                    ? "Try adjusting the date range or clear the filter."
                                                    : "Your stored goods will appear here once a booking is active."
                                            }
                                            ctaLabel={hasDateFilter ? "Clear Filters" : undefined}
                                            onCtaClick={hasDateFilter ? clearFilters : undefined}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && items.map((item) => (
                                <tr key={item.inventoryId} className="hover:bg-slate-50 transition-colors">
                                    <TD className={columnWidths.warehouse}>
                                        <span
                                            title={item.warehouse.name}
                                            className="block font-medium text-slate-800 truncate max-w-[13rem]"
                                        >
                                            {item.warehouse.name}
                                        </span>
                                        <span
                                            title={item.warehouse.location}
                                            className="block text-xs text-slate-400 truncate max-w-[13rem] mt-0.5"
                                        >
                                            {item.warehouse.location}
                                        </span>
                                    </TD>
                                    <TD className={columnWidths.storageType} >
                                        <span
                                            title={item.bookingId || "-"}
                                            className="block text-slate-800 truncate max-w-[10rem]"
                                        >{item.bookingId || "—"}</span>
                                    </TD>
                                    <TD className={columnWidths.storageType}>
                                        {storageLabel(item.storageType)}
                                    </TD>
                                    <TD className={columnWidths.pallets}>
                                        <span className="font-medium text-slate-800">{item.storedPallets}</span>
                                        <span className="text-slate-400"> / {item.allocatedPallets}</span>
                                    </TD>
                                    <TD className={`${columnWidths.bookingPeriod} whitespace-nowrap`}>
                                        {formatDate(item.bookingPeriod.startDate)}
                                        <span className="text-slate-400 mx-1.5">→</span>
                                        {formatDate(item.bookingPeriod.endDate)}
                                    </TD>
                                    <TD className={`${columnWidths.status}`}>
                                        <StatusBadge status={calculateStockStatus(item)} config={INVENTORY_STATUS_CONFIG} />
                                    </TD>
                                    <TD className={`${columnWidths.actions} text-right`}>
                                        <Link
                                            href={`/customer/inventory/${item.inventoryId}`}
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

const InventoryView_Customer = () => {
    const [page, setPage] = useState(1);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    const { data, isLoading, error } = useInventory({
        page,
        limit: LIMIT,
        userType: "buyer",
        startDate: fromDate || undefined,
        endDate: toDate || undefined,
    });


    if (isLoading) return <MainViewSkeleton actionCount={1} tableRows={LIMIT} />;

    const items = data?.items ?? [];
    const meta: InventoryMeta | null = data
        ? {
            total: data.total,
            page: data.page,
            limit: data.limit,
            totalPages: data.totalPages,
            totalUnitsStored: data.totalUnitsStored,
            totalWarehouses: data.totalWarehouses,
            expiringBatchesCount: data.expiringBatchesCount,
        }
        : null;
    const errorMessage = error
        ? (error as { message?: string }).message ?? "Failed to load inventory"
        : null;

    return (
        <div className="flex flex-col gap-6 w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Inventory</h1>
                    <p className="text-gray-500">Real-time view of stored goods</p>
                </div>
                <button className="bg-[#0a6847] hover:bg-[#085036] text-white rounded-lg px-6 py-3 text-base font-medium shadow-sm transition-all hover:shadow-md flex items-center justify-center">
                    Create Inbound Request <ArrowUpRight className="ml-2 w-5 h-5" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Total Bookings"
                    value={meta ? meta.total.toLocaleString() : "—"}
                />
                <StatsCard
                    title="Total Warehouses"
                    value={meta?.totalWarehouses != null ? String(meta.totalWarehouses) : "—"}
                />
                <StatsCard
                    title="Low Stock Alerts"
                    value={meta?.totalUnitsStored != null ? String(meta.totalUnitsStored) : "—"}
                />
                <StatsCard
                    title="Expiring Batches"
                    value={meta?.expiringBatchesCount != null ? String(meta.expiringBatchesCount) : "—"}
                />
            </div>

            <Table_InventoryByLocation
                items={items}
                meta={meta}
                loading={isLoading}
                error={errorMessage}
                page={page}
                setPage={setPage}
                fromDate={fromDate}
                toDate={toDate}
                onFromDateChange={setFromDate}
                onToDateChange={setToDate}
                limit={LIMIT}
            />
        </div>
    );
};

export default InventoryView_Customer;
