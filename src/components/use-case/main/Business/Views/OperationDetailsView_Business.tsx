"use client";

import { ArrowLeft } from "lucide-react";
import LinkComponent from "@/components/common/LinkComponent";
import { Button } from "@/components/ui/button";
import StyledDivider from "@/components/common/StyledDivider";

const StatusBadge = ({ status }: { status: string }) => {
    let bgColor = "bg-[#0a6847]"; // Default green
    if (status === "Processing") {
        bgColor = "bg-blue-600";
    }
    return (
        <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold text-white ${bgColor}`}
        >
            {status}
        </span>
    );
};

const OperationDetailsView_Business = () => {
    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                    <LinkComponent to="/business/operations">
                        <button className="text-[#0a6847] hover:bg-[#0a6847]/10 p-2 rounded-full transition-colors flex items-center justify-center">
                            <ArrowLeft size={24} />
                        </button>
                    </LinkComponent>
                    <h1 className="text-2xl font-bold text-slate-900">Operation Details</h1>
                </div>
                <div className="flex items-center gap-4">
                    <Button variant="outline" className="flex items-center gap-2 border-slate-200 text-slate-700 bg-white hover:bg-slate-50 px-5 py-5 rounded-lg font-semibold transition-all shadow-sm">
                        Flag Issue
                    </Button>
                    <Button className="flex items-center gap-2 bg-[#0a6847] text-white px-5 py-5 rounded-lg font-semibold hover:bg-[#085a35] transition-all shadow-sm">
                        Mark as Completed
                    </Button>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="flex flex-col lg:flex-row gap-6 items-start">
                {/* Left Column */}
                <div className="flex-1 space-y-6 w-full">
                    {/* Top row in left column */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Shipment Information */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col h-full">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">Shipment Information</h2>
                            <StyledDivider />

                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3 flex-1">
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">SKU</span>
                                    <span className="text-slate-600">Consumer Goods A</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Quantity</span>
                                    <span className="text-slate-600">120 pallets</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Pallet Type</span>
                                    <span className="text-slate-600">Standard</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Special Instructions</span>
                                    <span className="text-slate-600">Stack max 1.8m</span>
                                </div>
                            </div>
                        </div>

                        {/* SLA Tracking */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col h-full">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">SLA Tracking</h2>
                            <StyledDivider />

                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3 flex-1">
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">SLA Target</span>
                                    <span className="text-slate-600">Within 24 hours</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Time Elapsed</span>
                                    <span className="text-slate-600">18 hours</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">SLA Status</span>
                                    <span className="text-slate-600">On Track</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Breach Risk</span>
                                    <span className="text-slate-600">Low</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Timeline</h2>
                        <StyledDivider />

                        <div className="mt-6 space-y-6 relative pl-[160px]">
                            {/* Vertical Line */}
                            <div className="absolute left-[151px] top-3 bottom-0 w-[2px] bg-slate-200"></div>

                            {/* Timeline Item 1 */}
                            <div className="relative flex items-center">
                                <div className="absolute -left-[160px] text-sm font-semibold text-slate-800 w-[120px] text-right">
                                    03 Feb 2026 – 14:00
                                </div>
                                <div className="absolute -left-[15px] w-4 h-4 rounded-full bg-[#0a6847] border-[3px] border-white ring-1 ring-slate-200 shadow-sm z-10"></div>
                                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 w-full ml-4">
                                    <p className="text-sm font-bold text-slate-800">Processing</p>
                                    <p className="text-xs font-medium text-[#0a6847] mt-1">Performed By: Warehouse Staff</p>
                                </div>
                            </div>

                            {/* Timeline Item 2 */}
                            <div className="relative flex items-center">
                                <div className="absolute -left-[160px] text-sm font-semibold text-slate-800 w-[120px] text-right">
                                    03 Feb 2026 – 09:20
                                </div>
                                <div className="absolute -left-[15px] w-4 h-4 rounded-full bg-[#0a6847] border-[3px] border-white ring-1 ring-slate-200 shadow-sm z-10"></div>
                                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 w-full ml-4">
                                    <p className="text-sm font-bold text-slate-800">Goods Arrived</p>
                                    <p className="text-xs font-medium text-[#0a6847] mt-1">Performed By: Dock Team</p>
                                </div>
                            </div>

                            {/* Timeline Item 3 */}
                            <div className="relative flex items-center">
                                <div className="absolute -left-[160px] text-sm font-semibold text-slate-800 w-[120px] text-right">
                                    02 Feb 2026 – 11:05
                                </div>
                                <div className="absolute -left-[15px] w-4 h-4 rounded-full bg-[#0a6847] border-[3px] border-white ring-1 ring-slate-200 shadow-sm z-10"></div>
                                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 w-full ml-4">
                                    <p className="text-sm font-bold text-slate-800">Accepted by Warehouse</p>
                                    <p className="text-xs font-medium text-[#0a6847] mt-1">Performed By: Operations Admin</p>
                                </div>
                            </div>

                            {/* Timeline Item 4 */}
                            <div className="relative flex items-center">
                                <div className="absolute -left-[160px] text-sm font-semibold text-slate-800 w-[120px] text-right">
                                    02 Feb 2026 – 10:12
                                </div>
                                <div className="absolute -left-[15px] w-4 h-4 rounded-full bg-[#0a6847] border-[3px] border-white ring-1 ring-slate-200 shadow-sm z-10"></div>
                                <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 w-full ml-4">
                                    <p className="text-sm font-bold text-slate-800">Request Submitted</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="w-full lg:w-[380px] shrink-0 space-y-6">
                    {/* Summary */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Summary</h2>
                        <StyledDivider />

                        <div className="space-y-4 text-sm mt-4">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Reference ID</span>
                                <span className="text-slate-600">IN-2026-021</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Type</span>
                                <span className="text-slate-600">Inbound</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Customer</span>
                                <span className="text-slate-600">Gulf Trade Ventures LLC</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Status</span>
                                <StatusBadge status="Processing" />
                            </div>
                        </div>
                    </div>

                    {/* Handling Fees */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Handling Fees</h2>
                        <StyledDivider />

                        <div className="space-y-6 text-sm mt-5">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Inbound Fee</span>
                                <span className="text-slate-600">SAR 25 per pallet</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Total Handling Cost</span>
                                <span className="text-slate-600">SAR 1,000</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Billing Status</span>
                                <span className="text-slate-600">Added to next invoice</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick Info */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Quick Info</h2>
                        <StyledDivider />

                        <div className="space-y-6 text-sm mt-5">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Requested Date</span>
                                <span className="text-slate-600">03 Feb 2026</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">SLA</span>
                                <span className="text-slate-600">24 hours</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-slate-800">Dock</span>
                                <span className="text-slate-600">2</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OperationDetailsView_Business;