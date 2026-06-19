"use client";

import { MapPin, ChevronLeft, ChevronRight, XIcon } from "lucide-react";
import StyledDivider from "@/components/common/StyledDivider";
import TickIcon from "@/components/common/icons/TickIcon";
import Checkbox from "@/components/common/Checkbox";
import { useEffect, useState } from "react";
import SuccessAlert from "@/components/common/macroComponents/SuccessAlert";
import { useRouter } from "next/navigation";
import {
  AvailableNow_Badge,
  Simple_Badge,
  VerifiedFacility_Badge,
} from "@/lib/imports/components";
import { getDraftListingApi, publishListingApi, PublishListingResponse } from "@/api/seller(warehouse)/listing.api";
import { useAppSelector } from "@/redux/hooks";
import { RootState } from "@/redux/store";
import { useDispatch } from "react-redux";
import { resetListing, setCurrentStep, setListingId } from "@/redux/features/warehouse(seller)/newListingSlice";
import { toast } from "sonner";

// types
interface Image {
  id: string;
  imageUrl: string;
}

interface Location {
  // warehouseLocation: string;
  name: string;
  streetAddress: string;
  city: string;
  postCode: number;
  country: string;
  description: string;
  aboutFacility: string;
}

interface StorageDetails {
  storageType: string;
  minimumTemperature: number;
  maximumTemperature: number;
  unitOfMeasurement: string;
  palletType: string;
  maxPalletHeight: number;
  allowedGeneralGoods: boolean;
  allowedHazardousGoods: boolean;
}

interface CapacityAndAvailability {
  totalPaletteCapacity: number;
  availablePaletteCapacity: number;
  minimumBookingQuantity: number;
  minimumDurationInNumberOfDays: number;
  availabilityStartDate: string;
  availabilityEndDate: string;
}

interface Pricing {
  basePrice: number;
  volumeDiscount: {
    available: boolean;
    minimumVolume: number | null;
    minimumVolumeThreshold: number | null;
    discountPercentage: number | null;
  };
  longTermDiscount: {
    available: boolean;
    minimumDuration: number | null;
    maximumDurationThreshold: number | null;
    discountPercentage: number | null;
  };
}

interface OperationsAndSLAs {
  inboundHandling: {
    supported: boolean;
    fee: number | null;
  };
  outboundHandling: {
    supported: boolean;
    fee: number | null;
  };
  transport: {
    required: boolean;
    type: string | null;
    coverageArea: string | null;
    pricing: string | null;
    fee: number | null;
  };
}

interface ListingData {
  id: string;
  sellerId: string;
  isPublished: boolean;
  createdAt: string;
  location: Location;
  storageDetails: StorageDetails;
  capacityAndAvailability: CapacityAndAvailability;
  pricing: Pricing;
  operationsAndSLAs: OperationsAndSLAs;
  media: {
    images: Image[];
  };
}


const INITIAL_LISTING_DATA: ListingData = {
  location: {
    // warehouseLocation: "",
    name: "",
    streetAddress: "",
    city: "",
    postCode: 0,
    country: "",
    description: "",
    aboutFacility: "",
  },
  storageDetails: {
    storageType: "",
    minimumTemperature: 0,
    maximumTemperature: 0,
    unitOfMeasurement: "",
    palletType: "",
    maxPalletHeight: 0,
    allowedGeneralGoods: false,
    allowedHazardousGoods: false,
  },
  capacityAndAvailability: {
    totalPaletteCapacity: 0,
    availablePaletteCapacity: 0,
    minimumBookingQuantity: 0,
    minimumDurationInNumberOfDays: 0,
    availabilityStartDate: "",
    availabilityEndDate: "",
  },
  pricing: {
    basePrice: 0,
    volumeDiscount: {
      available: false,
      minimumVolume: 0,
      minimumVolumeThreshold: 0,
      discountPercentage: 0,
    },
    longTermDiscount: {
      available: false,
      minimumDuration: 0,
      maximumDurationThreshold: 0,
      discountPercentage: 0,
    },
  },
  operationsAndSLAs: {
    inboundHandling: {
      supported: false,
      fee: 0,
    },
    outboundHandling: {
      supported: false,
      fee: 0,
    },
    transport: {
      required: false,
      type: "",
      coverageArea: "",
      pricing: "",
      fee: 0,
    },
  },
  media: {
    images: [],
  },
  id: "",
  sellerId: "",
  isPublished: false,
  createdAt: "",
}

