"use client";
import BackButton from "@/components/common/BackButton";
import StyledDivider from "@/components/common/StyledDivider";
import { useDownloadInventoryReport, useInventoryDetail } from "@/hooks/buyer/buyerInventory.hooks";
import EmptyState from "@/components/use-case/global/EmptyState";
import { formatDate } from "@/lib/helpers/format";
import { Download } from "lucide-react";
import { useRouter } from "next/navigation";
import InventoryMovement from "./inventoryMovement";
import DetailsViewSkeleton from "@/components/common/DetailsViewSkeleton";

const STORAGE_TYPE_LABELS: Record<string, string> = {
    DRY: "Dry Storage",
    COOL: "Cool Storage",
    FROZEN: "Frozen Storage",
    AC: "AC Storage",
};

const STATUS_LABELS: Record<string, string> = {
    NORMAL: "Normal",
    EXPIRED: "Expired",
    EXPIRING: "Expiring",
    LOW_STOCK: "Low Stock",
};

const InventoryDetailsView_Customer = ({
    inventoryId,
}: {
    inventoryId: string;
}) => {
    const router = useRouter();
    const { data: detail, isLoading, isError, error, refetch } = useInventoryDetail(inventoryId);
    const { mutate: downloadReport, isPending: downloading } = useDownloadInventoryReport();

    const handleDownload = () => {
        if (!detail?.bookingId) return;
        downloadReport(detail.bookingId, {
            onSuccess: (blob) => {
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `inventory-report-${detail.bookingId}.csv`;
                a.click();
                URL.revokeObjectURL(url);
            },
        });
    };

    if (isLoading) return <DetailsViewSkeleton leftCards={2} rightCards={2} />;
    if (isError) return (
        <EmptyState
            variant="error-empty"
            title="Couldn't load inventory details"
            description={error?.message ?? "An unexpected error occurred."}
            ctaLabel="Retry"
            onCtaClick={refetch}
        />
    );
    if (!detail) return null;

    const { warehouse, storageType, skuReferenceNumber, allocatedPallets, storedPallets, bookingId, stockStatus, lastUpdate } = detail;

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <BackButton onClick={() => router.push("/customer/inventory")} />
                    <h1 className="text-2xl font-bold text-slate-900">Inventory Details</h1>
                </div>
                <button
                    onClick={handleDownload}
                    disabled={downloading}
                    className="flex items-center gap-2 bg-[#0a6847] text-white px-5 py-3 rounded-lg font-semibold hover:bg-[#085a35] transition-all disabled:opacity-60"
                >
                    {downloading ? "Downloading..." : "Download Report"}
                    <Download size={16} />
                </button>
            </div>

            {/* Main Content */}
            <div className="flex flex-col lg:flex-row gap-6 items-start">
                {/* Left Column */}
                <div className="flex-1 space-y-6 w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Storage Information */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2">
                            <h2 className="text-xl font-bold text-slate-900">Storage Information</h2>
                            <StyledDivider />
                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3">
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold text-slate-800">Warehouse Location</span>
                                    <span className="text-slate-600 truncate max-w-[60%] text-right" title={warehouse?.location ?? undefined}>
                                        {warehouse?.location || "—"}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold text-slate-800">Storage Type</span>
                                    <span className="text-slate-600">
                                        {STORAGE_TYPE_LABELS[storageType] ?? storageType ?? "—"}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold text-slate-800">Allocated Zone</span>
                                    <span className="text-slate-600">{warehouse?.zone || "—"}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold text-slate-800">Rack / Floor Position</span>
                                    <span className="text-slate-600">{warehouse?.rackPosition || "—"}</span>
                                </div>
                            </div>
                        </div>

                        {/* Batch & Compliance */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm  space-y-2">
                            <h2 className="text-xl font-bold text-slate-900">Batch & Compliance</h2>
                            <StyledDivider />
                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3">
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold text-slate-800">Batch Number</span>
                                    <span className="text-slate-600">—</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold text-slate-800">Expiry Date</span>
                                    <span className="text-slate-600">Not Applicable</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold text-slate-800">Special Handling</span>
                                    <span className="text-slate-600">None</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="font-semibold text-slate-800">Last Inventory Update</span>
                                    <span className="text-slate-600">{formatDate(lastUpdate)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <InventoryMovement bookingId={bookingId} />
                </div>

                {/* Right Column — status, summary stats, quick-reference meta */}
                <div className="w-full lg:w-[380px] shrink-0 space-y-6">
                    {/* Summary */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm  space-y-2">
                        <h2 className="text-xl font-bold text-slate-900">Summary</h2>
                        <StyledDivider />
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">SKU</span>
                                <span className="text-slate-600 truncate max-w-[60%] text-right" title={skuReferenceNumber ?? undefined}>
                                    {skuReferenceNumber || "—"}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Warehouse</span>
                                <span className="text-slate-600 truncate max-w-[60%] text-right" title={warehouse?.name ?? undefined}>
                                    {warehouse?.name || "—"}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Storage Type</span>
                                <span className="text-slate-600">
                                    {STORAGE_TYPE_LABELS[storageType] ?? storageType ?? "—"}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Status</span>
                                <span className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-[#006747] text-white">
                                    {STATUS_LABELS[stockStatus] ?? stockStatus}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2">
                        <h2 className="text-xl font-bold text-slate-900">Quick Stats</h2>
                        <StyledDivider />
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Stored Pallets</span>
                                <span className="text-slate-600">{storedPallets ?? "—"}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Allocated Pallets</span>
                                <span className="text-slate-600">{allocatedPallets ?? "—"}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Stock Status</span>
                                <span className="text-slate-600">
                                    {STATUS_LABELS[stockStatus] ?? stockStatus ?? "—"}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InventoryDetailsView_Customer;
