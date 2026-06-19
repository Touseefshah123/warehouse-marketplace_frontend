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
import { useBuyerFinance, useDownloadStatement } from "@/hooks/buyer/buyerFinance.hooks";
import { Invoice, InvoiceStatus } from "@/api/buyer/finance.api";
import { useState, useRef, useEffect } from "react";
import MainViewSkeleton from "@/components/common/MainViewSkeleton";
import PaginationSummary from "@/components/common/PaginationSummary";
import EmptyState from "@/components/use-case/global/EmptyState";
import StatusBadge, { StatusConfigMap } from "@/components/common/badges/StatusBadge";
import { formatDate, formatDateRange } from "@/lib/helpers/format";
import type { ApiError } from "@/api/api-error";

const LIMIT = 10;

const INVOICE_STATUS_CONFIG: StatusConfigMap = {
    [InvoiceStatus.UPCOMING]: { className: "bg-blue-100 text-blue-700", label: "Upcoming" },
    [InvoiceStatus.DUE]: { className: "bg-amber-100 text-amber-700", label: "Due" },
    [InvoiceStatus.PAID]: { className: "bg-green-100 text-green-700", label: "Paid" },
    [InvoiceStatus.OVERDUE]: { className: "bg-red-100 text-red-700", label: "Overdue" },
    [InvoiceStatus.FAILED]: { className: "bg-red-100 text-red-700", label: "Failed" },
};

const columnWidths = {
    invoiceId: "w-40",
    warehouse: "w-48",
    billingPeriod: "w-52",
    amount: "w-32",
    paymentMethod: "w-36",
    status: "w-28 text-center",
    frequency: "w-28",
    date: "w-36",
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
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-28" /></td>
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-36" /></td>
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-40" /></td>
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-20" /></td>
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-24" /></td>
                <td className="px-4 py-4"><div className="h-6 bg-slate-200 rounded-full animate-pulse w-16" /></td>
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-16" /></td>
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-20" /></td>
                <td className="px-4 py-4"><div className="h-4 bg-slate-200 rounded animate-pulse w-14 ml-auto" /></td>
            </tr>
        ))}
    </tbody>
);

// ─── Table ────────────────────────────────────────────────────────────────────

interface TableProps {
    invoices: Invoice[];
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
    limit: number;
}

