"use client";

import React from "react";
import { ArrowLeft, Download } from "lucide-react";
import LinkComponent from "@/components/common/LinkComponent";
import { Button } from "@/components/ui/button";
import StyledDivider from "@/components/common/StyledDivider";
import { useParams } from "next/navigation";
import { useSellerFinanceRecordDetail } from "@/hooks/seller/sellerFinance.hooks";
import DetailsViewSkeleton from "@/components/common/DetailsViewSkeleton";

const StatusBadge = ({ status }: { status: string }) => {
    return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-white bg-[#0a6847]">
            {status}
        </span>
    );
};

// ─── Table Header Cell ─────────────────────────────────────────────────────────

const TH = ({ children }: { children: React.ReactNode }) => (
    <th className="px-4 py-3 text-left text-sm font-semibold text-[#0a6847] whitespace-nowrap">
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

const paymentHistory = [
    { period: "Feb 2026", amount: "SAR 7,200", status: "Paid" },
    { period: "Jan 2026", amount: "SAR 7,200", status: "Paid" },
    { period: "Dec 2025", amount: "SAR 7,200", status: "Paid" },
    { period: "Nov 2025", amount: "SAR 7,200", status: "Paid" },
    { period: "Oct 2025", amount: "SAR 7,200", status: "Paid" },
];

const FinanceDetailsView_Business = () => {


    const params = useParams();

    const { data: financeDetails, isLoading: financeDetailsLoading, error: financeDetailsError } =
        useSellerFinanceRecordDetail(params.periodKey as string);


    if (financeDetailsLoading) return <DetailsViewSkeleton showAction={true} leftCards={4} rightCards={2} />

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                    <LinkComponent to="/business/finance">
                        <button className="text-[#0a6847] hover:bg-[#0a6847]/10 p-2 rounded-full transition-colors flex items-center justify-center">
                            <ArrowLeft size={24} />
                        </button>
                    </LinkComponent>
                    <h1 className="text-2xl font-bold text-slate-900">Financial Record</h1>
                </div>
                <div className="flex items-center gap-4">
                    <Button variant="outline" className="flex items-center gap-2 border-slate-200 text-slate-700 bg-white hover:bg-slate-50 px-5 py-5 rounded-lg font-semibold transition-all shadow-sm">
                        Download Earnings Report <Download size={18} />
                    </Button>
                    <Button className="flex items-center gap-2 bg-[#0a6847] text-white px-5 py-5 rounded-lg font-semibold hover:bg-[#085a35] transition-all shadow-sm">
                        Download Invoice <Download size={18} />
                    </Button>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="flex flex-col lg:flex-row gap-6 items-start">
                {/* Left Column */}
                <div className="flex-1 space-y-6 w-full">
                    {/* Top row in left column */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Revenue Breakdown */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col h-full">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">Revenue Breakdown</h2>
                            <StyledDivider />

                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3 flex-1">
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Storage Charges</span>
                                    <span className="text-slate-600">SAR 7,200</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Inbound Handling</span>
                                    <span className="text-slate-600">SAR 1,200</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Outbound Handling</span>
                                    <span className="text-slate-600">SAR 800</span>
                                </div>
                                <div className="flex justify-between mt-2 pt-2 border-t border-slate-200/60">
                                    <span className="font-semibold text-slate-800">Total</span>
                                    <span className="text-slate-600">SAR 9,200</span>
                                </div>
                            </div>
                        </div>

                        {/* Payout Information */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col h-full">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">Payout Information</h2>
                            <StyledDivider />

                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3 flex-1">
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Payout Date</span>
                                    <span className="text-slate-600">28 Feb 2026</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Payout Method</span>
                                    <span className="text-slate-600">Bank Transfer</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Transaction ID</span>
                                    <span className="text-slate-600">TRX-889124</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Payment History */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Payment History</h2>
                        <StyledDivider />

                        <div className="mt-4 overflow-x-auto">
                            <table className="w-full">
                                <thead className="border-b border-slate-100 bg-white">
                                    <tr>
                                        <TH>Period</TH>
                                        <TH>Amount</TH>
                                        <TH>Status</TH>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {paymentHistory.map((item, index) => (
                                        <tr key={index} className="hover:bg-slate-50 transition-colors">
                                            <TD><span className="font-medium text-slate-800">{item.period}</span></TD>
                                            <TD>{item.amount}</TD>
                                            <TD><StatusBadge status={item.status} /></TD>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="w-full lg:w-[380px] shrink-0 space-y-6">
                    {/* Summary */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Summary</h2>
                        <StyledDivider />

                        <div className="space-y-4 text-sm mt-5">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Invoice ID</span>
                                <span className="text-slate-600">INV-2026-014</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Customer</span>
                                <span className="text-slate-600">Gulf Trade Ventures LLC</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Status</span>
                                <StatusBadge status="Paid" />
                            </div>
                        </div>
                    </div>

                    {/* Quick Info */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Quick Info</h2>
                        <StyledDivider />

                        <div className="space-y-6 text-sm mt-5">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Billing Period</span>
                                <span className="text-slate-600">Feb 2026 - Apr 2026</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Gross Amount</span>
                                <span className="text-slate-600">SAR 9,200</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Commission</span>
                                <span className="text-slate-600">SAR 552</span>
                            </div>
                            <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-100">
                                <span className="font-semibold text-slate-800">Net Earnings</span>
                                <span className="text-slate-600">SAR 8,648</span>
                            </div>
                        </div>
                    </div>

                    {/* Platform Deductions */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Platform Deductions</h2>
                        <StyledDivider />

                        <div className="space-y-6 text-sm mt-5">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Commission Rate</span>
                                <span className="text-slate-600">6%</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Total Commission</span>
                                <span className="text-slate-600">SAR 552</span>
                            </div>
                            <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-100">
                                <span className="font-semibold text-slate-800">Net Transfer Amount</span>
                                <span className="text-slate-600">SAR 8,648</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FinanceDetailsView_Business;