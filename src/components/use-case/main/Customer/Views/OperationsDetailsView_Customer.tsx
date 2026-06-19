"use client";

import BackButton from "@/components/common/BackButton";
import DetailsViewSkeleton from "@/components/common/DetailsViewSkeleton";
import EmptyState from "@/components/use-case/global/EmptyState";
import StyledDivider from "@/components/common/StyledDivider";
import { useRouter, useParams } from "next/navigation";
import { useBuyerHandlingRequest, useCompleteBuyerHandlingRequest } from "@/hooks/handlingRequests";
import { formatDate, formatDateTime } from "@/lib/helpers/format";
import StatusBadge, { type StatusConfigMap } from "@/components/common/badges/StatusBadge";

const BUYER_HANDLING_REQUEST_STATUS_CONFIG: StatusConfigMap = {
    PENDING:     { className: "bg-orange-100 text-orange-700", label: "Pending",     description: "Submitted and awaiting warehouse confirmation" },
    ACCEPTED:    { className: "bg-slate-100 text-slate-600",   label: "Accepted",    description: "Warehouse has accepted your request" },
    IN_PROGRESS: { className: "bg-blue-100 text-blue-700",     label: "In Progress", description: "Warehouse is currently processing your request" },
    READY:       { className: "bg-green-100 text-green-700",   label: "Ready",       description: "Your goods are ready for pickup" },
    REJECTED:    { className: "bg-red-100 text-red-700",       label: "Rejected",    description: "Warehouse declined your request" },
    COMPLETED:   { className: "bg-[#0a6847]/85 text-white",    label: "Completed",   description: "Your request has been successfully completed" },
    CANCELLED:   { className: "bg-slate-100 text-slate-500",   label: "Cancelled",   description: "Request was cancelled" },
};

