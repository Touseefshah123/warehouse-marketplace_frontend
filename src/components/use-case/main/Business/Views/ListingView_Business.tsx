"use client";

import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import StatsCard from "@/components/common/StatsCard";
import LinkComponent from "@/components/common/LinkComponent";
import { Button } from "@/components/ui/button";

import StyledDivider from "@/components/common/StyledDivider";
import { useRouter } from "next/navigation";
import { useState } from "react";
import TableSkeleton from "@/components/common/TableSkeleton";
import PaginationSummary from "@/components/common/PaginationSummary";
import EmptyState from "@/components/use-case/global/EmptyState";
import { useSellerListings } from "@/hooks/listing";
import MainViewSkeleton from "@/components/common/MainViewSkeleton";

// ─── Column widths (tables.md Rule 9) ──────────────────────────────────────────

const columnWidths = {
    listingName: "w-64",
    storageType: "w-32",
    unit: "w-24",
    availableCapacity: "w-40",
    basePrice: "w-40",
    status: "w-28",
    actions: "w-24",
};

// ─── Status Badge ──────────────────────────────────────────────────────────────

const StatusBadge = ({ status }: { status: string }) => {
    const styles: Record<string, string> = {
        ACTIVE: "bg-[#0a6847] text-white",
        INACTIVE: "bg-slate-200 text-slate-600",
        FULLY_BOOKED: "bg-amber-100 text-amber-700",
    };
    const labels: Record<string, string> = {
        ACTIVE: "Active",
        INACTIVE: "Draft",
        FULLY_BOOKED: "Fully Booked",
    };

    return (
        <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${styles[status] ?? "bg-slate-200 text-slate-600"
                }`}
        >
            {labels[status] ?? status}
        </span>
    );
};

// ─── Table Header Cell ─────────────────────────────────────────────────────────

const TH = ({
    children,
    className = "",
}: {
    children: React.ReactNode;
    className?: string;
}) => (
    <th
        className={`px-4 py-3 text-left text-sm font-semibold text-[#0a6847] whitespace-nowrap ${className}`}
    >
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

// ─── Main Component ───────────────────────────────────────────────────────────

const ListingView_Business = () => {
    const router = useRouter();
    const [page, setPage] = useState(1);

    const { data, isLoading, isError, error, refetch } = useSellerListings({ page });

    const meta = data?.meta;
    const totalPages = meta?.totalPages ?? 1;
    const listings = data?.data ?? [];

    if (isLoading) return <MainViewSkeleton actionCount={1} />

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 leading-tight">
                        Listings
                    </h1>
                    <p className="text-slate-500">
                        Manage available storage and pricing
                    </p>
                </div>
                <LinkComponent to="/business/listings/new/1">
                    <Button className="flex items-center gap-2 bg-[#0a6847] text-white px-6 py-5 rounded-lg font-bold hover:bg-[#085a35] transition-all">
                        New Listing <ArrowUpRight size={18} />
                    </Button>
                </LinkComponent>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard title="Active Listings" value={meta ? String(meta.activeListings) : "—"} />
                <StatsCard title="Draft Listings" value={meta ? String(meta.draftListings) : "—"} />
                <StatsCard title="Fully Booked Listings" value={meta ? String(meta.fullyBookedListings) : "—"} />
                <StatsCard title="Total Available Capacity" value={meta ? `${meta.totalAvailableCapacity} pallets` : "—"} />
            </div>

            {/* Listings Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-5">
                    <div className="flex justify-between items-center pb-4">
                        <h2 className="text-xl font-bold text-slate-900">Warehouse Listings</h2>
                        <div className="flex items-center gap-4 text-[#0a6847]">
                            <PaginationSummary page={page} limit={meta?.limit ?? 10} total={meta?.total ?? 0} />
                            <div className="flex items-center gap-3">
                                <ChevronLeft
                                    onClick={() => page > 1 && setPage(page - 1)}
                                    size={20}
                                    aria-disabled={page <= 1}
                                    className={`transition-opacity ${page <= 1
                                        ? "opacity-30 cursor-not-allowed"
                                        : "cursor-pointer hover:opacity-70"
                                        }`}
                                />
                                <span className="text-sm text-slate-500">{page} / {totalPages}</span>
                                <ChevronRight
                                    onClick={() => page < totalPages && setPage(page + 1)}
                                    size={20}
                                    aria-disabled={page >= totalPages}
                                    className={`transition-opacity ${page >= totalPages
                                        ? "opacity-30 cursor-not-allowed"
                                        : "cursor-pointer hover:opacity-70"
                                        }`}
                                />
                            </div>
                        </div>
                    </div>
                    <StyledDivider />
                </div>

                <div className="overflow-x-auto px-6">
                    <table className="w-full min-w-[720px]">
                        <thead className="border-b border-slate-100 bg-white">
                            <tr>
                                <TH className={columnWidths.listingName}>Listing Name</TH>
                                <TH className={columnWidths.storageType}>Storage Type</TH>
                                <TH className={columnWidths.unit}>Unit</TH>
                                <TH className={columnWidths.availableCapacity}>Available Capacity</TH>
                                <TH className={columnWidths.basePrice}>Base Price</TH>
                                <TH className={columnWidths.status}>Status</TH>
                                <th className={`px-4 py-3 ${columnWidths.actions}`} />
                            </tr>
                        </thead>

                        {isLoading ? (
                            <TableSkeleton columns={7} rows={10} />
                        ) : (
                            <tbody className="divide-y divide-slate-100">
                                {isError && (
                                    <tr>
                                        <td colSpan={7} className="px-4 py-10">
                                            <EmptyState
                                                variant="error-empty"
                                                title="Couldn't load listings"
                                                description={error?.message ?? "Something went wrong while fetching your listings."}
                                                ctaLabel="Retry"
                                                onCtaClick={() => refetch()}
                                            />
                                        </td>
                                    </tr>
                                )}

                                {!isError && listings.length === 0 && (
                                    <tr>
                                        <td colSpan={7} className="px-4 py-10">
                                            <EmptyState
                                                variant="no-listings"
                                                title="No listings yet"
                                                description="Create your first warehouse listing to start receiving bookings."
                                                ctaLabel="New Listing"
                                                onCtaClick={() => router.push("/business/listings/new/1")}
                                            />
                                        </td>
                                    </tr>
                                )}

                                {!isError &&
                                    listings.map((listing) => (
                                        <tr
                                            key={listing.listingId}
                                            className="hover:bg-slate-50 transition-colors"
                                        >
                                            <TD>
                                                <span
                                                    className="block max-w-[15rem] truncate font-medium text-slate-800"
                                                    title={listing.warehouseLocation}
                                                >
                                                    {listing.warehouseLocation}
                                                </span>
                                            </TD>
                                            <TD>
                                                <span
                                                    className="block max-w-[8rem] truncate"
                                                    title={listing.storageType}
                                                >
                                                    {listing.storageType}
                                                </span>
                                            </TD>
                                            <TD>{listing.pallets}</TD>
                                            <TD>{listing.availableCapacity} pallets</TD>
                                            <TD>SAR {listing.basePrice} / month</TD>
                                            <TD>
                                                <StatusBadge status={listing.status} />
                                            </TD>
                                            <TD className="text-right">
                                                <LinkComponent
                                                    to={`/business/listings/${listing.listingId}`}
                                                    className="inline-flex items-center gap-1 text-sm font-bold text-[#0a6847] hover:text-[#085a35] transition-colors"
                                                >
                                                    Details <ArrowRight size={15} />
                                                </LinkComponent>
                                            </TD>
                                        </tr>
                                    ))}
                            </tbody>
                        )}
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ListingView_Business;
