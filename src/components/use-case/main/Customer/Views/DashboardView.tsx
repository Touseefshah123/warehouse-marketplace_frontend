"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import StatsCard from "@/components/common/StatsCard";
import Table_ActiveBookings from "../Dashboard/Table_ActiveBookings";
import BarChart_Horizontal from "../Dashboard/BarChart_Horizontal";
import Link from "next/link";
import {
    useBuyerDashboard,
    useBuyerInventoryOverview,
} from "@/hooks/buyer/buyerDashboard.hooks";
import MainViewSkeleton from "@/components/common/MainViewSkeleton";

const DashboardView = () => {
    const [page, setPage] = useState(1);
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");

    const { data, isLoading, isFetching } = useBuyerDashboard({
        page,
        startDate: startDate || undefined,
        endDate: endDate || undefined,
    });
    const bookings = data?.data ?? [];
    const meta = data?.meta ?? null;
    const { data: inventory } = useBuyerInventoryOverview();

    if (isLoading) return <MainViewSkeleton actionCount={1} showCharts />;

    return (
        <div className="space-y-6">
            {/* Header Section */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 leading-tight">
                        Dashboard
                    </h1>
                    <p className="text-slate-500">
                        Overview of your storage and bookings
                    </p>
                </div>
                <Link
                    href={"/"}
                    className="bg-[#0a6847] hover:bg-[#085036] text-white rounded-lg px-6 py-3 text-base font-medium shadow-sm transition-all hover:shadow-md flex items-center justify-center"
                >
                    New Booking <Plus size={18} />
                </Link>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                    title="Active Warehouses"
                    value={`${meta?.activeWarehouses ?? 0} Locations`}
                />
                <StatsCard
                    title="Pallets in Storage"
                    value={`${meta?.palletsInStorage ?? 0} pallets`}
                />
                <StatsCard
                    title="Ongoing Contracts"
                    value={`${meta?.activeBookings ?? 0} bookings`}
                />
                <StatsCard
                    title="Current Month Cost"
                    value={`SAR ${meta?.currentMonthCost ?? 0}`}
                />
            </div>

            {/* Active Bookings Table */}
            <Table_ActiveBookings
                bookings={bookings}
                meta={meta}
                loading={isFetching}
                page={page}
                startDate={startDate}
                endDate={endDate}
                onPageChange={setPage}
                onStartDateChange={setStartDate}
                onEndDateChange={setEndDate}
            />

            {/* Graphical section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <BarChart_Horizontal
                        title="Inventory by location"
                        legendLabel="Pallets"
                        maxValue={100}
                        data={(inventory?.inventoryByLocation ?? []).map((d) => ({
                            label: d.label,
                            value: d.percentage ?? 0,
                        }))}
                    />
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <BarChart_Horizontal
                        title="Inventory by storage type"
                        legendLabel="Pallets"
                        maxValue={100}
                        data={(inventory?.inventoryByStorageType ?? []).map((d) => ({
                            label: d.label,
                            value: d.percentage ?? 0,
                        }))}
                    />
                </div>
            </div>
        </div>
    );
};

export default DashboardView;
