"use client";

import WarehouseImageComponent from "../microComponents/WarehouseImageComponent";
import StarIcon from "@/components/common/icons/StarIcon";
import { MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import ReviewCard_Warehouse from "../microComponents/ReviewCard_Warehouse";
import EmptyState from "@/components/use-case/global/EmptyState";
import MapComponent from "../../Search/MapComponent";
import { composeAddress } from "@/lib/helpers";

interface IProps {
  data: any;
}

// warehouses?: Array<{
//     id: string;
//     name: string;
//     lat: number;
//     lng: number;
//     price: string;
//     storageType?: string;
//   }>;
//   center?: { lat: number; lng: number };
//   zoom?: number;

const WarehouseDetails = ({ data: warehouseDetails }: IProps) => {


  const dataForMap = {
    warehouses: [
      {
        id: warehouseDetails.id,
        name: warehouseDetails.name,
        lat: warehouseDetails.latitude,
        lng: warehouseDetails.longitude,
        price: warehouseDetails.price,
        storageType: warehouseDetails.storageType,
      }
    ],
    center: {
      lat: warehouseDetails.latitude,
      lng: warehouseDetails.longitude,
    },
    zoom: 7,
  }

  return (
    <section className="grow space-y-[48px] ">
      {/* */}
      <WarehouseImageComponent
        images={warehouseDetails?.images}
        storageType={warehouseDetails?.storageType}
        location={warehouseDetails?.location}
        status={warehouseDetails?.status}
      />

      {/* */}
      <div className="space-y-[16px]">
        <h2 className="text-xl font-bold text-[#0a6847]">
          About This Facility
        </h2>
        <p className="text-[16px] text-gray-700 leading-relaxed">
          {warehouseDetails?.aboutFacility}
        </p>
      </div>

      {/* */}
      <div className="space-y-[16px]">
        <h2 className="text-xl font-bold text-[#0a6847]">
          Location & Accessibility
        </h2>
        <div className="flex items-center gap-2 text-gray-600 mb-4">
          <MapPin size={18} className="text-[#0a6847]" />
          <span className="text-sm">
            {composeAddress(warehouseDetails, true)}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* Mock Map Placeholder */}
          <div className="rounded-2xl overflow-hidden border border-gray-200 h-[204px] md:h-full bg-slate-100 flex items-center justify-center">
            {/* <span className="text-gray-400 text-sm italic">
              Interactive Map View
            </span> */}
            <MapComponent warehouses={dataForMap.warehouses} center={dataForMap.center} zoom={dataForMap.zoom} zoomControl={false} showingResults={false} />
          </div>

          {/* Accessibility Table */}
          <div className="border border-gray-200 rounded-2xl overflow-hidden text-sm">
            <div className="flex justify-between p-4 border-b border-gray-100">
              <span className="font-bold text-gray-800">City Center</span>
              <span className="text-gray-600">18 km</span>
            </div>
            <div className="flex justify-between p-4 border-b border-gray-100">
              <span className="font-bold text-gray-800">Airport</span>
              <span className="text-gray-600">22 km</span>
            </div>
            <div className="flex justify-between p-4">
              <span className="font-bold text-gray-800">Highway Access</span>
              <span className="text-gray-600">Direct</span>
            </div>
          </div>
        </div>
      </div>

      {/* */}
      <div className="space-y-[24px]">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-[#0a6847]">
            Ratings & Reviews
          </h2>
          <div className="flex gap-2">
            <button className="p-2 border border-gray-200 rounded-full hover:bg-gray-50">
              <ChevronLeft size={20} className="text-gray-400" />
            </button>
            <button className="p-2 border border-gray-200 rounded-full hover:bg-gray-50">
              <ChevronRight size={20} className="text-[#0a6847]" />
            </button>
          </div>
        </div>

        {!warehouseDetails?.reviews ? (<EmptyState className="" title="No Reviews" description="Be the first to review this warehouse" />) :
          (
            <>
              <div className="flex  items-center  gap-4 border-b border-gray-100 rounded-lg px-5 py-3">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1 bg-amber">
                    {[...Array(4)].map((_, i) => (
                      <StarIcon key={i} />
                    ))}
                    <StarIcon />
                  </div>
                  <span className="text-2xl font-bold text-[#0a6847]">4.5</span>
                  <span className="text-gray-500 text-sm">(24 reviews)</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
                <ReviewCard_Warehouse
                  text="As a growing D2C brand in Riyadh, seasonal peaks used to be a nightmare. With FLX, we secured 50 air-conditioned pallet positions for Ramadan in minutes, not months. It's the agility we've always needed."
                  author="Ahmed S."
                  role="Founder of Desert Bloom E-commerce"
                />
                <ReviewCard_Warehouse
                  text="Navigating supply chain disruptions was a major challenge for us, seasonal peaks used to be a nightmare. With FLX, we managed to streamline our logistics significantly, reducing our delivery times by 30%."
                  author="Sara L."
                  role="CEO of EcoTech Innovations"
                />
                <ReviewCard_Warehouse
                  text="Navigating supply chain disruptions was a major challenge for us, seasonal peaks used to be a nightmare. With FLX, we managed to streamline our logistics significantly, reducing our delivery times by 30%."
                  author="Sara L."
                  role="CEO of EcoTech Innovations"
                />
                <ReviewCard_Warehouse
                  text="Navigating supply chain disruptions was a major challenge for us, seasonal peaks used to be a nightmare. With FLX, we managed to streamline our logistics significantly, reducing our delivery times by 30%."
                  author="Sara L."
                  role="CEO of EcoTech Innovations"
                />
              </div>
            </>
          )
        }
      </div>
    </section>
  );
};

export default WarehouseDetails;
