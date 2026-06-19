"use client"

import Link from 'next/link';
import { useRef, useState, useEffect } from 'react';
import { ArrowUpRight, Calendar, ChevronLeft, ChevronRight, ArrowRight, X } from 'lucide-react';

// ─── UI Components ─────────────────────────────────────────────────────────
import StatusBadge, { StatusConfigMap } from '@/components/common/badges/StatusBadge';
import StatsCard from '@/components/common/StatsCard';
import StyledDivider from '@/components/common/StyledDivider';
import EmptyState from '@/components/use-case/global/EmptyState';
import MainViewSkeleton from '@/components/common/MainViewSkeleton';
import PaginationSummary from '@/components/common/PaginationSummary';

// ─── Data & Hooks ──────────────────────────────────────────────────────────
import { useBuyerHandlingRequests } from '@/hooks/handlingRequests';
import { HandlingRequestData } from '@/api/buyer/operations.api';

const BUYER_HANDLING_REQUEST_STATUS_CONFIG: StatusConfigMap = {
    PENDING: { className: "bg-orange-100 text-orange-700", label: "Pending", description: "Submitted and awaiting warehouse confirmation" },
    ACCEPTED: { className: "bg-slate-100 text-slate-600", label: "Accepted", description: "Warehouse has accepted your request" },
    IN_PROGRESS: { className: "bg-blue-100 text-blue-700", label: "In Progress", description: "Warehouse is currently processing your request" },
    READY: { className: "bg-green-100 text-green-700", label: "Ready", description: "Your goods are ready for pickup" },
    REJECTED: { className: "bg-red-100 text-red-700", label: "Rejected", description: "Warehouse declined your request" },
    COMPLETED: { className: "bg-[#0a6847]/85 text-white", label: "Completed", description: "Your request has been successfully completed" },
    CANCELLED: { className: "bg-slate-100 text-slate-500", label: "Cancelled", description: "Request was cancelled" },
};

// ─── Table Helpers ─────────────────────────────────────────────────────────────

const TH = ({ children }: { children: React.ReactNode }) => (
    <th className="px-4 py-3 text-left text-sm font-semibold text-[#0a6847] whitespace-nowrap">
        {children}
    </th>
);

const TD = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <td className={`px-4 py-4 text-sm text-slate-700 ${className}`}>
        {children}
    </td>
);

const TableSkeleton = () => (
    <tbody className="divide-y divide-slate-100">
        {Array.from({ length: 5 }).map((_, i) => (
            <tr key={i}>
                {Array.from({ length: 7 }).map((__, j) => (
                    <td key={j} className="px-4 py-4">
                        <div className="h-4 bg-slate-200 rounded animate-pulse" style={{ width: j === 0 ? "9rem" : j === 2 ? "8rem" : "6rem" }} />
                    </td>
                ))}
            </tr>
        ))}
    </tbody>
);

// ─── Handling Requests Table ───────────────────────────────────────────────────

