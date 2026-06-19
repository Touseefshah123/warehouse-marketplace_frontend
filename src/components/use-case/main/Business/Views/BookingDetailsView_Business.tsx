"use client";

import React from "react";
import { ArrowLeft, Star } from "lucide-react";
import LinkComponent from "@/components/common/LinkComponent";
import { Button } from "@/components/ui/button";
import StyledDivider from "@/components/common/StyledDivider";
import {
    getSellerBookingContractDownloadApi,
    terminateSellerBookingApi,
} from "@/api/seller(warehouse)/booking.api";
import {
    useSellerBookingBillingOverview,
    useSellerBookingDetail,
    useSellerBookingTimeline,
} from "@/hooks/seller/sellerBookings.hooks";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import MainViewSkeleton from "@/components/common/MainViewSkeleton";
import DetailsViewSkeleton from "@/components/common/DetailsViewSkeleton";

const statusBadgeStyle = (status: string): string => {
    switch (status) {
        case "ACTIVE":
            return "bg-[#0a6847]";
        case "UPCOMING":
            return "bg-[#0a6847]";
        case "CANCELLED":
            return "bg-[#DC2626]";
        case "REJECTED":
            return "bg-[#DC2626]";
        case "COMPLETED":
            return "bg-[#6B7280]";
        case "PAID":
            return "bg-[#0a6847]";
        case "UNPAID":
            return "bg-[#DC2626]";
        default:
            return "bg-[#6B7280]";
    }
};

const statusLabel = (status: string): string => {
    switch (status) {
        case "ACTIVE":
            return "Active";
        case "UPCOMING":
            return "Upcoming";
        case "CANCELLED":
            return "Cancelled";
        case "REJECTED":
            return "Rejected";
        case "COMPLETED":
            return "Completed";
        default:
            return status;
    }
};