// {
//   location: {
//     warehouseLocation: "",
//     description: "",
//     aboutFacility: "",
//   }
//   storageDetails: {
//     storageType: "",
//     minimumTemperature: "",
//     maximumTemperature: "",
//     unitOfMeasurement: "",
//     palletType: "",
//     maxPalletHeight: "",
//     allowedGeneralGoods: boolean;
//     allowedHazardousGoods: boolean;
//   },
//   capacityAndAvailability: {
//     totalPaletteCapacity: "",
//     availablePaletteCapacity: "",
//     minimumBookingQuantity: "",
//     minimumDurationInNumberOfDays: "",
//     availabilityStartDate: "",
//     availabilityEndDate: "",
//   },
//   pricing: {
//     basePrice: "",
//     volumeDiscount: {
//       available: boolean,
//       minimumVolume: "",
//       minimumVolumeThreshold: "",
//       discountPercentage: "",
//     },
//     longTermDiscount: {
//       available: boolean,
//       minimumDuration: "",
//       maximumDurationThreshold: "",
//       discountPercentage: "",
//     },
//   },
//   operationsAndSLAs: {
//     inboundHandling: {
//       supported: boolean,
//       fee: "",
//     },
//     outboundHandling: {
//       supported: boolean,
//       fee: "",
//     },
//     transport: {
//       required: boolean,
//       type: "",
//       coverageArea: "",
//       pricing: "",
//       fee: "",
//     },
//   },
//   media: {
//     images: [],
//   },

// }
// ─── Review Row ───────────────────────────────────────────────────────────────

const ReviewRow = ({
  label,
  value,
  isLast = false,
}: {
  label: string;
  value: React.ReactNode;
  isLast?: boolean;
}) => (
  <div
    className={`flex justify-between items-center p-4 text-sm ${!isLast ? "border-b border-slate-100" : ""
      }`}
  >
    <span className="font-semibold text-slate-800">{label}</span>
    <span className="text-slate-600 text-right">{value}</span>
  </div>
);


// ─── Main Component ───────────────────────────────────────────────────────────

