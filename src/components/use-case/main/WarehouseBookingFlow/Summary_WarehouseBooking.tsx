"use client";

import StarIcon from "@/components/common/icons/StarIcon";
import { MapPin } from "lucide-react";
import TypographyComponent from "@/components/common/TypographyComponent";
import ImageComponent from "@/components/common/ImageComponent";
import InfoTable from "@/components/use-case/main/WarehouseBookingFlow/InfoTable";
import { WarehouseImage } from "@/lib/imports/assets";
import { useAppSelector } from "@/redux/hooks";
import {
  selectListingData,
  selectListingLoading,
} from "@/redux/features/customer(buyer)/bookingSlice";
import DotLoader from "@/components/common/microComponents/DotLoader";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "";

const Summary_WarehouseBooking = () => {
  const listingData = useAppSelector(selectListingData);
  const listingLoading = useAppSelector(selectListingLoading);


  const imageUrl =
    listingData?.images?.[0]?.imageUrl
      ? listingData.images[0].imageUrl.startsWith("http")
        ? listingData.images[0].imageUrl
        : `${BASE_URL}${listingData.images[0].imageUrl}`
      : WarehouseImage.src;

  if (listingLoading) {
    return (
      <section className="flex flex-col lg:min-w-[400px] lg:max-w-[400px] items-center justify-center py-20">
        <DotLoader size="md" color="primary" />
      </section>
    );
  }

  return (
    <section className="flex flex-col lg:min-w-[400px] lg:max-w-[400px] space-y-6">
      {/* Image */}
      <div>
        <ImageComponent
          source={imageUrl}
          altText={listingData?.location || "Warehouse"}
          width={282}
          height={200}
          className="w-full h-50 rounded-lg"
          objectFit="cover"
        />
      </div>

      {/* Title */}
      <TypographyComponent className="text-3xl font-bold text-[#0a6847] leading-tight">
        {listingData?.name
          ? `${listingData.name}`
          : "Warehouse Storage Facility"}
      </TypographyComponent>

      {/* Ratings & Location */}
      <div className="space-y-3">
        <div className="flex items-center gap-1">
          <div className="flex gap-0.5">
            {[...Array(4)].map((_, i) => <StarIcon key={i} />)}
            <StarIcon />
          </div>
          <span className="text-sm font-medium text-gray-700 ml-1">4.5 (24)</span>
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <MapPin size={18} className="text-[#0a6847]" />
          <span className="text-sm">{`${listingData?.streetAddress}, ${listingData?.city}, ${listingData?.country}` || "—"}</span>
        </div>
      </div>

      <InfoTable />
    </section>
  );
};

export default Summary_WarehouseBooking;
