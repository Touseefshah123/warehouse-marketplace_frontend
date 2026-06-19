"use client";

import { useEffect, useState } from "react";
import { AlertCircle } from "lucide-react";
import StyledDivider from "@/components/common/StyledDivider";
import { SelectInput, TextInput } from "@/lib/imports/components";
import { STORAGE_TYPE_OPTIONS } from "@/lib/constants/auth.constants";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@/redux/hooks";

import {
  completeStep,
  setStep,
  updateStepData,
  selectListingData,
  selectSearchParams,
} from "@/redux/features/customer(buyer)/bookingSlice";
import { DateInput } from "@/components/common/microComponents/DateInput";

import { BillingFrequency } from "@/api/buyer/booking.api";

const BILLING_OPTIONS: {
  label: string;
  value: BillingFrequency;
  desc: string;
}[] = [
  { label: "Daily", value: "DAILY", desc: "Pay per day" },
  { label: "Weekly", value: "WEEKLY", desc: "Pay every 7 days" },
  { label: "Monthly", value: "MONTHLY", desc: "Pay every 30 days" },
  { label: "Full", value: "FULL", desc: "Pay entire duration upfront" },
];

interface FormData {
  storageType: string;
  numberOfPallets: string;
  startDate: string;
  endDate: string;
  billingFrequency: BillingFrequency | "";
}

interface Errors {
  storageType: string;
  numberOfPallets: string;
  startDate: string;
  endDate: string;
  billingFrequency: string;
}

const INITIAL_ERRORS: Errors = {
  storageType: "",
  numberOfPallets: "",
  startDate: "",
  endDate: "",
  billingFrequency: "",
};