const OperationsDetailsView_Customer = () => {
    const router = useRouter();
    const params = useParams();
    const id = params.operationId as string;

    const { data: req, isLoading, isError, error, refetch } = useBuyerHandlingRequest(id);
    const { mutate: completeRequest, isPending: isCompleting } = useCompleteBuyerHandlingRequest();

    if (isLoading) return <DetailsViewSkeleton leftCards={3} rightCards={2} />;
    if (isError || !req) return (
        <EmptyState
            variant="error-empty"
            title="Couldn't load request details"
            description={error?.message ?? "Failed to load request details"}
            ctaLabel="Retry"
            onCtaClick={refetch}
        />
    );

    const shipmentInfo = [
        { label: "Pallets", value: `${req.numberOfPallets}` },
        ...(req.estimatedWeightKg != null ? [{ label: "Est. Weight", value: `${req.estimatedWeightKg} kg` }] : []),
        ...(req.estimatedVolumeM3 != null ? [{ label: "Est. Volume", value: `${req.estimatedVolumeM3} m³` }] : []),
        { label: "Fragile", value: req.isFragile ? "Yes" : "No" },
        { label: "Hazardous", value: req.isHazardous ? "Yes" : "No" },
        { label: "Liftgate Required", value: req.liftgateRequired ? "Yes" : "No" },
        { label: "Special Instructions", value: req.specialInstructions ?? "None" },
    ];

    const scheduleInfo = [
        { label: "Arrival / Ready Date", value: formatDate(req.arrivalOrReadyDate) },
        { label: "Expected Time", value: req.expectedTime ?? "—" },
        { label: "Temperature Req.", value: req.temperatureRequirement ?? "None" },
    ];

    const timelineEvents = [
        req.completedAt  && { date: formatDateTime(req.completedAt),  status: "Completed" },
        req.readyAt      && { date: formatDateTime(req.readyAt),       status: req.type === "OUTBOUND" ? "Ready for Collection" : "Ready" },
        req.rejectedAt   && { date: formatDateTime(req.rejectedAt),    status: `Rejected${req.rejectionReason ? `: ${req.rejectionReason}` : ""}` },
        req.approvedAt   && { date: formatDateTime(req.approvedAt),    status: "Accepted by Warehouse" },
        { date: formatDateTime(req.createdAt), status: "Request Submitted" },
    ].filter(Boolean) as { date: string; status: string }[];

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <BackButton onClick={() => router.back()} />
                    <h1 className="text-2xl font-bold text-slate-900">Shipment Request Details</h1>
                </div>
                {req.type === "OUTBOUND" && req.status === "READY" && (
                    <button
                        onClick={() => completeRequest(id)}
                        disabled={isCompleting}
                        className="flex items-center gap-2 bg-[#0a6847] text-white px-5 py-3 rounded-lg font-semibold hover:bg-[#085a35] transition-all disabled:opacity-60"
                    >
                        {isCompleting ? "Marking…" : "Mark as Completed"}
                    </button>
                )}
            </div>

            {/* Main Content */}
            <div className="flex flex-col lg:flex-row gap-6 items-start">
                {/* Left Column */}
                <div className="flex-1 space-y-6 w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Shipment Information */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">Shipment Information</h2>
                            <StyledDivider />
                            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl space-y-3 text-sm mt-3">
                                {shipmentInfo.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-center">
                                        <span className="font-semibold text-slate-800 whitespace-nowrap">{item.label}</span>
                                        <span className="text-slate-600 text-right">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Schedule */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">Schedule</h2>
                            <StyledDivider />
                            <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl space-y-3 text-sm mt-3">
                                {scheduleInfo.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-center">
                                        <span className="font-semibold text-slate-800 whitespace-nowrap">{item.label}</span>
                                        <span className="text-slate-600 text-right">{item.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Timeline</h2>
                        <StyledDivider />
                        <div className="relative pl-[160px] mt-6">
                            <div className="absolute left-[151px] top-3 bottom-0 w-[2px] bg-slate-200" />
                            {timelineEvents.map((event, idx) => (
                                <div key={idx} className="relative flex items-center mb-6">
                                    <div className="absolute -left-[160px] text-sm font-semibold text-slate-800 w-[140px] text-right">
                                        {event.date}
                                    </div>
                                    <div className="absolute -left-[15px] w-4 h-4 rounded-lg bg-[#0a6847] border-[3px] border-white ring-1 ring-slate-200 shadow-sm z-10" />
                                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 w-full ml-4">
                                        <p className="text-sm font-bold text-slate-800">{event.status}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column — summary, quick info */}
                <div className="w-full lg:w-[380px] shrink-0 space-y-6">
                    {/* Summary */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Summary</h2>
                        <StyledDivider />
                        <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl space-y-3 text-sm mt-3">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800 whitespace-nowrap">Reference ID</span>
                                <span className="text-slate-600 truncate max-w-[60%] text-right" title={req.referenceId}>
                                    {req.referenceId}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Type</span>
                                <span className="text-slate-600">{req.type === "INBOUND" ? "Inbound" : "Outbound"}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Warehouse</span>
                                <span className="text-slate-600 truncate max-w-[60%] text-right" title={req.warehouse?.name ?? undefined}>
                                    {req.warehouse?.name ?? "—"}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Status</span>
                                <StatusBadge status={req.status} config={BUYER_HANDLING_REQUEST_STATUS_CONFIG} />
                            </div>
                        </div>
                    </div>

                    {/* Quick Info */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Quick Info</h2>
                        <StyledDivider />
                        <div className="bg-slate-50 border border-slate-100 p-4 rounded-xl space-y-3 text-sm mt-3">
                            <div className="flex justify-between items-start">
                                <span className="font-semibold text-slate-800 whitespace-nowrap shrink-0">Booking Reference ID</span>
                                <span className="text-slate-600 truncate max-w-[60%] text-right" title={req.bookingReferenceId ?? undefined}>
                                    {req.bookingReferenceId ?? "—"}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Submitted</span>
                                <span className="text-slate-600">{formatDateTime(req.createdAt)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OperationsDetailsView_Customer;
