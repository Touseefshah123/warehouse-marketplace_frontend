"use client";

import { useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { useDispatch } from "react-redux";
import FadeIntoView from "@/components/common/animations/FadeIntoView";
import { X_DIMENSIONS } from "@/lib/constants";
import {
  WarehouseSummary_Booking,
  Wizard_WarehouseBooking,
} from "@/lib/imports/components";
import { getPublishedListingByIdApi } from "@/api/seller(warehouse)/listing.api";
import {
  setListingId,
  setListingData,
  setListingLoading,
  setSearchParams,
  resetBooking,
  setStep,
} from "@/redux/features/customer(buyer)/bookingSlice";

export default function WarehouseBookingPage() {
  const { warehouseId } = useParams<{ warehouseId: string }>();
  const searchParams = useSearchParams();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!warehouseId) return;

    const shouldReturnToReview = searchParams.get("step") === "review";

    if (shouldReturnToReview) {
      dispatch(setStep(4));
    } else {
      dispatch(resetBooking());
    }

    const startDate = searchParams.get("startDate") || undefined;
    const endDate = searchParams.get("endDate") || undefined;
    const pallets = searchParams.get("pallets");
    const requestedPallets = pallets ? Number(pallets) : undefined;

    // Store search context in Redux so Step 1 can pre-fill its form
    if (!shouldReturnToReview) {
      dispatch(
        setSearchParams({
          startDate: startDate ?? null,
          endDate: endDate ?? null,
          requestedPallets: requestedPallets ?? null,
        }),
      );
    }

    dispatch(setListingId(warehouseId));
    dispatch(setListingLoading(true));

    // Pass search params so the backend computes costDetails for InfoTable
    getPublishedListingByIdApi(warehouseId, {
      startDate,
      endDate,
      requestedPallets,
    })
      .then((data) => dispatch(setListingData(data)))
      .catch((err) => {
        console.error("Failed to fetch listing:", err);
        dispatch(setListingLoading(false));
      });
  }, [warehouseId, searchParams, dispatch]);

  return (
    <div className={`${X_DIMENSIONS} pt-8 pb-12 space-y-4 h-screen overflow-y-auto no-scrollbar-mobile sm:h-auto sm:overflow-visible sm:pb-0`}>
      <div className="flex gap-8 flex-col-reverse lg:flex-row p-4">
        {/* FORM - Left */}
        <Wizard_WarehouseBooking />

        <FadeIntoView>
          <WarehouseSummary_Booking />
        </FadeIntoView>
      </div>
    </div>
  );
}