const fmt = (n: number) =>
  `SAR ${n.toLocaleString("en-SA", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;

const Step1_StorageDetails = () => {
  const dispatch = useDispatch();

  const listingData = useAppSelector(selectListingData);
  const searchParams = useAppSelector(selectSearchParams);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const step1Data = useAppSelector((state) => state.booking.formData.step1);

  const form = {
    storageType: step1Data.storageType ?? "",
    numberOfPallets: step1Data.numberOfPallets?.toString() ?? "",
    startDate: step1Data.startDate ?? "",
    endDate: step1Data.endDate ?? "",
    billingFrequency: (step1Data.billingFrequency ?? "") as
      | BillingFrequency
      | "",
  };

  const isMultiStorageType = ["MIXED", "BOTH"].includes(
    listingData?.storageType?.toUpperCase() ?? "",
  );
  useEffect(() => {
    if (listingData?.storageType && !isMultiStorageType && !form.storageType) {
      dispatch(
        updateStepData({
          step: "step1",
          data: { storageType: listingData.storageType },
        }),
      );
    }
  }, [listingData, isMultiStorageType, form.storageType, dispatch]);

  useEffect(() => {
    if (!searchParams) return;

    dispatch(
      updateStepData({
        step: "step1",
        data: {
          startDate: step1Data.startDate ?? searchParams.startDate ?? null,
          endDate: step1Data.endDate ?? searchParams.endDate ?? null,
          numberOfPallets:
            step1Data.numberOfPallets ??
            (searchParams.requestedPallets
              ? Number(searchParams.requestedPallets)
              : null),
        },
      }),
    );
  }, [searchParams]);

  function handleChange(key: string, value: string) {
    dispatch(
      updateStepData({
        step: "step1",
        data: {
          ...step1Data,
          [key]:
            key === "numberOfPallets"
              ? value
                ? Number(value)
                : null
              : value || null,
        },
      }),
    );

    setErrors((prev) => ({ ...prev, [key]: "" }));
  }

  function validate(): boolean {
    const newErrors: Errors = {
      storageType: "",
      numberOfPallets: "",
      startDate: "",
      endDate: "",
      billingFrequency: "",
    };

    if (!form.billingFrequency) {
      newErrors.billingFrequency = "Please select a payment frequency.";
    }

    const palletsNum = Number(form.numberOfPallets);

    if (!form.storageType) {
      newErrors.storageType = "Storage type is required.";
    }

    if (!form.numberOfPallets || palletsNum < 1) {
      newErrors.numberOfPallets = "Enter a valid number of pallets.";
    } else if (
      listingData?.minimumBookingQuantity &&
      palletsNum < listingData.minimumBookingQuantity
    ) {
      newErrors.numberOfPallets = `Minimum booking quantity is ${listingData.minimumBookingQuantity} pallets.`;
    } else if (
      listingData?.remainingPaletteCapacity &&
      palletsNum > listingData.remainingPaletteCapacity
    ) {
      newErrors.numberOfPallets = `Only ${listingData.remainingPaletteCapacity} pallets available.`;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!form.startDate) {
      newErrors.startDate = "Start date is required.";
    } else {
      const s = new Date(form.startDate);
      if (s < today) {
        newErrors.startDate = "Start date cannot be in the past.";
      } else if (
        listingData?.availabilityStartDate &&
        s < new Date(listingData.availabilityStartDate)
      ) {
        newErrors.startDate = `Warehouse available from ${listingData.availabilityStartDate}.`;
      }
    }

    if (!form.endDate) {
      newErrors.endDate = "End date is required.";
    } else if (form.startDate && form.endDate <= form.startDate) {
      newErrors.endDate = "End date must be after start date.";
    } else if (
      listingData?.availabilityEndDate &&
      new Date(form.endDate) > new Date(listingData.availabilityEndDate)
    ) {
      newErrors.endDate = `Warehouse available until ${listingData.availabilityEndDate}.`;
    } else if (form.startDate && listingData?.minimumDurationInNumberOfDays) {
      const days =
        (new Date(form.endDate).getTime() -
          new Date(form.startDate).getTime()) /
        86400000;

      if (days < listingData.minimumDurationInNumberOfDays) {
        newErrors.endDate = `Minimum booking duration is ${listingData.minimumDurationInNumberOfDays} days.`;
      }
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  }

  function handleContinue() {
    if (!validate()) return;
    dispatch(completeStep(1));
    dispatch(setStep(2));
  }
  return (
    <div className="w-full max-w-2xl space-y-6 px-1">
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Storage Details</h2>
        <StyledDivider />
      </div>

      <div className="space-y-4">
        <div>
          <SelectInput
            placeholder="Select"
            label="Storage Type"
            options={STORAGE_TYPE_OPTIONS}
            value={form.storageType}
            onValueChange={(value) => handleChange("storageType", value)}
            disabled={!!listingData?.storageType && !isMultiStorageType}
          />
          {errors.storageType && (
            <p className="text-red-500 text-xs ml-1 mt-1">
              {errors.storageType}
            </p>
          )}
        </div>

        <div>
          <TextInput
            label="Number of pallets"
            value={form.numberOfPallets}
            onChange={(e) => handleChange("numberOfPallets", e.target.value)}
            placeholder={
              listingData?.minimumBookingQuantity
                ? `Min ${listingData.minimumBookingQuantity} pallets`
                : "Enter number of pallets"
            }
            type="number"
          />
          {errors.numberOfPallets && (
            <p className="text-red-500 text-xs ml-1 mt-1">
              {errors.numberOfPallets}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <DateInput
              label="Start Date"
              value={form.startDate}
              onChange={(e) => handleChange("startDate", e.target.value)}
              min={new Date().toISOString().split("T")[0]}
            />
            {errors.startDate && (
              <p className="text-red-500 text-xs ml-1 mt-1">
                {errors.startDate}
              </p>
            )}
          </div>
          <div>
            <DateInput
              label="End Date"
              value={form.endDate}
              onChange={(e) => handleChange("endDate", e.target.value)}
              min={form.startDate || new Date().toISOString().split("T")[0]}
            />
            {errors.endDate && (
              <p className="text-red-500 text-xs ml-1 mt-1">{errors.endDate}</p>
            )}
          </div>
        </div>

        {/* Billing Frequency */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">
            Payment Frequency
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {BILLING_OPTIONS.map((opt) => {
              const active = form.billingFrequency === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleChange("billingFrequency", opt.value)}
                  className={`flex flex-col items-center gap-1 px-3 py-3 rounded-xl border text-sm font-semibold transition-all ${
                    active
                      ? "border-[#0a6847] bg-[#0a6847]/10 text-[#0a6847]"
                      : "border-slate-200 bg-white text-slate-600 hover:border-[#0a6847]/40"
                  }`}
                >
                  <span>{opt.label}</span>
                  <span
                    className={`text-xs font-normal ${active ? "text-[#0a6847]/80" : "text-slate-400"}`}
                  >
                    {opt.desc}
                  </span>
                </button>
              );
            })}
          </div>
          {errors.billingFrequency && (
            <p className="text-red-500 text-xs ml-1 mt-1">
              {errors.billingFrequency}
            </p>
          )}
        </div>

        {/* API constraints + live cost calculation */}

        <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-100 rounded-xl">
          <AlertCircle className="text-blue-600 shrink-0" size={20} />
          <p className="text-sm font-medium text-blue-900">
            You can extend your booking later.
          </p>
        </div>
      </div>

      <div className="flex justify-center pt-2">
        <button
          onClick={handleContinue}
          className="p-6 py-3 rounded-xl max-w-60 bg-primary w-full text-white font-bold hover:opacity-90 transition-opacity"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default Step1_StorageDetails;
