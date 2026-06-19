"use client";

import StarIcon from "@/components/common/icons/StarIcon";
import { MapPin, Minus } from "lucide-react";
import TypographyComponent from "@/components/common/TypographyComponent";
import { useRouter } from "next/navigation";
import { toggleWatchlistApi } from "@/api/index.api";
import { toast } from "sonner";
import { useState } from "react";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { useAppSelector } from "@/redux/hooks";
import { useAuth } from "@clerk/nextjs";

interface IProps {
  data: any;
}

const WarehouseSummary = ({ data: warehouseDetails }: IProps) => {
  const router = useRouter();
  const { isSignedIn } = useAuth();
  const userRole = useAppSelector((state) => state.app.role);
  const isBuyer = isSignedIn && userRole === "BUYER";
  const isSeller = isSignedIn && userRole === "SELLER";

  const [isAddedToWatchlist, setIsAddedToWatchlist] = useState(
    warehouseDetails?.isAddedToWatchlist || false,
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleBookingNavigation = () => {
    if (!isBuyer) {
      router.push("/login");
      return;
    }
    router.push(`/booking/${warehouseDetails.id}`);
  };

  const conposeAddress = (address: any) => {
    if (!address) return "";
    return `${address.city}, ${address.country}`;
  };

  const handleToggleWatchList = async () => {
    if (!isBuyer) {
      router.push("/login");
      return;
    }
    setIsLoading(true);
    try {
      const response = await toggleWatchlistApi({
        listingId: warehouseDetails.id,
      });
      if (response) {
        toast.success(
          `Successfully ${isAddedToWatchlist ? "removed from" : "added to"} watchlist`,
        );
        setIsAddedToWatchlist(!isAddedToWatchlist);
      }
    } catch (error: any) {
      toast.error(error?.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="flex flex-col lg:min-w-[400px] lg:max-w-[400px] space-y-6 p-4">
      {/* Title */}
      <TypographyComponent className="text-3xl font-bold text-[#0a6847] leading-tight">
        {warehouseDetails?.name}
      </TypographyComponent>

      {/* Ratings & Location */}
      <div className="space-y-3">
        <div className="flex items-center gap-1">
          <div className="flex gap-0.5">
            {[...Array(4)].map((_, i) => (
              <StarIcon key={i} />
            ))}
            <StarIcon /> {/* Half star logic if needed */}
          </div>
          <span className="text-sm font-medium text-gray-700 ml-1">
            4.5 (24)
          </span>
        </div>

        <div className="flex items-center gap-2 text-gray-600">
          <MapPin size={18} className="text-[#0a6847]" />
          <span className="text-sm">{conposeAddress(warehouseDetails)}</span>
        </div>
      </div>

      <p className="text-gray-600 leading-relaxed">
        {warehouseDetails?.description}
      </p>

      {/* Info Table */}
      <div className="border border-gray-200 rounded-2xl overflow-hidden">
        <div className="flex justify-between p-4 border-b border-gray-100">
          <span className="font-bold text-gray-800">Storage Type</span>
          <span className="text-gray-600">{warehouseDetails?.storageType}</span>
        </div>
        <div className="flex justify-between p-4 border-b border-gray-100">
          <span className="font-bold text-gray-800">Available Capacity</span>
          <span className="text-gray-600">
            {warehouseDetails?.remainingPaletteCapacity ??
              warehouseDetails?.availablePaletteCapacity}{" "}
            Pallets
          </span>
        </div>
        <div className="flex justify-between p-4">
          <span className="font-bold text-gray-800">Min Duration</span>
          <span className="text-gray-600">{warehouseDetails?.minDuration}</span>
        </div>
      </div>

      {/* Pricing and Actions */}
      <div className="pt-4 space-y-4">
        <div>
          <p className="text-sm font-bold text-gray-800 mb-1">Starting at</p>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-gray-900">
              SAR {warehouseDetails?.costDetails?.ratePerPallet}
            </span>
            <span className="text-sm text-gray-500">/ Pallet / Month</span>
          </div>
          <p className="text-xs text-gray-400 mt-2">
            Pricing is indicative. Final rates may vary based on volume and
            duration.
          </p>
        </div>

        {/* Book Now and add to watchlist buttons */}
        <div className="space-y-3">
          {!isSeller && (
            <button
              onClick={handleBookingNavigation}
              className="w-full bg-[#0a6847] text-white py-4 rounded-xl font-bold hover:bg-[#085a35] transition-colors"
            >
              Book Now
            </button>
          )}
          {!isSeller && (
            <button
              disabled={isLoading}
              onClick={handleToggleWatchList}
              className={`w-full rounded-xl font-bold transition-colors py-4 flex justify-center items-center ${isAddedToWatchlist ? "bg-primary hover:bg-primary/90 border border-primary text-white " : "bg-white hover:bg-gray-50  border border-[#0a6847] text-[#0a6847] "}`}
            >
              {isLoading ? (
                <div className="h-6">
                  <DotLoader size="sm" color="default" />
                </div>
              ) : isAddedToWatchlist ? (
                <div className="flex gap-2 justify-center items-center ">
                  <Minus
                    size={20}
                    className="text-[#0a6847] rounded-full bg-white  text-[#0a6847] p-1"
                  />
                  <span>Remove from Watchlist</span>
                </div>
              ) : (
                <div className="w-full ">Add to Watchlist</div>
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default WarehouseSummary;

interface Image {
  id: string;
  imageUrl: string;
}

interface Review {
  id: string;
  userId: string;
  userName: string;
  userDesignation?: string;
  userCompany?: string;
  userAvatarUrl?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

interface WarehouseDetails {
  id: string;
  images: Image[];
  metaData: {
    name: string;
    description: string;
    aboutFacility: string;
  };
  specs: {
    storage: {
      storageType: string;
      status: string;

      palletUnit: string;
      palletType: string;

      maxPalletHeight: number;
      maximumTemperature: number;

      allowedGeneralGoods: boolean;
      allowedHazardousMaterial: boolean;
    };

    capacity: {
      totalPalletCapacity: number;
      availablePalletCapacity: number;
      remainingPalletCapacity: number;

      minimumBookingQuantity: number;
      minimumDurationInNumberOfDays: number;

      availabilityStartDate: string;
      availabilityEndDate: string;
    };

    pricing: {
      pricePerPalletPerMonth: number;
      basePrice: number;

      inboundHandlingFee: number;
      outboundHandlingFee: number;

      discounts: {
        volumeDiscounts: number | null;
        minimumVolume: number | null;

        longTermDiscounts: number | null;
        minimumDuration: number | null;
      };

      costDetails: {
        storagePallets: number;
        ratePerPallet: number;
        monthlyCost: number;
        durationMonths: number;
        subtotal: number;

        volumeDiscountPercentage: number | null;
        minimumVolumeForDiscount: number | null;

        longTermDiscountPercentage: number | null;
        minimumDurationForDiscount: number | null;
      };
    };

    transport: {
      transportType: string | null;
      transportCoverageArea: string | null;
      transportPricing: number | null;
      transportFee: number | null;
    };
  };
  location: {
    lat: number;
    lng: number;
    name: string;
    address: {
      line1: string;
      line2: string;
      city: string;
      state: string;
      country: string;
      zipCode: string;
    };
    nearby: {
      cityCenter?: string;
      airportDistance?: string;
      // seaportDistance?: string;
      highwayAccess?: string;
    };
  };
  ratingAndReviews: {
    total: number;
    averageRating: number;
    reviews: Review[];
  };
  flags: {
    isWatchlisted: boolean;
    isAvailable: boolean;
    isVerified: boolean;
  };
}

interface Location {
  id: string;
  name: string;
  lat: number;
  lng: number;
  price: string;
  storageType?: string;
}

interface Warehouses {
  data: WarehouseDetails[];
  mapsData: {
    locations: Location[];
    center: { lat: number; lng: number };
    zoom: number;
  };
}

// SINGLE WAREHOUSE DATA

// [
//   {
//     "id": "66307a3a-ee84-4ec4-a8c3-1b463bfa4521",
//     "location": "Dammam East Facility (Industrial Zone, Dammam, Saudi Arabia)",
//     "description": "Secure, temperature-controlled warehouse with flexible monthly capacity.",
//     "aboutFacility": "This facility is located in Dammam's Industrial Zone, offering modern infrastructure for storage and distribution. It is ideal for businesses that need climate-controlled storage and scalable space options.",
//     "storageType": "COLD",
//     "palletUnit": "PALLET",
//     "palletType": "EURO",
//     "maxPalletHeight": 120,
//     "maximumTemperature": 22,
//     "allowedGeneralGoods": true,
//     "allowedHazardousMaterial": false,
//     "totalPaletteCapacity": 1200,
//     "availablePaletteCapacity": 1000,
//     "minimumBookingQuantity": 30,
//     "minimumDurationInNumberOfDays": 29,
//     "remainingPaletteCapacity": 1000,
//     "pricePerPalletePerMonth": 100,
//     "basePrice": 100000,
//     "availabilityStartDate": "2026-04-24",
//     "availabilityEndDate": "2026-12-23",
//     "volumeDiscounts": null,
//     "minimumVolume": null,
//     "longTermDiscounts": null,
//     "minimumDuration": null,
//     "inboundHandlingFee": 10,
//     "outboundHandlingFee": 14,
//     "transportType": null,
//     "transportCoverageArea": null,
//     "transportPricing": null,
//     "transportFee": null,
//     "status": "available",
//     "costDetails": {
//       "storagePallets": 1000,
//       "ratePerPallet": 100,
//       "monthlyCost": 100000,
//       "durationMonths": 1,
//       "subtotal": 100000,
//       "volumeDiscountPercentage": null,
//       "minimumVolumeForDiscount": null,
//       "longTermDiscountPercentage": null,
//       "minimumDurationForDiscount": null
//     },
//     "images": [
//       {
//         "id": "1a917fc0-8a41-491a-8843-c0ac98c819be",
//         "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776936083/verification/zc0l68jggplevsmuhzlh.jpg"
//       },
//       {
//         "id": "60d4ef33-f90e-48e0-968c-dbdc19009d2d",
//         "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776936084/verification/q6yue817hnifxjkdjyoz.jpg"
//       },
//       {
//         "id": "db7e019c-8cb0-4231-99be-8f05ae028879",
//         "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776936083/verification/bwfssq5hnojjv60jgxrc.jpg"
//       }
//     ]
//   }
// ]

// ARRAY
// {
//     "data": [
//         {
//             "id": "66307a3a-ee84-4ec4-a8c3-1b463bfa4521",
//             "location": "Dammam East Facility (Industrial Zone, Dammam, Saudi Arabia)",
//             "description": "Secure, temperature-controlled warehouse with flexible monthly capacity.",
//             "aboutFacility": "This facility is located in Dammam's Industrial Zone, offering modern infrastructure for storage and distribution. It is ideal for businesses that need climate-controlled storage and scalable space options.",
//             "storageType": "COLD",
//             "palletUnit": "PALLET",
//             "palletType": "EURO",
//             "maxPalletHeight": 120,
//             "maximumTemperature": 22,
//             "allowedGeneralGoods": true,
//             "allowedHazardousMaterial": false,
//             "totalPaletteCapacity": 1200,
//             "availablePaletteCapacity": 1000,
//             "minimumBookingQuantity": 30,
//             "minimumDurationInNumberOfDays": 29,
//             "remainingPaletteCapacity": 1000,
//             "pricePerPalletePerMonth": 100,
//             "basePrice": 100000,
//             "availabilityStartDate": "2026-04-24",
//             "availabilityEndDate": "2026-12-23",
//             "volumeDiscounts": null,
//             "minimumVolume": null,
//             "longTermDiscounts": null,
//             "minimumDuration": null,
//             "inboundHandlingFee": 10,
//             "outboundHandlingFee": 14,
//             "transportType": null,
//             "transportCoverageArea": null,
//             "transportPricing": null,
//             "transportFee": null,
//             "status": "available",
//             "costDetails": {
//                 "storagePallets": 1000,
//                 "ratePerPallet": 100,
//                 "monthlyCost": 100000,
//                 "durationMonths": 1,
//                 "subtotal": 100000,
//                 "volumeDiscountPercentage": null,
//                 "minimumVolumeForDiscount": null,
//                 "longTermDiscountPercentage": null,
//                 "minimumDurationForDiscount": null
//             },
//             "images": [
//                 {
//                     "id": "db7e019c-8cb0-4231-99be-8f05ae028879",
//                     "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776936083/verification/bwfssq5hnojjv60jgxrc.jpg"
//                 },
//                 {
//                     "id": "60d4ef33-f90e-48e0-968c-dbdc19009d2d",
//                     "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776936084/verification/q6yue817hnifxjkdjyoz.jpg"
//                 },
//                 {
//                     "id": "1a917fc0-8a41-491a-8843-c0ac98c819be",
//                     "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776936083/verification/zc0l68jggplevsmuhzlh.jpg"
//                 }
//             ]
//         },
//         {
//             "id": "a3c1ff4a-4d0a-491c-a1b7-94b2a008de51",
//             "location": "Riyadh North Facility (Industrial Zone, Riyadh, Saudi Arabia)",
//             "description": "Secure, temperature-controlled warehouse with flexible monthly capacity.",
//             "aboutFacility": "This facility is located in Dammam's Industrial Zone, offering modern infrastructure for storage and distribution. It is ideal for businesses that need climate-controlled storage and scalable space options.",
//             "storageType": "COLD",
//             "palletUnit": "PALLET",
//             "palletType": "EURO",
//             "maxPalletHeight": 100,
//             "maximumTemperature": 25,
//             "allowedGeneralGoods": true,
//             "allowedHazardousMaterial": false,
//             "totalPaletteCapacity": 1500,
//             "availablePaletteCapacity": 1500,
//             "minimumBookingQuantity": 10,
//             "minimumDurationInNumberOfDays": 29,
//             "remainingPaletteCapacity": 1500,
//             "pricePerPalletePerMonth": 50,
//             "basePrice": 75000,
//             "availabilityStartDate": "2026-04-23",
//             "availabilityEndDate": "2026-12-22",
//             "volumeDiscounts": null,
//             "minimumVolume": null,
//             "longTermDiscounts": null,
//             "minimumDuration": null,
//             "inboundHandlingFee": 20,
//             "outboundHandlingFee": 20,
//             "transportType": "Truck",
//             "transportCoverageArea": "NATIONAL",
//             "transportPricing": null,
//             "transportFee": 50,
//             "status": "available",
//             "costDetails": {
//                 "storagePallets": 1500,
//                 "ratePerPallet": 50,
//                 "monthlyCost": 75000,
//                 "durationMonths": 1,
//                 "subtotal": 75000,
//                 "volumeDiscountPercentage": null,
//                 "minimumVolumeForDiscount": null,
//                 "longTermDiscountPercentage": null,
//                 "minimumDurationForDiscount": null
//             },
//             "images": [
//                 {
//                     "id": "00a54655-63c7-4c86-904d-cccd7e603367",
//                     "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776849503/verification/mq5drj8vhk0jykrrc6dh.jpg"
//                 }
//             ]
//         },
//         {
//             "id": "3fcba47b-0ad5-4532-8338-019f2cfd3d62",
//             "location": "Jeddah South Facility (Industrial Zone, Jeddah, Saudi Arabia)",
//             "description": "Secure, temperature-controlled warehouse with flexible monthly capacity.",
//             "aboutFacility": "This facility is located in Dammam's Industrial Zone, offering modern infrastructure for storage and distribution. It is ideal for businesses that need climate-controlled storage and scalable space options.",
//             "storageType": "COLD",
//             "palletUnit": "PALLET",
//             "palletType": "EURO",
//             "maxPalletHeight": 300,
//             "maximumTemperature": 30,
//             "allowedGeneralGoods": true,
//             "allowedHazardousMaterial": false,
//             "totalPaletteCapacity": 1500,
//             "availablePaletteCapacity": 1500,
//             "minimumBookingQuantity": 50,
//             "minimumDurationInNumberOfDays": 30,
//             "remainingPaletteCapacity": 1500,
//             "pricePerPalletePerMonth": 50,
//             "basePrice": 75000,
//             "availabilityStartDate": "2026-04-23",
//             "availabilityEndDate": "2026-12-07",
//             "volumeDiscounts": null,
//             "minimumVolume": null,
//             "longTermDiscounts": null,
//             "minimumDuration": null,
//             "inboundHandlingFee": 10,
//             "outboundHandlingFee": 10,
//             "transportType": null,
//             "transportCoverageArea": null,
//             "transportPricing": null,
//             "transportFee": null,
//             "status": "available",
//             "costDetails": {
//                 "storagePallets": 1500,
//                 "ratePerPallet": 50,
//                 "monthlyCost": 75000,
//                 "durationMonths": 1,
//                 "subtotal": 75000,
//                 "volumeDiscountPercentage": null,
//                 "minimumVolumeForDiscount": null,
//                 "longTermDiscountPercentage": null,
//                 "minimumDurationForDiscount": null
//             },
//             "images": [
//                 {
//                     "id": "1671dafd-5d21-4d0e-9025-27b11139a431",
//                     "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776848530/verification/l6boco8p4qg05fdfv2f2.jpg"
//                 },
//                 {
//                     "id": "821395a7-9c59-4df5-9439-e630c2142e1d",
//                     "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776848531/verification/r2ahhfuhgmly2fd4laxn.jpg"
//                 },
//                 {
//                     "id": "c12c0da5-816e-4b6f-86c9-26c0acb69937",
//                     "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776848530/verification/jw23jvzwozbj3zp5ood4.jpg"
//                 }
//             ]
//         },
//         {
//             "id": "cb81c82a-3a5f-4795-bc71-45474b2d10fc",
//             "location": "Jeddah South Facility (Industrial Zone, Jeddah, Saudi Arabia)",
//             "description": "Secure, temperature-controlled warehouse with flexible monthly capacity.",
//             "aboutFacility": "This facility is located in Dammam's Industrial Zone, offering modern infrastructure for storage and distribution. It is ideal for businesses that need climate-controlled storage and scalable space options.",
//             "storageType": "COLD",
//             "palletUnit": "CUBIC_METER",
//             "palletType": "EURO",
//             "maxPalletHeight": 220,
//             "maximumTemperature": 30,
//             "allowedGeneralGoods": true,
//             "allowedHazardousMaterial": false,
//             "totalPaletteCapacity": 1500,
//             "availablePaletteCapacity": 1000,
//             "minimumBookingQuantity": 10,
//             "minimumDurationInNumberOfDays": 10,
//             "remainingPaletteCapacity": 1000,
//             "pricePerPalletePerMonth": 25,
//             "basePrice": 25000,
//             "availabilityStartDate": "2026-04-23",
//             "availabilityEndDate": "2026-05-10",
//             "volumeDiscounts": null,
//             "minimumVolume": null,
//             "longTermDiscounts": null,
//             "minimumDuration": null,
//             "inboundHandlingFee": 5,
//             "outboundHandlingFee": 5,
//             "transportType": null,
//             "transportCoverageArea": null,
//             "transportPricing": null,
//             "transportFee": null,
//             "status": "available",
//             "costDetails": {
//                 "storagePallets": 1000,
//                 "ratePerPallet": 25,
//                 "monthlyCost": 25000,
//                 "durationMonths": 1,
//                 "subtotal": 25000,
//                 "volumeDiscountPercentage": null,
//                 "minimumVolumeForDiscount": null,
//                 "longTermDiscountPercentage": null,
//                 "minimumDurationForDiscount": null
//             },
//             "images": [
//                 {
//                     "id": "52083440-3814-4bd9-8520-7f712ba5df0f",
//                     "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776843725/verification/yjte3c9faf1kqlxtgywq.jpg"
//                 },
//                 {
//                     "id": "1fcb3906-1415-4e34-b3f4-8f10beca9d10",
//                     "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776843725/verification/ywx8delz66exlf2xjlvo.jpg"
//                 },
//                 {
//                     "id": "b322c852-ef7e-4944-83f8-b7d2a8f18268",
//                     "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776843725/verification/cmhvaipo19lgo8oositm.jpg"
//                 }
//             ]
//         },
//         {
//             "id": "39547755-04ed-42a2-bacd-c273327b0508",
//             "location": "Dammam East Facility (Industrial Zone, Dammam, Saudi Arabia)",
//             "description": "Secure, temperature-controlled warehouse with flexible monthly capacity.",
//             "aboutFacility": "This facility is located in Dammam's Industrial Zone, offering modern infrastructure for storage and distribution. It is ideal for businesses that need climate-controlled storage and scalable space options.",
//             "storageType": "COLD",
//             "palletUnit": "CUBIC_METER",
//             "palletType": "EURO",
//             "maxPalletHeight": 210,
//             "maximumTemperature": 25,
//             "allowedGeneralGoods": false,
//             "allowedHazardousMaterial": true,
//             "totalPaletteCapacity": 1200,
//             "availablePaletteCapacity": 900,
//             "minimumBookingQuantity": 57,
//             "minimumDurationInNumberOfDays": 34,
//             "remainingPaletteCapacity": 900,
//             "pricePerPalletePerMonth": 116,
//             "basePrice": 104400,
//             "availabilityStartDate": "2026-04-22",
//             "availabilityEndDate": "2026-06-30",
//             "volumeDiscounts": null,
//             "minimumVolume": null,
//             "longTermDiscounts": null,
//             "minimumDuration": null,
//             "inboundHandlingFee": 50,
//             "outboundHandlingFee": null,
//             "transportType": null,
//             "transportCoverageArea": null,
//             "transportPricing": null,
//             "transportFee": null,
//             "status": "available",
//             "costDetails": {
//                 "storagePallets": 900,
//                 "ratePerPallet": 116,
//                 "monthlyCost": 104400,
//                 "durationMonths": 2,
//                 "subtotal": 208800,
//                 "volumeDiscountPercentage": null,
//                 "minimumVolumeForDiscount": null,
//                 "longTermDiscountPercentage": null,
//                 "minimumDurationForDiscount": null
//             },
//             "images": [
//                 {
//                     "id": "1dd4f22b-d03a-4063-976c-e718f287344f",
//                     "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776777631/verification/h2eas4ami62oxleqns3g.png"
//                 },
//                 {
//                     "id": "66f863cd-63c4-495f-a1d6-bbc89ab649c5",
//                     "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776775870/verification/lyogvn9xmavqs23ry5mu.png"
//                 },
//                 {
//                     "id": "9da8ca4f-5278-40c1-95a8-20932ddf07ba",
//                     "imageUrl": "https://res.cloudinary.com/dgrktphky/image/upload/v1776775869/verification/ymedzegp6fqocjbqyccx.jpg"
//                 }
//             ]
//         }
//     ],
//     "total": 5,
//     "page": 1,
//     "limit": 15,
//     "totalPages": 1,
//     "requestedPallets": null
// }
