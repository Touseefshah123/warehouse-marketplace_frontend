"use client"

import { ArrowLeft, Edit2, MapPin, Star } from "lucide-react";
import LinkComponent from "@/components/common/LinkComponent";
import { Button } from "@/components/ui/button";
import StyledDivider from "@/components/common/StyledDivider";
import { useSellerListing } from "@/hooks/listing";
import MapComponent from "../../Search/MapComponent";
import DetailsViewSkeleton from "@/components/common/DetailsViewSkeleton";




const ListingDetailsView_Business = ({ listingId }: { listingId: string }) => {

    const { data: listing, isLoading } = useSellerListing(listingId);

    const warehouseDataForMap = {
        id: listing?.id ?? "",
        name: listing?.metaData?.name ?? "",
        lat: listing?.location?.lat ?? 0,
        lng: listing?.location?.lng ?? 0,
        price: listing?.specs?.pricing?.pricePerPalletPerMonth?.toString() ?? "",
        storageType: listing?.specs?.storage?.storageType ?? "",
    }


    if (isLoading) return <DetailsViewSkeleton showAction={true} leftCards={4} rightCards={2} />

    return (
        <div className="space-y-6  pb-10">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                    <LinkComponent to="/business/listings">
                        <button className="text-[#0a6847] hover:bg-[#0a6847]/10 p-2 rounded-full transition-colors flex items-center justify-center">
                            <ArrowLeft size={24} />
                        </button>
                    </LinkComponent>
                    <h1 className="text-2xl font-bold text-slate-900">Listings Details</h1>
                </div>
                <LinkComponent to={`/business/listings/${listingId}/edit`}>
                    <Button className="flex items-center gap-2 bg-[#0a6847] text-white px-3 py-5 rounded-lg font-semibold hover:bg-[#085a35] transition-all">
                        Edit Listing <Edit2 size={16} />
                    </Button>
                </LinkComponent>
            </div>

            {/* Main Content Grid */}
            <div className="flex flex-col lg:flex-row gap-6 items-start">
                {/* Left Column */}
                <div className="flex-1 space-y-6 w-full">
                    {/* About This Facility */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">About This Facility</h2>
                        <StyledDivider />
                        <p className="text-slate-600 leading-relaxed text-base mt-3">
                            {listing?.metaData?.aboutFacility}
                        </p>
                    </div>

                    {/* Location & Accessibility */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Location & Accessibility</h2>
                        <StyledDivider />

                        <div className="flex flex-col md:flex-row gap-6 mt-3">
                            <div className="flex-1 space-y-4">
                                <div className="flex items-start gap-2 text-slate-800 font-medium">
                                    <MapPin className="text-[#0a6847] shrink-0 mt-0.5" size={20} />
                                    <span>{[listing?.location?.address?.line1, listing?.location?.address?.city, listing?.location?.address?.country].filter(Boolean).join(", ")}</span>
                                </div>
                                <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-100">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="font-semibold text-slate-800">City Center</span>
                                        <span className="text-slate-600">{listing?.location?.nearby?.cityCenter ?? "—"}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="font-semibold text-slate-800">Airport</span>
                                        <span className="text-slate-600">{listing?.location?.nearby?.airportDistance ?? "—"}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="font-semibold text-slate-800">Highway Access</span>
                                        <span className="text-slate-600">{listing?.location?.nearby?.highwayAccess ?? "—"}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex-1 bg-[#f3efe6] rounded-xl overflow-hidden border border-slate-200 min-h-[160px] relative flex items-center justify-center">
                                <MapComponent
                                    warehouses={[warehouseDataForMap]}
                                    zoomControl={false}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Storage & Operations Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Storage Configuration */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">Storage Configuration</h2>
                            <StyledDivider />

                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3">
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Storage Type</span>
                                    <span className="text-slate-600">{listing?.specs?.storage?.storageType}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Temperature Range</span>
                                    <span className="text-slate-600">{listing?.specs?.storage?.minimumTemperature} - {listing?.specs?.storage?.maximumTemperature}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Pallet Type</span>
                                    <span className="text-slate-600">{listing?.specs?.storage?.palletType}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Total Pallet Capacity</span>
                                    <span className="text-slate-600">{listing?.specs?.capacity?.totalPalletCapacity} {listing?.specs?.storage?.palletUnit}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Minimum Booking Size</span>
                                    <span className="text-slate-600">{listing?.specs?.capacity?.minimumBookingQuantity} {listing?.specs?.storage?.palletUnit}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Max Pallet Height</span>
                                    <span className="text-slate-600">{listing?.specs?.storage?.maxPalletHeight} m</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Available Capacity (for FLX)</span>
                                    <span className="text-slate-600">{listing?.specs?.capacity?.availablePalletCapacity} Pallets</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">General goods</span>
                                    <span className="text-slate-600">{listing?.specs?.storage?.allowedGeneralGoods ? "Allowed" : "Not allowed"}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Hazardous materials</span>
                                    <span className="text-slate-600">{listing?.specs?.storage?.allowedHazardousMaterial ? "Allowed" : "Not allowed"}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-semibold text-slate-800">Min Duration</span>
                                    <span className="text-slate-600">{listing?.specs?.capacity?.minimumDurationInNumberOfDays} days</span>
                                </div>
                            </div>
                        </div>

                        {/* Operations & Handling */}
                        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                            <h2 className="text-xl font-bold text-slate-900 mb-2">Operations & Handling</h2>
                            <StyledDivider />

                            <div className="space-y-4 mt-3">
                                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="font-semibold text-slate-800">Inbound Handling Fee</span>
                                        <span className="text-slate-600">{listing?.specs?.pricing?.inboundHandlingFee != null ? `SAR ${listing.specs.pricing.inboundHandlingFee} per pallet` : "—"}</span>
                                    </div>
                                </div>

                                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="font-semibold text-slate-800">Outbound Handling Fee</span>
                                        <span className="text-slate-600">{listing?.specs?.pricing?.outboundHandlingFee != null ? `SAR ${listing.specs.pricing.outboundHandlingFee} per pallet` : "—"}</span>
                                    </div>
                                </div>

                                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="font-semibold text-slate-800">Transport Type</span>
                                        <span className="text-slate-600">{listing?.specs?.transport?.transportType ?? "—"}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-semibold text-slate-800">Coverage Area</span>
                                        <span className="text-slate-600">{listing?.specs?.transport?.transportCoverageArea ?? "—"}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-semibold text-slate-800">Transport Pricing</span>
                                        <span className="text-slate-600">{listing?.specs?.transport?.transportPricing ?? "—"}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="font-semibold text-slate-800">Transport Fee</span>
                                        <span className="text-slate-600">{listing?.specs?.transport?.transportFee != null ? `SAR ${listing.specs.transport.transportFee}` : "—"}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="w-full lg:w-[380px] shrink-0 space-y-6">
                    {/* Main Image & Info Card */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
                        <div className="rounded-xl overflow-hidden mb-4 aspect-[16/10] bg-slate-100">
                            <img
                                src={listing?.images?.[0]?.imageUrl ?? "https://images.unsplash.com/photo-1586528116311-ad8ed7e66a54?q=80&w=800&auto=format&fit=crop"}
                                alt={listing?.metaData?.name ?? "Warehouse"}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <h2 className="text-[#0a6847] text-lg font-bold leading-tight mb-2">
                            {listing?.metaData?.name}
                        </h2>
                        <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                            {listing?.metaData?.description}
                        </p>
                        <div className="flex items-center gap-1 text-sm text-slate-700">
                            <div className="flex text-amber-400">
                                <Star size={16} fill="currentColor" />
                                <Star size={16} fill="currentColor" />
                                <Star size={16} fill="currentColor" />
                                <Star size={16} fill="currentColor" />
                                <div className="relative">
                                    <Star size={16} className="text-amber-400" />
                                    <div className="absolute inset-0 overflow-hidden w-1/2">
                                        <Star size={16} fill="currentColor" />
                                    </div>
                                </div>
                            </div>
                            <span className="font-medium ml-1">4.5</span>
                            <span className="text-slate-500">(24)</span>
                        </div>
                    </div>

                    {/* Pricing Card */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Pricing</h2>
                        <StyledDivider />

                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-3 text-sm mt-3">
                            <div className="flex justify-between">
                                <span className="font-semibold text-slate-800">Price / Pallet / Month</span>
                                <span className="text-slate-600">{listing?.specs?.pricing?.pricePerPalletPerMonth != null ? `SAR ${listing.specs.pricing.pricePerPalletPerMonth}` : "—"}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-semibold text-slate-800">Base Price</span>
                                <span className="text-slate-600">{listing?.specs?.pricing?.basePrice != null ? `SAR ${listing.specs.pricing.basePrice}` : "—"}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-semibold text-slate-800">Volume Discount</span>
                                <span className="text-slate-600">{listing?.specs?.pricing?.discounts?.volumeDiscountPercentage != null ? `${listing.specs.pricing.discounts.volumeDiscountPercentage}%` : "—"}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-semibold text-slate-800">Min Volume <span className="text-xs text-slate-400 font-light">(for discount)</span></span>
                                <span className="text-slate-600">{listing?.specs?.pricing?.discounts?.minimumVolume ?? "—"}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-semibold text-slate-800">Long-term Discount</span>
                                <span className="text-slate-600">{listing?.specs?.pricing?.discounts?.longTermDiscountPercentage != null ? `${listing.specs.pricing.discounts.longTermDiscountPercentage}%` : "—"}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="font-semibold text-slate-800">Min Duration <span className="text-xs text-slate-400 font-light">(for discount)</span></span>
                                <span className="text-slate-600">{listing?.specs?.pricing?.discounts?.minimumDuration != null ? `${listing.specs.pricing.discounts.minimumDuration} days` : "—"}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ListingDetailsView_Business;