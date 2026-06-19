"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import StatsCard from "@/components/common/StatsCard";
import StyledDivider from "@/components/common/StyledDivider";
import EmptyState from "@/components/use-case/global/EmptyState";
import ConfirmDialog from "@/components/use-case/global/ConfirmDialog";
import StatusBadge, { HANDLING_REQUEST_STATUS_CONFIG } from "@/components/common/badges/StatusBadge";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/helpers/format";
import type { ApiError } from "@/api/api-error";
import type { HandlingRequestData } from "@/api/seller(warehouse)/operations.api";
import MainViewSkeleton from "@/components/common/MainViewSkeleton";
import PaginationSummary from "@/components/common/PaginationSummary";
import {
    useAcceptHandlingRequest,
    useCompleteHandlingRequest,
    useMarkHandlingRequestInProgress,
    useMarkHandlingRequestReady,
    useRejectHandlingRequest,
    useSellerHandlingRequests,
    useSellerHandlingRequestsStats,
} from "@/hooks/handlingRequests";

const PAGE_SIZE = 10;

// ─── Row action button styles ──────────────────────────────────────────────────

const SELLER_OPS_ACTION_BTN_CONFIG = {
    base: "py-2 px-4 rounded font-normal text-xs",
    // accept: "bg-slate-100 hover:bg-slate-200 text-slate-600",
    reject: "bg-red-100 hover:bg-red-200 text-red-700",
    // markReceived: "bg-blue-100 hover:bg-blue-200 text-blue-700",
    // markInProgress: "bg-blue-100 hover:bg-blue-200 text-blue-700",
    // markReady: "bg-green-100 hover:bg-green-200 text-green-700",
    accept: "bg-green-100 hover:bg-green-200 text-green-700",
    markReceived: "bg-slate-100 hover:bg-slate-200 text-slate-600",
    markInProgress: "bg-slate-100 hover:bg-slate-200 text-slate-600",
    markReady: "bg-slate-100 hover:bg-slate-200 text-slate-600",

    markCompleted: "bg-slate-100 hover:bg-slate-200 text-slate-600",
} as const;

type SellerOpsActionBtn = Exclude<keyof typeof SELLER_OPS_ACTION_BTN_CONFIG, "base">;

const sellerOpsActionBtnClass = (button: SellerOpsActionBtn) =>
    cn(SELLER_OPS_ACTION_BTN_CONFIG.base, SELLER_OPS_ACTION_BTN_CONFIG[button]);

// ─── Column widths (tables.md Rule 9) ──────────────────────────────────────────

const columnWidths = {
    referenceId: "w-40",
    customer: "w-56",
    type: "w-28",
    date: "w-36",
    status: "w-28",
    actions: "w-56",
};

// ─── Table Header Cell ─────────────────────────────────────────────────────────

const TH = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <th className={`px-4 py-3 text-left text-sm font-semibold text-[#0a6847] whitespace-nowrap ${className}`}>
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
    <td className={`px-4 py-4 text-sm text-slate-700 ${className}`}>
        {children}
    </td>
);

const TableSkeleton = () => (
    <tbody className="divide-y divide-slate-100">
        {Array.from({ length: PAGE_SIZE }).map((_, i) => (
            <tr key={i}>
                {Array.from({ length: 6 }).map((__, j) => (
                    <td key={j} className="px-4 py-4">
                        <div className="h-4 bg-slate-200 rounded animate-pulse" style={{ width: j === 0 ? "8rem" : j === 5 ? "5rem" : "6rem" }} />
                    </td>
                ))}
            </tr>
        ))}
    </tbody>
);