const Table_TransactionHistory = ({
    invoices,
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
    limit,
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
        <div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden bg-white">
            <div className="px-6 py-5">
                <div className="flex flex-row items-center justify-between mb-2.5">
                    <h3 className="text-xl font-bold text-gray-900">Transaction History</h3>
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
                <table className="w-full min-w-[900px]">
                    <thead className="border-b border-slate-100 bg-white">
                        <tr>
                            <TH className={columnWidths.invoiceId}>Invoice ID</TH>
                            <TH className={columnWidths.warehouse}>Warehouse</TH>
                            <TH className={columnWidths.billingPeriod}>Billing period</TH>
                            <TH className={columnWidths.amount}>Amount</TH>
                            <TH className={columnWidths.paymentMethod}>Payment method</TH>
                            <TH className={columnWidths.status}>Status</TH>
                            <TH className={columnWidths.frequency}>Frequency</TH>
                            <TH className={columnWidths.date}>Date</TH>
                            <th className={`px-4 py-3 ${columnWidths.actions}`} />
                        </tr>
                    </thead>
                    {loading && <TableSkeleton rows={limit} />}
                    {!loading && (
                        <tbody className="divide-y divide-slate-100">
                            {error && (
                                <tr>
                                    <td colSpan={9} className="py-10">
                                        <EmptyState
                                            variant="error-empty"
                                            title="Failed to load transactions"
                                            description={error}
                                            ctaLabel="Try Again"
                                            onCtaClick={onRetry}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && invoices.length === 0 && (
                                <tr>
                                    <td colSpan={9} className="py-10">
                                        <EmptyState
                                            variant={hasDateFilter ? "search-empty" : "default"}
                                            title={hasDateFilter ? "No transactions for this period" : "No transactions yet"}
                                            description={
                                                hasDateFilter
                                                    ? "Try adjusting the date range or clear the filter."
                                                    : "Your invoices and payments will appear here."
                                            }
                                            ctaLabel={hasDateFilter ? "Clear Filters" : undefined}
                                            onCtaClick={hasDateFilter ? clearFilters : undefined}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && invoices.map((item) => (
                                <tr key={item.invoiceId} className="hover:bg-slate-50 transition-colors">
                                    <TD className={columnWidths.invoiceId}>
                                        <span
                                            title={item.invoiceNumber}
                                            className="font-medium text-slate-800 truncate block max-w-[9rem]"
                                        >
                                            {item.invoiceNumber}
                                        </span>
                                    </TD>
                                    <TD className={columnWidths.warehouse}>
                                        <span
                                            title={item.warehouse}
                                            className="truncate block max-w-[11rem]"
                                        >
                                            {item.warehouse || "—"}
                                        </span>
                                    </TD>
                                    <TD className={`${columnWidths.billingPeriod} whitespace-nowrap`}>
                                        {formatDateRange(item.billingPeriodStart, item.billingPeriodEnd)}
                                    </TD>
                                    <TD className={columnWidths.amount}>
                                        <span className="font-medium text-slate-800">
                                            SAR {item.amount.toLocaleString()}
                                        </span>
                                    </TD>
                                    <TD className={columnWidths.paymentMethod}>
                                        <span
                                            title={item.paymentMethod || undefined}
                                            className="truncate block max-w-[8rem]"
                                        >
                                            {item.paymentMethod || "—"}
                                        </span>
                                    </TD>
                                    <TD className={columnWidths.status}>
                                        <StatusBadge
                                            status={item.status}
                                            config={INVOICE_STATUS_CONFIG}
                                        />
                                    </TD>
                                    <TD className={columnWidths.frequency}>
                                        {item.frequency
                                            ? item.frequency.charAt(0).toUpperCase() + item.frequency.slice(1).toLowerCase()
                                            : "—"}
                                    </TD>
                                    <TD className={`${columnWidths.date} whitespace-nowrap`}>
                                        {formatDate(item.date)}
                                    </TD>
                                    <TD className={`${columnWidths.actions} text-right`}>
                                        <Link
                                            href={`/customer/finance/${item.invoiceId}`}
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

// ─── Page Component ───────────────────────────────────────────────────────────

const FinanceView_Customer = () => {
    const [page, setPage] = useState(1);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    const { data, isLoading, isFetching, isError, error, refetch } = useBuyerFinance({
        page,
        limit: LIMIT,
        startDate: fromDate || undefined,
        endDate: toDate || undefined,
    });

    const { mutate: downloadStatement, isPending: isDownloading } = useDownloadStatement();

    const handleDownload = () => {
        downloadStatement(undefined, {
            onSuccess: (blob) => {
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `finance-statement-${new Date().toISOString().split("T")[0]}.csv`;
                a.click();
                URL.revokeObjectURL(url);
            },
        });
    };

    if (isLoading) return <MainViewSkeleton actionCount={1} statsCount={4} tableRows={LIMIT} />;

    const stats = data?.stats ?? null;
    const invoices = data?.invoices ?? [];
    const totalPages = data?.totalPages ?? 1;
    const total = data?.total ?? 0;

    return (
        <div className="flex flex-col gap-6 w-full">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Finance</h1>
                    <p className="text-gray-500">Payments, invoices, and transactions</p>
                </div>
                <button
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="bg-[#0a6847] hover:bg-[#085036] text-white rounded-lg px-6 py-3 text-base font-medium shadow-sm transition-all hover:shadow-md flex items-center justify-center disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    {isDownloading ? "Downloading..." : "Download Statement"}
                    <ArrowUpRight className="ml-2 w-5 h-5" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="This Month's Spend"
                    value={stats ? `SAR ${stats.thisMonthSpend.toLocaleString()}` : "—"}
                />
                <StatsCard
                    title="Outstanding Balance"
                    value={stats ? `SAR ${stats.outstandingBalance.toLocaleString()}` : "—"}
                />
                <StatsCard
                    title="Invoices Issued"
                    value={stats ? String(stats.invoicesIssued) : "—"}
                />
                <StatsCard
                    title="Next Billing Date"
                    value={stats?.nextBillingDate ? formatDate(stats.nextBillingDate) : "—"}
                />
            </div>

            <Table_TransactionHistory
                invoices={invoices}
                totalPages={totalPages}
                total={total}
                loading={isFetching}
                error={isError ? ((error as unknown as ApiError)?.message ?? "Failed to load transactions") : null}
                page={page}
                onPageChange={setPage}
                fromDate={fromDate}
                toDate={toDate}
                onFromDateChange={setFromDate}
                onToDateChange={setToDate}
                onRetry={refetch}
                limit={LIMIT}
            />
        </div>
    );
};

export default FinanceView_Customer;
