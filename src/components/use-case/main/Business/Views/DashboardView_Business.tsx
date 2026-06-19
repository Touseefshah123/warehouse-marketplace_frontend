"use client"

import { Plus } from "lucide-react";
import StatsCard from "@/components/common/StatsCard";
import {
    CapacityByStorageType,
    FinanceOverview,
    Table_BookingRequests,
    TodaysOperationsComponent,
} from "@/lib/imports/components";
import LinkComponent from "@/components/common/LinkComponent";
import { Button } from "@/components/ui/button";
import MainViewSkeleton from "@/components/common/MainViewSkeleton";
import { useSellerBookingRequests } from "@/hooks/seller/sellerDashboard.hooks";
import { useState } from "react";

const capacityStorageFallback = {
    dryAmbient: { total: 0, occupied: 0, available: 0 },
    airConditioned: { total: 0, occupied: 0, available: 0 },
    cool: { total: 0, occupied: 0, available: 0 },
    frozen: { total: 0, occupied: 0, available: 0 },
}

const DashboardView_Business = () => {

    const [page, setPage] = useState(1);

    const { data: sellerBookingRequests, isLoading: isLoadingBookingRequests, error: errorBookingRequests, refetch: refetchBookingRequests } =
        useSellerBookingRequests({ page });


    if (isLoadingBookingRequests) return <MainViewSkeleton actionCount={1} showCharts />;

    return (
        <div className="space-y-6">
            {/* Header Section */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 leading-tight">
                        Dashboard
                    </h1>
                    <p className="text-slate-500 ">
                        Real-time overview of your capacity, bookings, and operations
                    </p>
                </div>
                {/* <button className="flex items-center gap-2 bg-[#0a6847] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-[#085a35] transition-all">
          New Listing <Plus size={18} />
        </button> */}
                <LinkComponent to="/business/listings/new/1">
                    <Button className="flex items-center gap-2 bg-[#0a6847] text-white px-6 py-5 rounded-lg font-bold hover:bg-[#085a35] transition-all">New Listing <Plus size={18} /></Button>
                </LinkComponent>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard title="Active Warehouses" value={`${sellerBookingRequests?.stats?.publishedListingsCount.toString() || "—"}`} />
                <StatsCard title="Pallets in Storage" value={`${sellerBookingRequests?.stats?.availableCapacity.toString() || "—"}`} />
                <StatsCard title="Ongoing Contracts" value={`${sellerBookingRequests?.stats?.activeContracts.toString() || "—"}`} />
                <StatsCard title="Current Month Cost" value={`SAR ${sellerBookingRequests?.stats?.thisMonthEarnings.toString() || "—"}`} />
            </div>

            {/* Table Section */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <Table_BookingRequests
                    bookingRequestsData={sellerBookingRequests?.bookings || []}
                    isLoading={isLoadingBookingRequests}
                    error={errorBookingRequests}
                    refetch={refetchBookingRequests}
                    page={page}
                    setPage={setPage}
                />
            </div>

            {/* Todays operations */}
            <div>
                <TodaysOperationsComponent />
            </div>

            {/* Graphical section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <FinanceOverview />
                <CapacityByStorageType isLoading={isLoadingBookingRequests} utilizationData={sellerBookingRequests?.stats?.capacityByStorageType || capacityStorageFallback} />
            </div>
        </div>
    );
};

export default DashboardView_Business;