const Table_HandlingRequestsQueue = ({
    tableData,
    isLoading,
    error,
    page,
    totalPages,
    total,
    onPageChange,
    onAccept,
    onReject,
    onInProgress,
    onReady,
    onComplete,
}: {
    tableData?: HandlingRequestData[];
    isLoading: boolean;
    error: ApiError | null;
    page: number;
    totalPages: number;
    total: number;
    onPageChange: (page: number) => void;
    onAccept: (id: string) => void;
    onReject: (id: string) => void;
    onInProgress: (id: string) => void;
    onReady: (id: string) => void;
    onComplete: (id: string) => void;
}) => {
    const renderActions = (item: HandlingRequestData) => {
        if (item.status === "PENDING") {
            return (
                <div className="flex items-center justify-center gap-2">
                    <button
                        onClick={() => onAccept(item.id)}
                        title="Approve this handling request"
                        className={sellerOpsActionBtnClass("accept")}
                    >
                        Accept
                    </button>
                    <button
                        onClick={() => onReject(item.id)}
                        title="Decline this handling request"
                        className={sellerOpsActionBtnClass("reject")}
                    >
                        Reject
                    </button>
                </div>
            );
        }

        if (item.status === "REJECTED") {
            return (
                <span className="text-slate-500 text-xs cursor-default" title={item.rejectionReason || "Request was declined without mentioning any reason"}>
                    Declined Reason
                </span>
            );
        }

        if (item.type === "INBOUND") {
            if (item.status === "COMPLETED") {
                return <span className="text-[#0a6847] text-xs cursor-default">Confirmed by Warehouse</span>;
            }
            if (item.status === "ACCEPTED") {
                return (
                    <button
                        onClick={() => onInProgress(item.id)}
                        title="Confirm goods have arrived at the warehouse"
                        className={sellerOpsActionBtnClass("markReceived")}
                    >
                        Mark as Received
                    </button>
                );
            }
            if (item.status === "IN_PROGRESS") {
                return (
                    <button
                        onClick={() => onComplete(item.id)}
                        title="Mark putaway as complete and close the request"
                        className={sellerOpsActionBtnClass("markCompleted")}
                    >
                        Mark as Completed
                    </button>
                );
            }
        }

        if (item.type === "OUTBOUND") {
            if (item.status === "COMPLETED") {
                return <span className="text-[#0a6847] text-xs cursor-default">Confirmed by Customer</span>;
            }
            if (item.status === "ACCEPTED") {
                return (
                    <button
                        onClick={() => onInProgress(item.id)}
                        title="Start picking and packing for this order"
                        className={sellerOpsActionBtnClass("markInProgress")}
                    >
                        Mark as In Progress
                    </button>
                );
            }
            if (item.status === "IN_PROGRESS") {
                return (
                    <button
                        onClick={() => onReady(item.id)}
                        title="Mark goods as packed and ready for pickup"
                        className={sellerOpsActionBtnClass("markReady")}
                    >
                        Mark as Ready
                    </button>
                );
            }
            if (item.status === "READY") {
                return <span className="text-slate-500 text-xs italic">Waiting customer pick up</span>;
            }
        }

        return null;
    };

    const isLastPage = page >= totalPages;

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mt-6">
            <div className="px-6 py-5">
                <div className="flex justify-between items-center mb-2.5">
                    <h2 className="text-xl font-bold text-slate-900">
                        Handling Requests Queue
                    </h2>
                    <div className="flex items-center gap-3 text-[#0a6847]">
                        <PaginationSummary page={page} limit={PAGE_SIZE} total={total} className="mr-1" />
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
                <table className="w-full min-w-[720px]">
                    <thead className="border-b border-slate-100 bg-white">
                        <tr>
                            <TH className={columnWidths.referenceId}>Reference ID</TH>
                            <TH className={columnWidths.customer}>Customer</TH>
                            <TH className={columnWidths.type}>Type</TH>
                            <TH className={columnWidths.date}>Scheduled Date</TH>
                            <TH className={`${columnWidths.status} text-center`}>Status</TH>
                            <TH className={`${columnWidths.actions} text-center`}>Actions</TH>
                        </tr>
                    </thead>
                    {isLoading && <TableSkeleton />}
                    {!isLoading && (
                        <tbody className="divide-y divide-slate-100">
                            {error && (
                                <tr>
                                    <td colSpan={6} className="py-10">
                                        <EmptyState
                                            variant="error-empty"
                                            title="Failed to load requests"
                                            description={error.message || "Something went wrong. Please try again."}
                                            ctaLabel="Try Again"
                                            onCtaClick={() => onPageChange(page)}
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && tableData?.length === 0 && page === 1 && (
                                <tr>
                                    <td colSpan={6} className="py-10">
                                        <EmptyState
                                            variant="no-bookings"
                                            title="No handling requests"
                                            description="There are no handling requests in the queue right now."
                                        />
                                    </td>
                                </tr>
                            )}
                            {!error && tableData?.length === 0 && page > 1 && (
                                <tr>
                                    <td colSpan={6} className="py-10">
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
                                <tr
                                    key={item.id}
                                    className="hover:bg-slate-50 transition-colors"
                                >
                                    <TD>
                                        <div className="max-w-[14rem]">
                                            <span
                                                title={`HR Reference ID: ${item.referenceId}`}
                                                className="block font-medium text-slate-800 truncate"
                                            >
                                                {item.referenceId}
                                            </span>
                                            <span
                                                title={`Booking Reference ID: ${item.bookingReferenceId}`}
                                                className="block text-xs text-slate-400 truncate mt-0.5"
                                            >
                                                {item.bookingReferenceId}
                                            </span>
                                        </div>
                                    </TD>
                                    <TD className={columnWidths.customer}>
                                        <span className="block truncate" title={item.customerName ?? "—"}>
                                            {item.customerName ?? "—"}
                                        </span>
                                    </TD>
                                    <TD className={columnWidths.type}>{item.type}</TD>
                                    <TD className={columnWidths.date}>
                                        <span title={item.type === "INBOUND" ? "Expected arrival date" : "Ready-by date"}>
                                            {formatDate(item.arrivalOrReadyDate)}
                                        </span>
                                    </TD>
                                    <TD className={`${columnWidths.status} text-center`}>
                                        <StatusBadge status={item.status} config={HANDLING_REQUEST_STATUS_CONFIG} />
                                    </TD>
                                    <TD className={`${columnWidths.actions} text-center`}>{renderActions(item)}</TD>
                                </tr>
                            ))}
                        </tbody>
                    )}
                </table>
            </div>
        </div>
    );
};

