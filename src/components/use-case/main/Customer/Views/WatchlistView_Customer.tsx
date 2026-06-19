"use client";

import StatsCard from "@/components/common/StatsCard";
import {
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    ArrowRight,
    Calendar,
    X,
} from "lucide-react";
import StyledDivider from "@/components/common/StyledDivider";
import { useWatchlist } from "@/hooks/buyer/buyerWatchlist.hooks";
import { useRef, useState, useEffect } from "react";
import { WatchlistItem } from "@/api/buyer/watchList.api";
import { useRouter } from "next/navigation";
import EmptyState from "@/components/use-case/global/EmptyState";
import MainViewSkeleton from "@/components/common/MainViewSkeleton";
import PaginationSummary from "@/components/common/PaginationSummary";
import { ApiError } from "@/api/api-error";

const LIMIT = 10;

const columnWidths = {
    warehouse: "w-56",
    storageType: "w-28",
    capacity: "w-32",
    price: "w-36",
    availability: "w-28",
    actions: "w-24",
};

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
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-24" /></td>
                <td className="px-4 py-4"><div className="h-6 bg-slate-200 rounded-full animate-pulse w-20" /></td>
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-16 ml-auto" /></td>
            </tr>
        ))}
    </tbody>
);

interface TableProps {
    items: WatchlistItem[];
    totalPages: number;
    total: number;
    loading: boolean;
    error: string | null;
    page: number;
    setPage: (page: number) => void;
    startDate: string;
    endDate: string;
    onStartDateChange: (value: string) => void;
    onEndDateChange: (value: string) => void;
    onRetry: () => void;
    limit: number;
}

