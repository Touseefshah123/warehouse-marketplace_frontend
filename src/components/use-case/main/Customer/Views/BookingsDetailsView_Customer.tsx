"use client";
import BackButton from "@/components/common/BackButton";
import StyledDivider from "@/components/common/StyledDivider";
import DetailsViewSkeleton from "@/components/common/DetailsViewSkeleton";
import EmptyState from "@/components/use-case/global/EmptyState";
import { formatDate } from "@/lib/helpers/format";
import { Download } from "lucide-react";
import { useRouter } from "next/navigation";
import { useBuyerBookingDetail } from "@/hooks/buyer/buyerBookings.hooks";
import ActivityTimeline from "./ActivityTimeline";
import { downloadBookingContractApi } from "@/api/buyer/booking.api";
import { useState } from "react";

type Props = { bookingId: string };

const InfoRow = ({ label, value }: { label: string; value: string }) => (
    <div className="flex justify-between items-center">
        <span className="text-sm font-semibold text-slate-800">{label}</span>
        <span className="text-sm text-slate-600">{value}</span>
    </div>
);

const statusConfig = (status: string): { label: string; color: string } => {
    switch (status) {
        case "ACTIVE": return { label: "Active", color: "bg-[#0a6847]" };
        case "UPCOMING": return { label: "Upcoming", color: "bg-[#0a6847]" };
        case "CANCELLED": return { label: "Cancelled", color: "bg-[#DC2626]" };
        case "REJECTED": return { label: "Rejected", color: "bg-[#DC2626]" };
        case "COMPLETED": return { label: "Completed", color: "bg-[#6B7280]" };
        default: return { label: status, color: "bg-[#6B7280]" };
    }
};

const BookingsDetailsView_Customer = ({ bookingId }: Props) => {
    const router = useRouter();
    const { data: detail, isLoading, error } = useBuyerBookingDetail(bookingId);
    const [downloading, setDownloading] = useState(false);

    const handleDownload = async () => {
        try {
            setDownloading(true);
            const blob = await downloadBookingContractApi(bookingId);
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `contract-${bookingId}.csv`;
            a.click();
            URL.revokeObjectURL(url);
        } catch (e) {
            console.error("Download failed", e);
        } finally {
            setDownloading(false);
        }
    };

    if (isLoading) return <DetailsViewSkeleton leftCards={3} rightCards={2} />;
    if (error) return (
        <EmptyState
            variant="error-empty"
            title="Couldn't load booking details"
            description={error.message}
        />
    );
    if (!detail) return null;

    const { label: statusLabel, color: statusColor } = statusConfig(detail.status);

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <BackButton onClick={() => router.push("/customer/bookings")} />
                    <h1 className="text-2xl font-bold text-slate-900">Booking Details</h1>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={handleDownload}
                        disabled={downloading}
                        className="flex items-center gap-2 border border-slate-200 bg-white text-slate-700 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-all disabled:opacity-60"
                    >
                        <Download size={14} className="shrink-0" />
                        {downloading ? "Downloading..." : "Download Contract"}
                    </button>
                    <button className="flex items-center gap-2 bg-[#0a6847] text-white px-5 py-3 rounded-lg font-semibold hover:bg-[#085a35] transition-all text-sm">
                        Extend Booking
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col lg:flex-row gap-6 items-start">
                {/* Left Column */}
                <div className="flex-1 space-y-6 w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Contract Overview */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">Contract Overview</h2>
                            <StyledDivider />
                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3">
                                <InfoRow
                                    label="Minimum Duration"
                                    value={`${detail.minimumDuration} month`}
                                />
                                <InfoRow
                                    label="Auto Renewal"
                                    value={detail.autoRenewal ? "Enabled" : "Disabled"}
                                />
                                <InfoRow label="Payment Method" value="—" />
                                <InfoRow
                                    label="Billing Cycle"
                                    value={
                                        detail.billingFrequency
                                            ? detail.billingFrequency.charAt(0) + detail.billingFrequency.slice(1).toLowerCase()
                                            : "—"
                                    }
                                />
                            </div>
                        </div>

                        {/* Capacity Utilization */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">Capacity Utilization</h2>
                            <StyledDivider />
                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3">
                                <InfoRow label="Allocated" value={`${detail.allocated} pallets`} />
                                <InfoRow label="Currently Used" value={`${detail.currentlyUsed} pallets`} />
                                <InfoRow
                                    label="Available Within Booking"
                                    value={`${detail.availableWithinBooking} pallets`}
                                />
                            </div>
                        </div>
                    </div>

                    <ActivityTimeline bookingId={bookingId} />
                </div>

                {/* Right Column — status, warehouse summary, quick stats */}
                <div className="w-full lg:w-[380px] shrink-0 space-y-6">
                    {/* Summary */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Summary</h2>
                        <StyledDivider />
                        <div className="w-full h-[140px] rounded-xl overflow-hidden bg-slate-100 mt-3">
                            {detail.warehouseImages?.[0] ? (
                                <img
                                    src={detail.warehouseImages[0]}
                                    alt="Warehouse"
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">
                                    No image available
                                </div>
                            )}
                        </div>
                        <div className="flex flex-col gap-1 mt-3">
                            <span
                                className="text-sm font-bold text-[#0a6847] leading-5 truncate"
                                title={detail.warehouseName ?? detail.warehouseLocation}
                            >
                                {detail.warehouseName ?? detail.warehouseLocation}
                            </span>
                            <div className="flex items-center gap-1">
                                <span className="text-yellow-400 text-sm">★★★★½</span>
                                <span className="text-sm text-slate-600">4.5 (24)</span>
                            </div>
                        </div>
                        <div className="space-y-3 text-sm mt-3">
                            <InfoRow label="Storage Type" value={detail.storageType || "—"} />
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-semibold text-slate-800">Status</span>
                                <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium text-white ${statusColor}`}>
                                    {statusLabel}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Quick Stats</h2>
                        <StyledDivider />
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3">
                            <InfoRow label="Capacity" value={`${detail.capacity} pallets`} />
                            <InfoRow
                                label="Monthly Cost"
                                value={`SAR ${detail.monthlyCost.toLocaleString()}`}
                            />
                            <InfoRow label="Start Date" value={formatDate(detail.startDate)} />
                            <InfoRow label="End Date" value={formatDate(detail.endDate)} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingsDetailsView_Customer;