const StatusBadge = ({ status }: { status: string }) => (
    <span
        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-white ${statusBadgeStyle(status)}`}
    >
        {statusLabel(status)}
    </span>
);

const TH = ({ children }: { children: React.ReactNode }) => (
    <th className="px-4 py-3 text-left text-sm font-semibold text-[#0a6847] whitespace-nowrap">
        {children}
    </th>
);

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

function formatDate(isoString: string): string {
    return new Date(isoString).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

const BookingDetailsView_Business = () => {
    const params = useParams();
    const bookingId = params.bookingId as string;

    const {
        data: bookingDetails,
        isLoading: bookingDetailsLoading,
        error: bookingDetailsError,
    } = useSellerBookingDetail(bookingId);

    const {
        data: bookingTimeline,
        isLoading: bookingTimelineLoading,
        error: bookingTimelineError,
    } = useSellerBookingTimeline(bookingId);

    const {
        data: bookingBillingOverview,
        isLoading: bookingBillingOverviewLoading,
        error: bookingBillingOverviewError,
    } = useSellerBookingBillingOverview(bookingId);

    function handleTerminateBooking(bookingId: string) {
        if (!bookingId) return;

        toast.custom(
            (toastId) => (
                <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-5 w-[320px]">
                    <p className="text-sm font-bold text-slate-900 mb-1">Terminate Booking</p>
                    <p className="text-sm text-slate-600 mb-4">Are you sure you want to terminate this booking? This action cannot be undone.</p>
                    <div className="flex justify-end gap-2">
                        <button
                            onClick={() => toast.dismiss(toastId)}
                            className="px-4 py-2 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={async () => {
                                toast.dismiss(toastId);
                                try {
                                    await terminateSellerBookingApi({ bookingId });
                                    toast.success("Booking terminated successfully.");
                                } catch (error) {
                                    toast.error((error as any)?.message || "Failed to terminate booking. Please try again.");
                                }
                            }}
                            className="px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                        >
                            Yes, Terminate
                        </button>
                    </div>
                </div>
            ),
            { duration: Infinity }
        );
    }

    async function handleDownloadBookingContract() {
        if (!bookingId) {
            console.error("Booking ID is required");
            return;
        }

        try {
            const response = await getSellerBookingContractDownloadApi(bookingId);


            if (!response || !response.csv) {
                throw new Error("No CSV data received from server");
            }

            const blob = new Blob([response.csv], {
                type: "text/csv;charset=utf-8;",
            });
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `booking-contract-${bookingId}.csv`;
            document.body.appendChild(link); // Append to body for Firefox compatibility
            link.click();
            document.body.removeChild(link); // Clean up
            URL.revokeObjectURL(url);

        } catch (error) {
            console.error("Failed to download booking contract", error);
        }
    }

    if (bookingDetailsLoading) return <DetailsViewSkeleton showAction={true} leftCards={4} rightCards={2} />

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                    <LinkComponent to="/business/bookings">
                        <button className="text-[#0a6847] hover:bg-[#0a6847]/10 p-2 rounded-full transition-colors flex items-center justify-center">
                            <ArrowLeft size={24} />
                        </button>
                    </LinkComponent>
                    <h1 className="text-2xl font-bold text-slate-900">Booking Details</h1>
                </div>
                <div className="flex items-center gap-4">
                    <Button
                        onClick={handleDownloadBookingContract}
                        variant="outline"
                        className="flex items-center gap-2 border-slate-200 text-slate-700 bg-white hover:bg-slate-50 px-5 py-5 rounded-lg font-semibold transition-all shadow-sm"
                    >
                        Download Contract
                    </Button>
                    <Button
                        className="flex items-center gap-2 bg-[#0a6847] text-white px-5 py-5 rounded-lg font-semibold hover:bg-[#085a35] transition-all shadow-sm"
                        onClick={() => handleTerminateBooking(bookingId)}
                    >
                        Terminate Booking
                    </Button>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="flex flex-col lg:flex-row gap-6 items-start">
                {/* Left Column */}
                <div className="flex-1 space-y-6 w-full">
                    {/* Top row in left column */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Contract Overview */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col h-full">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">
                                Contract Overview
                            </h2>
                            <StyledDivider />

                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3 flex-1">
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">
                                        Start Date
                                    </span>
                                    <span className="text-slate-600">
                                        {bookingDetails?.contractOverview?.startDate
                                            ? formatDate(bookingDetails.contractOverview.startDate)
                                            : "—"}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">End Date</span>
                                    <span className="text-slate-600">
                                        {bookingDetails?.contractOverview?.endDate
                                            ? formatDate(bookingDetails.contractOverview.endDate)
                                            : "—"}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">
                                        Minimum Duration
                                    </span>
                                    <span className="text-slate-600">
                                        {bookingDetails?.contractOverview?.durationMonths} month
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">
                                        Auto Renewal
                                    </span>
                                    <span className="text-slate-600">Disabled</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">
                                        Long-Term Discount Applied
                                    </span>
                                    <span className="text-slate-600">
                                        {bookingDetails?.contractOverview?.longTermDiscountApplied
                                            ? bookingDetails?.contractOverview
                                                ?.longTermDiscountApplied + "%"
                                            : "None"}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Capacity Utilization */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col h-full">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">
                                Capacity Utilization
                            </h2>
                            <StyledDivider />

                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3 flex-1">
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800 w-[140px]">
                                        Total Warehouse Capacity (Dry)
                                    </span>
                                    <span className="text-slate-600 text-right">
                                        {
                                            bookingDetails?.capacityUtilization
                                                ?.totalWarehouseCapacity
                                        }{" "}
                                        pallets
                                    </span>
                                </div>
                                <div className="flex justify-between mt-2 pt-2 border-t border-slate-200/60">
                                    <span className="font-semibold text-slate-800 w-[140px]">
                                        Allocated to This Customer for this booking
                                    </span>
                                    <span className="text-slate-600 text-right">
                                        {bookingDetails?.capacityUtilization?.allocated} pallets
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">
                                        Currently Used
                                    </span>
                                    <span className="text-slate-600">
                                        {bookingDetails?.capacityUtilization?.currentlyUsed} pallets
                                    </span>
                                </div>
                                <div className="flex justify-between mt-2 pt-2 border-t border-slate-200/60">
                                    <span className="font-semibold text-slate-800 w-[140px]">
                                        Available in Booking
                                    </span>
                                    <span className="text-slate-600 text-right">
                                        {
                                            bookingDetails?.capacityUtilization
                                                ?.availableWithinBooking
                                        }{" "}
                                        pallets
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Billing Overview */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">
                            Billing Overview
                        </h2>
                        <StyledDivider />

                        <div className="mt-4 overflow-x-auto">
                            <table className="w-full">
                                <thead className="border-b border-slate-100 bg-white">
                                    <tr>
                                        <TH>Period</TH>
                                        <TH>Invoice</TH>
                                        <TH>Amount</TH>
                                        <TH>Status</TH>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {bookingBillingOverview?.invoices?.map((item, index) => (
                                        <tr
                                            key={index}
                                            className="hover:bg-slate-50 transition-colors"
                                        >
                                            <TD>
                                                <span className="font-medium text-slate-800">
                                                    {formatDate(item.paidAt)}
                                                </span>
                                            </TD>
                                            <TD>{item.invoiceNumber}</TD>
                                            <TD>SAR {item.amount}</TD>
                                            <TD>
                                                <StatusBadge status={item.status || "-"} />
                                            </TD>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Activity Timeline */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">
                            Activity Timeline
                        </h2>
                        <StyledDivider />

                        <div className="mt-6 space-y-6 relative pl-[140px]">
                            {/* Vertical Line */}
                            <div className="absolute left-[131px] top-3 bottom-0 w-[2px] bg-slate-200"></div>

                            {bookingTimeline?.map((item: any, index: number) => {
                                return (
                                    <div key={index} className="relative flex items-center">
                                        <div className="absolute -left-[140px] text-sm font-semibold text-slate-800 w-[100px] text-right">
                                            {formatDate(item?.date)}
                                        </div>
                                        <div className="absolute -left-[15px] w-4 h-4 rounded-lg bg-[#0a6847] border-[3px] border-white ring-1 ring-slate-200 shadow-sm z-10"></div>
                                        <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 w-full ml-4">
                                            <p className="text-sm font-bold text-slate-800">
                                                {item?.event}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="w-full lg:w-[380px] shrink-0 space-y-6">
                    {/* Summary */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Summary</h2>
                        <StyledDivider />

                        <div className="mt-5 mb-5 flex items-center gap-3">
                            <div className="w-14 h-14 rounded-xl border border-slate-200 bg-white shadow-sm flex items-center justify-center p-2 shrink-0">
                                {/* Dummy logo using lucide icon and text */}
                                <div className="flex flex-col items-center">
                                    <span className="text-lg font-bold text-[#0a6847] leading-none">
                                        G
                                    </span>
                                    <span className="text-[6px] font-semibold text-slate-800 leading-tight text-center mt-1">
                                        GULF TRADE VENTURES LLC
                                    </span>
                                </div>
                            </div>
                            <div>
                                <h3 className="text-[17px] font-bold text-[#0a6847] leading-tight">
                                    {bookingDetails?.summary?.warehouseName
                                        ? bookingDetails?.summary?.warehouseName
                                        : "Warehouse Name: N/A"}
                                </h3>
                                <div className="flex items-center gap-1 mt-1">
                                    {[1, 2, 3, 4].map((i) => (
                                        <Star
                                            key={i}
                                            size={14}
                                            className="text-[#f59e0b] fill-[#f59e0b]"
                                        />
                                    ))}
                                    <div className="relative">
                                        <Star size={14} className="text-[#f59e0b]" />
                                        <div className="absolute top-0 left-0 overflow-hidden w-1/2">
                                            <Star
                                                size={14}
                                                className="text-[#f59e0b] fill-[#f59e0b]"
                                            />
                                        </div>
                                    </div>
                                    <span className="text-xs text-slate-600 ml-1 font-medium">
                                        4.5 (24)
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 text-sm mt-4 pt-4 border-t border-slate-100">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">
                                    Storage Type
                                </span>
                                <span className="text-slate-600">
                                    {bookingDetails?.summary?.storageType || "N/A"}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Status</span>
                                <StatusBadge
                                    status={
                                        bookingDetails?.summary?.status ||
                                        bookingDetails?.summary?.displayStatus ||
                                        "N/A"
                                    }
                                />
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">
                            Quick Stats
                        </h2>
                        <StyledDivider />

                        <div className="space-y-6 text-sm mt-5">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Capacity</span>
                                <span className="text-slate-600">
                                    {bookingDetails?.quickStats?.capacity} pallets
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">
                                    Monthly Cost
                                </span>
                                <span className="text-slate-600">
                                    SAR {bookingDetails?.quickStats?.monthlyCost}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Start Date</span>
                                <span className="text-slate-600">
                                    {bookingDetails?.quickStats?.startDate
                                        ? formatDate(bookingDetails.quickStats.startDate)
                                        : "—"}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">End Date</span>
                                <span className="text-slate-600">
                                    {bookingDetails?.quickStats?.endDate
                                        ? formatDate(bookingDetails.quickStats.endDate)
                                        : "—"}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">
                                    Contract Duration
                                </span>
                                <span className="text-slate-600">
                                    {bookingDetails?.quickStats?.contractDuration} months
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">
                                    Utilization
                                </span>
                                <span className="text-slate-600">
                                    {bookingDetails?.quickStats?.utilization}%
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingDetailsView_Business;