const Table_HandlingRequests = ({
    tableData,
    isLoading,
    error,
    page,
    totalPages,
    total,
    limit,
    onPageChange,
    fromDate,
    toDate,
    onFromDateChange,
    onToDateChange,
}: {
    tableData: HandlingRequestData[] | undefined;
    isLoading: boolean;
    error: Error | null;
    page: number;
    totalPages: number;
    total: number;
    limit: number;
    onPageChange: (page: number) => void;
    fromDate: string;
    toDate: string;
    onFromDateChange: (date: string) => void;
    onToDateChange: (date: string) => void;
}) => {
    const [showDatePicker, setShowDatePicker] = useState(false);
    const datePickerRef = useRef<HTMLDivElement>(null);
    const isLastPage = page >= totalPages;
    const hasDateFilter = fromDate || toDate;

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (datePickerRef.current && !datePickerRef.current.contains(e.target as Node)) {
                setShowDatePicker(false);
            }
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-5">
                <div className="flex justify-between items-center mb-2.5">
                    <h2 className="text-xl font-bold text-slate-900">Handling Requests</h2>
                    <div className="flex items-center gap-3 text-[#0a6847]">
                        {/* Date filter icon */}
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
                                                onClick={() => { onFromDateChange(""); onToDateChange(""); onPageChange(1); }}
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
                        <PaginationSummary page={page} limit={limit} total={total} className="mr-1" />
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
                <table className="w-full">
                    <thead className="border-b border-slate-100 bg-white">
                        <tr>
                            <TH>HR ID against Booking ID</TH>
                            {/* <TH>Booking</TH> */}
                            <TH>Warehouse</TH>
                            <TH>Type</TH>
                            <TH>Pallets</TH>
                            <TH>Arrival / Ready Date</TH>
                            <TH>Status</TH>
                            <th className="px-4 py-3" />
                        </tr>
                    </thead>
                    {isLoading && <TableSkeleton />}
                    {!isLoading && (
                        <tbody className="divide-y divide-slate-100">
                            {error && (
                                <tr>
                                    <td colSpan={7} className="py-10">
                                        <EmptyState
                                            variant="error-empty"
                                            title="Failed to load requests"
                                            description={error?.message || "Something went wrong. Please try again."}
                                            ctaLabel="Try Again"
                                            onCtaClick={() => onPageChange(page)}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && tableData?.length === 0 && page === 1 && (
                                <tr>
                                    <td colSpan={7} className="py-10">
                                        <EmptyState
                                            variant="no-bookings"
                                            title="No handling requests"
                                            description="You haven't submitted any handling requests yet."
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && tableData?.length === 0 && page > 1 && (
                                <tr>
                                    <td colSpan={7} className="py-10">
                                        <EmptyState
                                            variant="default"
                                            title="No more requests"
                                            description="You've reached the end of the list."
                                            ctaLabel="Go Back"
                                            onCtaClick={() => onPageChange(page - 1)}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && tableData?.map((item) => (
                                <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                    <TD>
                                        {/* <span className="font-medium text-slate-800">{item.referenceId}</span> */}
                                        <div className="max-w-[14rem]">
                                            <span
                                                title={`HR Reference ID : ${item.referenceId}`}
                                                className="block font-medium text-slate-800 truncate"
                                            >
                                                {item.referenceId}
                                            </span>
                                            <span
                                                title={`Booking Reference ID : ${item.bookingReferenceId}`}
                                                className="block text-xs text-slate-400 truncate mt-0.5"
                                            >
                                                {item.bookingReferenceId}
                                            </span>
                                        </div>
                                    </TD>
                                    {/* <TD>
                                        <span title={item.bookingReferenceId} className="block max-w-[10rem] truncate">
                                            {item.bookingReferenceId ?? "—"}
                                        </span>
                                    </TD> */}
                                    <TD>
                                        {item.warehouse ? (
                                            <div className="max-w-[14rem]">
                                                <span
                                                    title={item.warehouse.name}
                                                    className="block font-medium text-slate-800 truncate"
                                                >
                                                    {item.warehouse.name}
                                                </span>
                                                <span
                                                    title={item.warehouse.location}
                                                    className="block text-xs text-slate-400 truncate mt-0.5"
                                                >
                                                    {item.warehouse.location}
                                                </span>
                                            </div>
                                        ) : (
                                            <span className="text-slate-400">—</span>
                                        )}
                                    </TD>
                                    <TD>{item.type}</TD>
                                    <TD>{item.numberOfPallets ?? "—"}</TD>
                                    <TD>{item.arrivalOrReadyDate ?? "—"}</TD>
                                    <TD>
                                        <StatusBadge status={item.status} config={BUYER_HANDLING_REQUEST_STATUS_CONFIG} />
                                    </TD>
                                    <TD className="text-right">
                                        <Link
                                            href={`/customer/operations/${item.id}`}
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

const OperationsView_Customer = () => {
    const [page, setPage] = useState(1);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    const { data: handlingRequests, isLoading, error } = useBuyerHandlingRequests({
        page,
        limit: 10,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
    });

    const totalPages = Math.ceil((handlingRequests?.total ?? 0) / (handlingRequests?.limit ?? 10));

    if (isLoading) return <MainViewSkeleton actionCount={1} />;

    return (
        <div className="flex flex-col gap-6 w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Operations</h1>
                    <p className="text-gray-500">Track inbound and outbound activity</p>
                </div>
                <div className='flex gap-2'>
                    <Link
                        href="/customer/operations/shipment-handling-request"
                        className="bg-[#0a6847] hover:bg-[#085036] text-white rounded-lg px-6 py-3 text-base font-medium shadow-sm transition-all hover:shadow-md flex items-center justify-center">
                        Handling Request <ArrowUpRight className="ml-2 w-5 h-5" />
                    </Link>
                    {/* <Link
                        href="/customer/operations/shipment-request"
                        className="bg-[#0a6847] hover:bg-[#085036] text-white rounded-lg px-6 py-3 text-base font-medium shadow-sm transition-all hover:shadow-md flex items-center justify-center">
                        Shipment Request <ArrowUpRight className="ml-2 w-5 h-5" />
                    </Link> */}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard title="Inbound Requests" value="3" />
                <StatsCard title="Outbound Orders" value="5" />
                <StatsCard title="Delayed Shipments" value="1" />
                <StatsCard title="Processing Today" value="4" />
            </div>

            <Table_HandlingRequests
                tableData={handlingRequests?.data}
                isLoading={isLoading}
                error={error as Error | null}
                page={page}
                totalPages={totalPages}
                total={handlingRequests?.total ?? 0}
                limit={handlingRequests?.limit ?? 10}
                onPageChange={setPage}
                fromDate={fromDate}
                toDate={toDate}
                onFromDateChange={setFromDate}
                onToDateChange={setToDate}
            />
        </div>
    );
};

export default OperationsView_Customer