interface PendingAction {
    title: string;
    description: string;
    confirmLabel: string;
    destructive?: boolean;
    withReason?: boolean;
    run: (reason?: string) => void;
}

const OperationsView_Business = () => {
    const [page, setPage] = useState(1);
    const [pending, setPending] = useState<PendingAction | null>(null);

    const { data, isLoading, error } = useSellerHandlingRequests({ page, limit: PAGE_SIZE });
    const { data: stats } = useSellerHandlingRequestsStats();

    const acceptMutation = useAcceptHandlingRequest();
    const rejectMutation = useRejectHandlingRequest();
    const inProgressMutation = useMarkHandlingRequestInProgress();
    const readyMutation = useMarkHandlingRequestReady();
    const completeMutation = useCompleteHandlingRequest();

    const isMutating =
        acceptMutation.isPending ||
        rejectMutation.isPending ||
        inProgressMutation.isPending ||
        readyMutation.isPending ||
        completeMutation.isPending;

    const totalPages = Math.max(1, Math.ceil((data?.total ?? 0) / (data?.limit ?? PAGE_SIZE)));


    if (isLoading) return <MainViewSkeleton actionCount={0} tableRows={PAGE_SIZE} />;

    // ─── Actions (open a confirmation dialog instead of native confirm/prompt) ──

    const handleAccept = (id: string) =>
        setPending({
            title: "Accept handling request?",
            description: "The customer will be notified that their request has been approved.",
            confirmLabel: "Accept",
            run: () => acceptMutation.mutate(id),
        });

    const handleReject = (id: string) =>
        setPending({
            title: "Reject handling request?",
            description: "Let the customer know why this request is being declined.",
            confirmLabel: "Reject",
            destructive: true,
            withReason: true,
            run: (reason) => rejectMutation.mutate({ id, reason: reason ?? "" }),
        });

    const handleInProgress = (id: string) =>
        setPending({
            title: "Update handling request?",
            description: "Confirm that this request has moved into processing.",
            confirmLabel: "Confirm",
            run: () => inProgressMutation.mutate(id),
        });

    const handleReady = (id: string) =>
        setPending({
            title: "Mark as ready for pickup?",
            description: "The customer will be notified that their goods are ready.",
            confirmLabel: "Mark as Ready",
            run: () => readyMutation.mutate(id),
        });

    const handleComplete = (id: string) =>
        setPending({
            title: "Complete handling request?",
            description: "This closes the request and cannot be undone.",
            confirmLabel: "Mark as Completed",
            run: () => completeMutation.mutate(id),
        });

    const handleConfirm = (reason?: string) => {
        pending?.run(reason);
        setPending(null);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900 leading-tight">
                    Operations
                </h1>
                <p className="text-slate-500 mt-1">
                    Control inbound and outbound workflow
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard title="Inbound Queue" value={stats?.inboundQueue ?? "—"} />
                <StatsCard title="Outbound Queue" value={stats?.outboundQueue ?? "—"} />
                <StatsCard title="Total Inbound" value={stats?.totalInbound ?? "—"} />
                <StatsCard title="Total Outbound" value={stats?.totalOutbound ?? "—"} />
            </div>

            {/* Table for handling requests queue (inbound + outbound) */}
            <Table_HandlingRequestsQueue
                tableData={data?.data}
                isLoading={isLoading}
                error={error}
                page={page}
                totalPages={totalPages}
                total={data?.total ?? 0}
                onPageChange={setPage}
                onAccept={handleAccept}
                onReject={handleReject}
                onInProgress={handleInProgress}
                onReady={handleReady}
                onComplete={handleComplete}
            />

            <ConfirmDialog
                open={pending !== null}
                onOpenChange={(open) => {
                    if (!open) setPending(null);
                }}
                title={pending?.title ?? ""}
                description={pending?.description}
                confirmLabel={pending?.confirmLabel}
                destructive={pending?.destructive}
                withReason={pending?.withReason}
                reasonRequired={pending?.withReason}
                reasonLabel="Rejection reason"
                reasonPlaceholder="Explain why this request is being rejected…"
                loading={isMutating}
                onConfirm={handleConfirm}
            />
        </div>
    );
};

export default OperationsView_Business;