const Table_SavedListings = ({
    items,
    totalPages,
    total,
    loading,
    error,
    page,
    setPage,
    startDate,
    endDate,
    onStartDateChange,
    onEndDateChange,
    onRetry,
    limit,
}: TableProps) => {
    const router = useRouter();
    const [showDatePicker, setShowDatePicker] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const hasDateFilter = Boolean(startDate || endDate);
    const isLastPage = page >= totalPages;

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setShowDatePicker(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const clearFilters = () => {
        onStartDateChange("");
        onEndDateChange("");
        setPage(1);
        setShowDatePicker(false);
    };

    return (
        <div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden bg-white">
            <div className="px-6 py-5">
                <div className="flex flex-row items-center justify-between mb-2.5">
                    <h3 className="text-xl font-bold text-gray-900">Saved Listings</h3>
                    <div className="flex items-center gap-3 text-[#0a6847]">
                        {/* Date range filter */}
                        <div ref={dropdownRef} className="relative">
                            <button
                                onClick={() => setShowDatePicker((v) => !v)}
                                title="Filter by saved date"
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
                                        <span className="text-sm font-semibold text-slate-700">Filter by Saved Date</span>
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
                                                value={startDate}
                                                onChange={(e) => { onStartDateChange(e.target.value); setPage(1); }}
                                                className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0a6847]/30 focus:border-[#0a6847] w-full"
                                            />
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <label className="text-xs font-medium text-slate-500">To</label>
                                            <input
                                                type="date"
                                                value={endDate}
                                                min={startDate || undefined}
                                                onChange={(e) => { onEndDateChange(e.target.value); setPage(1); }}
                                                className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0a6847]/30 focus:border-[#0a6847] w-full"
                                            />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Pagination controls */}
                        <PaginationSummary page={page} limit={limit} total={total} className="mr-1" />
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
                <table className="w-full min-w-[620px]">
                    <thead className="border-b border-slate-100 bg-white">
                        <tr>
                            <TH className={columnWidths.warehouse}>Warehouse</TH>
                            <TH className={columnWidths.storageType}>Storage type</TH>
                            <TH className={columnWidths.capacity}>Available capacity</TH>
                            <TH className={columnWidths.price}>Price / month</TH>
                            <TH className={columnWidths.availability}>Availability</TH>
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
                                            title="Failed to load watchlist"
                                            description={error}
                                            ctaLabel="Try Again"
                                            onCtaClick={onRetry}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && items.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="py-10">
                                        <EmptyState
                                            variant={hasDateFilter ? "search-empty" : "default"}
                                            title={hasDateFilter ? "No listings for this period" : "No saved listings yet"}
                                            description={
                                                hasDateFilter
                                                    ? "Try adjusting the date range or clear the filter."
                                                    : "Browse warehouses and save the ones you're interested in."
                                            }
                                            ctaLabel={hasDateFilter ? "Clear Filters" : undefined}
                                            onCtaClick={hasDateFilter ? clearFilters : undefined}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && items.map((item) => (
                                <tr
                                    key={item.id}
                                    onClick={() => router.push(`/warehouse/${item.listingId}`)}
                                    className="hover:bg-slate-50 transition-colors cursor-pointer"
                                >
                                    <TD className={columnWidths.warehouse}>
                                        <span
                                            title={item.warehouse}
                                            className="block font-medium text-slate-800 truncate max-w-[13rem]"
                                        >
                                            {item.warehouse || "—"}
                                        </span>
                                        <span
                                            title={item.location}
                                            className="block text-xs text-slate-400 truncate max-w-[13rem] mt-0.5"
                                        >
                                            {item.location}
                                        </span>
                                    </TD>
                                    <TD className={columnWidths.storageType}>
                                        {item.storageType
                                            ? item.storageType.charAt(0).toUpperCase() + item.storageType.slice(1).toLowerCase()
                                            : "—"}
                                    </TD>
                                    <TD className={columnWidths.capacity}>
                                        {item.availableCapacity ?? "—"}
                                    </TD>
                                    <TD className={columnWidths.price}>
                                        <span className="font-medium text-slate-800">
                                            SAR {(item.pricePerMonth ?? 0).toLocaleString()}
                                        </span>
                                    </TD>
                                    <TD className={columnWidths.availability}>
                                        <span
                                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${item.isAvailable
                                                    ? "bg-[#0a6847] text-white"
                                                    : "bg-gray-200 text-gray-600 border border-gray-300"
                                                }`}
                                        >
                                            {item.isAvailable ? "Available" : "Not Available"}
                                        </span>
                                    </TD>
                                    <TD className={`${columnWidths.actions} text-right`}>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                router.push(`/booking/${item.listingId}`);
                                            }}
                                            className="inline-flex items-center gap-1 text-sm font-bold text-[#0a6847] hover:text-[#085036] transition-colors"
                                        >
                                            Book Now <ArrowRight size={15} />
                                        </button>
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

const WatchlistView_Customer = () => {
    const router = useRouter();
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [page, setPage] = useState(1);

    const { data, isLoading, isFetching, isError, error, refetch } = useWatchlist({
        page,
        limit: LIMIT,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
    });

    if (isLoading) return <MainViewSkeleton actionCount={1} />;

    const items = data?.data ?? [];
    const stats = data?.stats ?? null;
    const totalPages = data?.totalPages ?? 1;
    const total = data?.total ?? 0;

    return (
        <div className="flex flex-col gap-6 w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Watchlist</h1>
                    <p className="text-gray-500">Saved warehouses for later</p>
                </div>
                <button
                    onClick={() => router.push("/search")}
                    className="bg-[#0a6847] hover:bg-[#085036] text-white rounded-lg px-6 py-3 text-base font-medium shadow-sm transition-all hover:shadow-md flex items-center justify-center"
                >
                    Browse Warehouses <ArrowUpRight className="ml-2 w-5 h-5" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatsCard
                    title="Saved Listings"
                    value={stats ? String(stats.savedListings) : "—"}
                />
                <StatsCard
                    title="Price Drops"
                    value={stats ? String(stats.priceDrops) : "—"}
                />
                <StatsCard
                    title="New Availability Alerts"
                    value={stats ? String(stats.newAvailabilityAlerts) : "—"}
                />
            </div>

            <Table_SavedListings
                items={items}
                totalPages={totalPages}
                total={total}
                loading={isFetching}
                error={isError ? ((error as unknown as ApiError)?.message ?? "Failed to load watchlist") : null}
                page={page}
                setPage={setPage}
                startDate={startDate}
                endDate={endDate}
                onStartDateChange={setStartDate}
                onEndDateChange={setEndDate}
                onRetry={refetch}
                limit={LIMIT}
            />
        </div>
    );
};

export default WatchlistView_Customer;
