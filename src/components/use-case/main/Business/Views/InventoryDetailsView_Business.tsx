"use client";

import { ArrowLeft, Download } from "lucide-react";
import LinkComponent from "@/components/common/LinkComponent";
import { Button } from "@/components/ui/button";
import StyledDivider from "@/components/common/StyledDivider";
import { useSellerInventoryDetail } from "@/hooks/seller/sellerInventory.hooks";
import EmptyState from "@/components/use-case/global/EmptyState";
import DetailsViewSkeleton from "@/components/common/DetailsViewSkeleton";

// ─── Table Components ─────────────────────────────────────────────────────────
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
    <td className={`px-4 py-4 text-sm text-slate-700 whitespace-nowrap ${className}`}>
        {children}
    </td>
);

const statusConfig: Record<string, { bg: string; text: string; label: string }> = {
    IN_PROGRESS: { bg: "bg-blue-100", text: "text-blue-700", label: "In Progress" },
    COMPLETED: { bg: "bg-green-100", text: "text-green-700", label: "Completed" },
    CANCELLED: { bg: "bg-red-100", text: "text-red-700", label: "Cancelled" },
    PENDING: { bg: "bg-amber-100", text: "text-amber-700", label: "Pending" },
    NORMAL: { bg: "bg-emerald-100", text: "text-emerald-700", label: "Normal" },
    RECEIVED: { bg: "bg-green-100", text: "text-green-700", label: "Received" },
    DISPATCHED: { bg: "bg-slate-100", text: "text-slate-700", label: "Dispatched" },
};

const StatusBadge = ({ status }: { status: string }) => {
    const config = statusConfig[status] ?? { bg: "bg-gray-100", text: "text-gray-700", label: status };
    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}>
            {config.label}
        </span>
    );
};

const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });

const formatBookingPeriod = (start: string, end: string) => {
    const startStr = new Date(start).toLocaleDateString("en-US", { month: "short", day: "numeric" });
    const endStr = new Date(end).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    return `${startStr} – ${endStr}`;
};

// ─── Detail Row ───────────────────────────────────────────────────────────────
const DetailRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <div className="flex justify-between items-center gap-4">
        <span className="font-semibold text-slate-800 shrink-0">{label}</span>
        <span className="text-slate-600 text-right">{value}</span>
    </div>
);

const InventoryDetailsView_Business = ({ id }: { id: string }) => {

    const { data, isLoading, error, refetch } = useSellerInventoryDetail(id);


    if (isLoading) return <DetailsViewSkeleton leftCards={3} rightCards={2} />;

    if (error || !data) {
        return (
            <div className="flex items-center justify-center h-96">
                <EmptyState
                    title="Failed to load inventory"
                    description={(error as any)?.message ?? "Something went wrong."}
                    ctaLabel="Try Again"
                    onCtaClick={() => refetch()}
                />
            </div>
        );
    }

    const availablePallets = data.allocatedPallets - data.storedPallets;

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                    <LinkComponent to="/business/inventory">
                        <button className="text-[#0a6847] hover:bg-[#0a6847]/10 p-2 rounded-full transition-colors flex items-center justify-center">
                            <ArrowLeft size={24} />
                        </button>
                    </LinkComponent>
                    <h1 className="text-2xl font-bold text-slate-900">Inventory Details</h1>
                </div>
                <Button className="flex items-center gap-2 bg-[#0a6847] text-white px-5 py-5 rounded-lg font-semibold hover:bg-[#085a35] transition-all">
                    Download Inventory Report <Download size={18} />
                </Button>
            </div>

            {/* Main Content Grid */}
            <div className="flex flex-col lg:flex-row gap-6 items-start">
                {/* Left Column */}
                <div className="flex-1 space-y-6 w-full">
                    {/* Top row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Storage Info */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">Storage Info</h2>
                            <StyledDivider />
                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3">
                                <DetailRow
                                    label="Booking ID"
                                    value={
                                        <span className="font-mono text-xs truncate max-w-[160px] block text-right" title={data.bookingId}>
                                            {data.bookingId}
                                        </span>
                                    }
                                />
                                <DetailRow label="Warehouse" value={data.warehouse.name} />
                                <DetailRow label="Storage Type" value={data.storageType} />
                                <DetailRow label="Zone" value={data.warehouse.zone ?? "—"} />
                                <DetailRow label="Rack Position" value={data.warehouse.rackPosition ?? "—"} />
                            </div>
                        </div>

                        {/* Status & Dates */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">Status & Dates</h2>
                            <StyledDivider />
                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3">
                                <DetailRow label="Booking Status" value={<StatusBadge status={data.bookingStatus} />} />
                                <DetailRow label="Inventory Status" value={<StatusBadge status={data.inventoryStatus} />} />
                                <DetailRow label="Stock Status" value={<StatusBadge status={data.stockStatus} />} />
                                <DetailRow label="Booking Period" value={formatBookingPeriod(data.bookingPeriod.startDate, data.bookingPeriod.endDate)} />
                                <DetailRow label="Last Activity" value={formatDate(data.lastActivity)} />
                            </div>
                        </div>
                    </div>

                    {/* Inventory Movement */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Inventory Movement</h2>
                        <StyledDivider />

                        <div className="mt-4 overflow-x-auto">
                            <table className="w-full">
                                <thead className="border-b border-slate-100 bg-white">
                                    <tr>
                                        <TH>Reference</TH>
                                        <TH>Date</TH>
                                        <TH>Type</TH>
                                        <TH>Quantity</TH>
                                        <TH>Status</TH>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {data.movements.length === 0 ? (
                                        <tr>
                                            <td colSpan={5} className="px-4 py-10 text-center text-sm text-slate-400">
                                                <EmptyState
                                                    title="No movements yet"
                                                    description="Inventory movement history will appear here."
                                                />
                                            </td>
                                        </tr>
                                    ) : (
                                        data.movements.map((item, index) => (
                                            <tr key={index} className="hover:bg-slate-50 transition-colors">
                                                <TD><span className="font-medium text-slate-800">{item.reference}</span></TD>
                                                <TD>{item.date}</TD>
                                                <TD>{item.type}</TD>
                                                <TD>{item.quantity}</TD>
                                                <TD><StatusBadge status={item.status} /></TD>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="w-full lg:w-[360px] shrink-0 space-y-6">
                    {/* Summary */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Summary</h2>
                        <StyledDivider />
                        <div className="space-y-4 text-sm mt-4">
                            <DetailRow label="Customer" value={data.customer} />
                            <DetailRow label="SKU Reference" value={data.skuReferenceNumber ?? "—"} />
                            <DetailRow label="Storage Type" value={data.storageType} />
                            <DetailRow label="Stock Status" value={<StatusBadge status={data.stockStatus} />} />
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Quick Stats</h2>
                        <StyledDivider />
                        <div className="space-y-4 text-sm mt-4">
                            <DetailRow label="Allocated" value={`${data.allocatedPallets} pallets`} />
                            <DetailRow label="Stored" value={`${data.storedPallets} pallets`} />
                            <DetailRow label="Available in Booking" value={`${availablePallets} pallets`} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InventoryDetailsView_Business;