const Step7_ReviewsAndPublish = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const [listingData, setListingData] = useState<ListingData>(INITIAL_LISTING_DATA);
  const [checked, setChecked] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const listingId = useAppSelector((state: RootState) => state.newListing.listingId);
  const step6Data = useAppSelector((state: RootState) => state.newListing.formData.step6);

  // useEffect(() => {
  //   dispatch(setListingId("e759305c-bc95-4b94-bc1d-71478fae64dd"))
  // }, []);

  useEffect(() => {
    const fetchListingData = async (id: string) => {
      if (id) {
        const fetchedListingDetails: any = await getDraftListingApi(id);
        setListingData(fetchedListingDetails);
      }
    }

    if (listingId) {
      fetchListingData(listingId);
      // setListingData(fetchedListingDetails);
    }
  }, [listingId])

  // async function fetchListingData(id: string) {
  //   try {
  //     const res = await getDraftListingApi(id);
  //     console.log(res);
  //     return res;
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }

  // ─── HELPERS ────────────────────────────────────────────────────────────────

  const getUnitOfMeasurement = (unit: string) => {
    switch (unit) {
      case "CUBIC_METER":
        return "m³";
      case "SQUARE_METER":
        return "m²";
      case "CUBIC_FEET":
        return "ft³";
      case "SQUARE_FEET":
        return "ft²";
      default:
        return unit;
    }
  };

  const conposeAddress = (address: any) => {
    if (!address) return "";
    return `${address.city}, ${address.country}`;
  }

  // ─── HELPERS END ────────────────────────────────────────────────────────────────

  const handlePublish = async () => {
    if (!checked) return;
    try {
      await publishListingApi(listingId);
      setIsSuccessOpen(true);
      dispatch(setCurrentStep(8));

      toast.success("Listing published successfully");

      dispatch(resetListing());

      router.push("/business/listings");
    } catch (error: any) {
      toast.error("Failed to publish listing", {
        description: error.message || "Please try again",
      });
    }
  };

  const handleBack = () => {
    router.push("/business/listings/new/6");
  };

  const handlePreviousImage = () => {
    // handle previous image
    // if current image index is 0, then do nothing
    // else, decrement current image index
    if (currentImageIndex === 0) return;
    setCurrentImageIndex(currentImageIndex - 1);
  };

  const handleNextImage = () => {
    // handle next image
    // if current image index is last image index, then do nothing
    // else, increment current image index
    if (currentImageIndex === listingData?.media?.images?.length - 1) return;
    setCurrentImageIndex(currentImageIndex + 1);
  };


  // ─── Sub-sections ─────────────────────────────────────────────────────────────

  const LocationAndAccessibility = () => (
    <section className="space-y-4">
      <h3 className="text-lg font-semibold text-[#0a6847]">
        Location &amp; Accessibility
      </h3>
      <div className="flex items-center gap-2 text-slate-600">
        <MapPin size={16} className="text-[#0a6847] shrink-0" />
        <span className="text-sm">
          {/* Riyadh 2nd Industrial City, Saudi Arabia */}
          {conposeAddress(listingData.location)}
        </span>
      </div>
      {/* Map placeholder */}
      <div className="bg-slate-100 rounded-2xl h-40 w-full border border-slate-200 flex items-center justify-center">
        <span className="text-slate-300 font-bold text-3xl uppercase tracking-tighter italic opacity-70">
          Map View
        </span>
      </div>
      {/* Distance table */}
      <div className="rounded-xl border border-slate-200 overflow-hidden">
        {[
          { label: "City Center", value: "18 km" },
          { label: "Airport", value: "22 km" },
          { label: "Highway Access", value: "Direct" },
        ].map((row, i, arr) => (
          <ReviewRow key={row.label} label={row.label} value={row.value} isLast={i === arr.length - 1} />
        ))}
      </div>
    </section>
  );

  const StorageConfiguration = () => (
    <section className="space-y-4">
      <h3 className="text-xl font-semibold text-[#0a6847]">
        Storage Configuration
      </h3>
      <div className="border border-slate-200 rounded-2xl overflow-hidden">
        {[
          { k: "Storage Type", v: `${listingData.storageDetails.storageType}` },
          { k: "Temperature Range", v: `${listingData.storageDetails.minimumTemperature} - ${listingData.storageDetails.maximumTemperature} C` },
          { k: "Measurement Unit", v: `${getUnitOfMeasurement(listingData.storageDetails.unitOfMeasurement)}` },
          { k: "Total Available Capacity", v: `${listingData.capacityAndAvailability.totalPaletteCapacity} Pallets` },
          { k: "Minimum Booking Size", v: `${listingData.capacityAndAvailability.minimumBookingQuantity} Pallets` },
          { k: "Pallet Type", v: `${listingData.storageDetails.palletType}` },
          { k: "Max Pallet Height", v: `${listingData.storageDetails.maxPalletHeight} ${getUnitOfMeasurement(listingData.storageDetails.unitOfMeasurement)}` },
          { k: "Available Capacity", v: `${listingData.capacityAndAvailability.availablePaletteCapacity} Pallets` },
          { k: "General Goods", v: `${listingData.storageDetails.allowedGeneralGoods ? "YES" : "NO"}` },
          { k: "Hazardous Materials", v: `${listingData.storageDetails.allowedHazardousGoods ? "YES" : "NO"}` },
          // { k: "Min Duration", v: `${listingData.pricing.longTermDiscount.minimumDuration} Days` },
        ].map((row, i, arr) => (
          <ReviewRow key={row.k} label={row.k} value={row.v} isLast={i === arr.length - 1} />
        ))}
      </div>
    </section>
  );

  const OperationsAndHandling = () => (
    <section className="space-y-4">
      <h3 className="text-xl font-semibold text-[#0a6847]">
        Operations &amp; Handling
      </h3>
      <div className="space-y-4">
        {/* Inbound */}
        <div className="space-y-2">
          {listingData.operationsAndSLAs.inboundHandling.supported ? (
            <>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <TickIcon />
                <span>Inbound Handling Supported</span>
              </div>
              <div className="border border-slate-200 rounded-xl">
                <ReviewRow label="Fee" value={`SAR ${listingData.operationsAndSLAs.inboundHandling.fee} per pallet`} isLast />
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <XIcon size={20} className="text-red-800 rounded-full bg-red-100 p-0.5" />
              <span className="text-red-950">Inbound Handling Not Supported</span>
            </div>
          )}
        </div>

        {/* Outbound */}
        <div className="space-y-2">
          {listingData.operationsAndSLAs.outboundHandling.supported ? (
            <>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <TickIcon />
                <span>Outbound Handling Supported</span>
              </div>
              <div className="border border-slate-200 rounded-xl">
                <ReviewRow label="Fee" value={`SAR ${listingData.operationsAndSLAs.outboundHandling.fee} per pallet`} isLast />
              </div>

            </>
          ) : (
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <XIcon size={20} className="text-red-800 rounded-full bg-red-100 p-0.5" />
              <span className="text-red-950">Outbound Handling Not Supported</span>
            </div>
          )}
        </div>

        {/* Transport */}
        <div className="space-y-2">
          {listingData.operationsAndSLAs.transport.required ? (
            <>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <TickIcon />
                <span>Transport Required</span>
              </div>
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                {[
                  { k: "Transport Type", v: listingData.operationsAndSLAs.transport.type },
                  { k: "Coverage Area", v: listingData.operationsAndSLAs.transport.coverageArea },
                  { k: "Transport Pricing", v: listingData.operationsAndSLAs.transport.pricing },
                  { k: "Transport Fees", v: `SAR ${listingData.operationsAndSLAs.transport.fee} per trip` },
                ].map((row, i, arr) => (
                  <ReviewRow key={row.k} label={row.k} value={row.v} isLast={i === arr.length - 1} />
                ))}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
              <XIcon size={20} className="text-red-800 rounded-full bg-red-100 p-0.5" />
              <span className="text-red-950">Transport Not Required</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );

  const PricingReview = () => (
    <div className="space-y-6">
      {/* Base Pricing */}
      <section className="space-y-3">
        <h3 className="text-xl font-semibold text-[#0a6847]">Pricing</h3>
        <div className="border border-slate-200 rounded-2xl overflow-hidden">
          <ReviewRow label="Base Pricing" value={`SAR ${listingData.pricing.basePrice} / pallet / month`} isLast />
        </div>
      </section>

      {/* Volume Discounts */}
      {listingData.pricing.volumeDiscount.available && (
        <section className="space-y-3">
          <h3 className="text-xl font-semibold text-[#0a6847]">Volume Discounts</h3>
          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            <ReviewRow label="Minimum Volume" value={`${listingData.pricing.volumeDiscount.minimumVolumeThreshold} pallets`} />
            <ReviewRow label="Discount" value="(!!!)% off base price" isLast />
          </div>
        </section>
      )}

      {/* Long-term Discounts */}
      {listingData.pricing.longTermDiscount.available && (
        <section className="space-y-3">
          <h3 className="text-xl font-semibold text-[#0a6847]">Long-Term Discounts</h3>
          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            <ReviewRow label="Minimum Duration" value={`${listingData.pricing.longTermDiscount.minimumDuration} Days`} />
            <ReviewRow label="Discount" value="(!!!)% off monthly rate" isLast />
          </div>
        </section>
      )}
    </div>
  );

  return (
    <div className="w-full max-w-4xl bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-slate-900">Review &amp; Publish</h2>
        <StyledDivider />
      </div>

      {/* Listing Title */}
      <div>
        <h1 className="text-3xl font-bold text-[#0a6847]">
          {/* Riyadh North Industrial Cold Storage Facility */}
          {listingData.location.name}
        </h1>
        <p className="text-slate-500 mt-2 text-sm leading-relaxed">
          {/* Secure, temperature-controlled warehouse with flexible monthly capacity. */}
          {listingData.location.description}
        </p>
      </div>

      {/* Media Carousel */}
      <div className="space-y-4">
        <div className="relative aspect-video rounded-2xl overflow-hidden group">
          <img
            // src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80"
            src={listingData?.media?.images?.[currentImageIndex]?.imageUrl}
            className="w-full h-full object-cover"
            alt="Main facility view"
          />
          {/* Nav arrows */}
          <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={handlePreviousImage}
              className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNextImage}
              className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
          {/* Badges */}
          <div className="absolute bottom-5 left-5 flex gap-2 flex-wrap">
            <AvailableNow_Badge />
            <VerifiedFacility_Badge />
            <Simple_Badge type={listingData.storageDetails.storageType === "COLD" ? "Cold Storage" : "Dry Storage"} />
          </div>
        </div>

        {/* Thumbnail strip */}
        <div className="flex gap-3">
          {listingData?.media?.images?.map((i, index) => (
            <div
              key={i.id}
              className="w-24 h-16 rounded-xl overflow-hidden border-2 border-transparent hover:border-[#0a6847] cursor-pointer transition-all"
            >
              <img
                src={i.imageUrl}
                onClick={() => {
                  setCurrentImageIndex(Number(index));
                }}
                className="w-full h-full object-cover"
                alt={`Thumbnail ${i.id}`}
              />
            </div>
          ))}
        </div>

        {/* About */}
        <div className="space-y-1">
          <h3 className="text-base font-semibold text-[#0a6847]">About This Facility</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            {/* This professionally managed warehouse offers flexible storage solutions for growing
            businesses. Located within Riyadh's industrial zone, the facility is equipped to handle
            temperature-sensitive and general goods, with modern security and efficient loading
            operations. */}
            {listingData.location.aboutFacility}
          </p>
        </div>
      </div>

      {/* Detail Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-8">
          <LocationAndAccessibility />
          <OperationsAndHandling />
        </div>
        <div className="space-y-8">
          <StorageConfiguration />
          <PricingReview />
        </div>
      </div>

      {/* Publish Footer */}
      <div className="pt-6 border-t border-slate-100 space-y-6">
        <Checkbox
          id="terms-confirm"
          label="By publishing this listing, you confirm that all details are accurate and you can fulfill bookings based on the stated terms and SLAs."
          checked={checked}
          onChange={(e) => setChecked(e.target.checked)}
        />

        <div className="flex justify-between items-center">
          <button className="px-8 py-3 border border-[#0a6847] text-[#0a6847] rounded-xl font-medium hover:bg-slate-50 transition-colors">
            Save as Draft
          </button>
          <button
            onClick={handlePublish}
            disabled={!checked}
            className={`px-16 py-3 bg-[#0a6847] text-white rounded-xl font-medium transition-all shadow-sm
              ${checked
                ? "hover:bg-[#085a35] hover:shadow-md"
                : "opacity-40 cursor-not-allowed"
              }`}
          >
            Publish Listing
          </button>
        </div>
      </div>

      {/* Success Modal */}
      <SuccessAlert
        isOpen={isSuccessOpen}
        onClose={() => setIsSuccessOpen(false)}
        title="Listing Published"
        description="Your listing is now live and available for booking."
        primaryButton={{
          label: "View Public Listing",
          onClick: () => {
            dispatch(resetListing())
            router.push("/business/listings")
          },
        }}
        secondaryButton={{
          label: "Go to Dashboard",
          onClick: () => {
            dispatch(resetListing())
            router.push("/business/dashboard")
          },
        }}
      />
    </div>
  );


};

export default Step7_ReviewsAndPublish;

