"use client";
import BackButton from "@/components/common/BackButton";
import StyledDivider from "@/components/common/StyledDivider";
import DetailsViewSkeleton from "@/components/common/DetailsViewSkeleton";
import EmptyState from "@/components/use-case/global/EmptyState";
import { formatDate } from "@/lib/helpers/format";
import { useRouter } from "next/navigation";
import InvoiceHistory from "./InvoiceHistory";
import { useInvoiceDetail } from "@/hooks/buyer/buyerFinance.hooks";

type Props = { transactionId: string };

const fmtSAR = (amount: number | null | undefined) =>
    amount != null ? `SAR ${amount.toLocaleString("en-SA")}` : "—";

const fmtPeriod = (start: string | null | undefined, end: string | null | undefined) =>
    `${formatDate(start)} – ${formatDate(end)}`;

const InfoRow = ({ label, value }: { label: string; value: string | null | undefined }) => (
    <div className="flex justify-between items-center">
        <span className="text-sm font-semibold text-slate-800 shrink-0">{label}</span>
        <span className="text-sm text-slate-600 text-right">{value || "—"}</span>
    </div>
);

const StatusBadge = ({ label }: { label: string | null | undefined }) => (
    <span className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-[#0a6847] text-white">
        {label || "—"}
    </span>
);

const TransactionDetailsView_Customer = ({ transactionId }: Props) => {
    const router = useRouter();
    const { data: Details, isLoading, error } = useInvoiceDetail(transactionId);

    if (isLoading) return <DetailsViewSkeleton leftCards={3} rightCards={2} />;
    if (error) return (
        <EmptyState
            variant="error-empty"
            title="Couldn't load transaction details"
            description={error.message}
        />
    );
    if (!Details) return null;

    const { billingBreakdown, paymentInformation, summary, quickInfo } = Details;

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <BackButton onClick={() => router.back()} />
                    <h1 className="text-2xl font-bold text-slate-900">Transaction Details</h1>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 border border-slate-200 bg-white text-slate-700 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-all">
                        Action 2
                    </button>
                    <button className="flex items-center gap-2 bg-[#0a6847] text-white px-5 py-3 rounded-lg font-semibold hover:bg-[#085a35] transition-all text-sm">
                        Action 1
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col lg:flex-row gap-6 items-start">
                {/* Left Column */}
                <div className="flex-1 space-y-6 w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Billing Breakdown */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">Billing Breakdown</h2>
                            <StyledDivider />
                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3">
                                <InfoRow label="Storage Charges" value={fmtSAR(billingBreakdown.storageCharges)} />
                                <InfoRow label="Handling Fees" value={fmtSAR(billingBreakdown.handlingFees)} />
                                <InfoRow label="Total Paid" value={fmtSAR(billingBreakdown.totalPaid)} />
                            </div>
                        </div>

                        {/* Payment Information */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">Payment Information</h2>
                            <StyledDivider />
                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3">
                                <InfoRow
                                    label="Payment Method"
                                    value={
                                        [paymentInformation.paymentMethod, paymentInformation.maskedCard]
                                            .filter(Boolean)
                                            .join(" ") || "—"
                                    }
                                />
                                <InfoRow label="Transaction ID" value={paymentInformation.transactionId} />
                                <InfoRow label="Payment Status" value={paymentInformation.paymentStatus} />
                            </div>
                        </div>
                    </div>

                    <InvoiceHistory invoiceId={transactionId} />
                </div>

                {/* Right Column — summary, quick info */}
                <div className="w-full lg:w-[380px] shrink-0 space-y-6">
                    {/* Summary */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Summary</h2>
                        <StyledDivider />
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3">
                            <InfoRow label="Invoice ID" value={summary.invoiceNumber} />
                            <InfoRow label="Warehouse" value={summary.warehouse} />
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-semibold text-slate-800">Status</span>
                                <StatusBadge label={summary.status} />
                            </div>
                        </div>
                    </div>

                    {/* Quick Info */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Quick Info</h2>
                        <StyledDivider />
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3">
                            <InfoRow
                                label="Billing Period"
                                value={fmtPeriod(quickInfo.billingPeriodStart, quickInfo.billingPeriodEnd)}
                            />
                            <InfoRow label="Amount" value={fmtSAR(quickInfo.amount)} />
                            <InfoRow label="Payment Date" value={formatDate(quickInfo.paymentDate)} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TransactionDetailsView_Customer;
