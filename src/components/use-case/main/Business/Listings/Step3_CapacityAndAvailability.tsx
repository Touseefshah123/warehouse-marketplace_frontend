"use client";

import StyledDivider from "@/components/common/StyledDivider";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SelectInput, TextInput } from "@/lib/imports/components";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { addCapacityApi, getDraftListingApi } from "@/api/seller(warehouse)/listing.api";
import { setCurrentStep, updateStepData, markStepCompleted } from "@/redux/features/warehouse(seller)/newListingSlice";
import { toast } from "sonner";
import { useAppSelector } from "@/redux/hooks";
import DotLoader from "@/components/common/microComponents/DotLoader";

// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
  totalPaletteCapacity: string;
  availablePaletteCapacity: string;
  minimumBookingQuantity: string;
  minimumDurationInNumberOfDays: string;
  availabilityStartDate: string;
  availabilityEndDate: string;
  // availabilityReviewDate: string;
}

type StringFields = keyof FormState;

const INITIAL_FORM: FormState = {
  totalPaletteCapacity: "",
  availablePaletteCapacity: "",
  minimumBookingQuantity: "",
  minimumDurationInNumberOfDays: "",
  availabilityStartDate: "",
  availabilityEndDate: "",
  // availabilityReviewDate: "",
};

const INITIAL_ERRORS: Record<StringFields, string> = {
  totalPaletteCapacity: "",
  availablePaletteCapacity: "",
  minimumBookingQuantity: "",
  minimumDurationInNumberOfDays: "",
  availabilityStartDate: "",
  availabilityEndDate: "",
  // availabilityReviewDate: "",
};

// ─── Validation ───────────────────────────────────────────────────────────────

type Rule = { test: (v: string, f: FormState) => boolean; message: string };

const VALIDATION_RULES: Record<StringFields, Rule[]> = {
  totalPaletteCapacity: [
    { test: (v) => v.trim().length > 0, message: "Total capacity is required." },
    { test: (v) => !isNaN(Number(v)) && Number(v) > 0, message: "Must be a positive number." },
  ],
  availablePaletteCapacity: [
    { test: (v) => v.trim().length > 0, message: "Available capacity is required." },
    { test: (v) => !isNaN(Number(v)) && Number(v) >= 0, message: "Must be a non-negative number." },
    {
      test: (v, f) => Number(v) <= Number(f.totalPaletteCapacity),
      message: "Cannot exceed total capacity.",
    },
  ],
  minimumBookingQuantity: [
    { test: (v) => v.trim().length > 0, message: "Minimum booking quantity is required." },
    { test: (v) => !isNaN(Number(v)) && Number(v) > 0, message: "Must be a positive number." },
  ],
  minimumDurationInNumberOfDays: [
    { test: (v) => v.trim().length > 0, message: "Minimum duration is required." },
    { test: (v) => !isNaN(Number(v)) && Number(v) > 0, message: "Must be a positive number." },
  ],
  availabilityStartDate: [
    { test: (v) => v.trim().length > 0, message: "Start date is required." },
    { test: (v) => new Date(v) > new Date(), message: "Start date must not be in past." },
  ],
  availabilityEndDate: [
    { test: (v) => v.trim().length > 0, message: "End date is required." },
    {
      test: (v, f) =>
        !f.availabilityStartDate || new Date(v) > new Date(f.availabilityStartDate),
      message: "End date must be after start date.",
    },
  ],
  // availabilityReviewDate: [
  //   // { test: (v) => v.trim().length > 0, message: "Review date is required." },
  // ],
};

function validateField(field: StringFields, value: string, form: FormState): string {
  for (const rule of VALIDATION_RULES[field]) {
    if (!rule.test(value, form)) return rule.message;
  }
  return "";
}

function validateAll(form: FormState): Record<StringFields, string> {
  const fields = Object.keys(VALIDATION_RULES) as StringFields[];
  const errors = {} as Record<StringFields, string>;
  for (const field of fields) {
    errors[field] = validateField(field, form[field], form);
  }
  return errors;
}

// ─── Component ────────────────────────────────────────────────────────────────

const Step3_CapacityAndAvailability = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const listingId = useSelector((state: RootState) => state.newListing.listingId);

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [availabilityReviewDateValue, setAvailabilityReviewDateValue] = useState<string>("");
  const [errors, setErrors] = useState<Record<StringFields, string>>(INITIAL_ERRORS);
  const [isLoading, setIsLoading] = useState<{
    continue: boolean;
    saveAsDraft: boolean;
  }>({
    continue: false,
    saveAsDraft: false,
  });

  const step3Data = useAppSelector((state: RootState) => state.newListing.formData.step3);

  useEffect(() => {
    if (step3Data) {
      setForm(step3Data);
    }
  }, [step3Data]);

  function handleChange(field: StringFields, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value, { ...form, [field]: value }) }));
  }

  const handleContinue = async () => {
    const newErrors = validateAll(form);
    setErrors(newErrors);
    const hasErrors = Object.values(newErrors).some((e) => e !== "");
    if (hasErrors) return;

    try {
      setIsLoading({ ...isLoading, continue: true });
      const payload = {
        totalPaletteCapacity: Number(form.totalPaletteCapacity),
        availablePaletteCapacity: Number(form.availablePaletteCapacity),
        minimumBookingQuantity: Number(form.minimumBookingQuantity),
        minimumDurationInNumberOfDays: Number(form.minimumDurationInNumberOfDays),
        availabilityStartDate: form.availabilityStartDate,
        availabilityEndDate: form.availabilityEndDate,
      }

      if (!listingId) {
        console.error("listingId missing")
        return;
      }

      await addCapacityApi(listingId, payload)

      dispatch(setCurrentStep(4));
      dispatch(markStepCompleted(3));
      dispatch(updateStepData({ step: "step3", data: form }));

      toast.success("Capacity and availability added successfully");

      router.push("/business/listings/new/4");
    } catch (error: any) {
      toast.error("Failed to add capacity and availability", {
        description: error?.message || "Please try again",
      });
    } finally {
      setIsLoading({ ...isLoading, continue: false });
    }

  };

  async function handleSaveAsDraft() {
    // if (listingId) {
    //   const response = await getDraftListingApi(listingId);
    //   console.log(response);
    // }
    try {
      setIsLoading({ ...isLoading, saveAsDraft: true });
      const payload = {
        totalPaletteCapacity: Number(form.totalPaletteCapacity),
        availablePaletteCapacity: Number(form.availablePaletteCapacity),
        minimumBookingQuantity: Number(form.minimumBookingQuantity),
        minimumDurationInNumberOfDays: Number(form.minimumDurationInNumberOfDays),
        availabilityStartDate: form.availabilityStartDate,
        availabilityEndDate: form.availabilityEndDate,
      }

      if (!listingId) {
        console.error("listingId missing")
        return;
      }

      await addCapacityApi(listingId, payload)

      dispatch(setCurrentStep(4));
      dispatch(markStepCompleted(3));
      dispatch(updateStepData({ step: "step3", data: form }));

      toast.success("Draft saved successfully");
    } catch (error: any) {
      toast.error("Failed to save draft", {
        description: error?.message || "Please try again",
      });
    } finally {
      setIsLoading({ ...isLoading, saveAsDraft: false });
    }
  }

  return (
    <div className="w-full max-w-4xl bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
      {/* Header */}
      <div className="space-y-3 mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Capacity &amp; Availability</h2>
        <StyledDivider />
      </div>

      <div className="space-y-6">
        {/* Total Pallet Capacity */}
        <TextInput
          label="Total pallet capacity"
          type="number"
          placeholder="e.g. 1200"
          value={form.totalPaletteCapacity}
          onChange={(e) => handleChange("totalPaletteCapacity", e.target.value)}
          error={errors.totalPaletteCapacity}
        />

        {/* Available Pallet Capacity */}
        <TextInput
          label="Available pallet capacity (for FLX )"
          type="number"
          placeholder="e.g. 900"
          value={form.availablePaletteCapacity}
          onChange={(e) => handleChange("availablePaletteCapacity", e.target.value)}
          error={errors.availablePaletteCapacity}
        />

        {/* Minimum Booking Quantity */}
        <TextInput
          label="Minimum booking quantity (pallets)"
          type="number"
          placeholder="e.g. 50"
          value={form.minimumBookingQuantity}
          onChange={(e) => handleChange("minimumBookingQuantity", e.target.value)}
          error={errors.minimumBookingQuantity}
        />

        {/* Minimum Duration */}
        <TextInput
          label="Minimum duration (days)"
          type="number"
          placeholder="e.g. 30"
          value={form.minimumDurationInNumberOfDays}
          onChange={(e) => handleChange("minimumDurationInNumberOfDays", e.target.value)}
          error={errors.minimumDurationInNumberOfDays}
        />

        {/* Date Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <TextInput
            label="Availability Start Date"
            type="date"
            value={form.availabilityStartDate}
            onChange={(e) => handleChange("availabilityStartDate", e.target.value)}
            error={errors.availabilityStartDate}
          />
          <TextInput
            label="Availability End Date"
            type="date"
            value={form.availabilityEndDate}
            onChange={(e) => handleChange("availabilityEndDate", e.target.value)}
            error={errors.availabilityEndDate}
          />
          <SelectInput
            label="Review Period"
            value={availabilityReviewDateValue}
            onValueChange={setAvailabilityReviewDateValue}
            // error={errors.availabilityReviewDate}
            options={[
              { value: "Every 3 Months", label: "Every 3 Months" },
              { value: "Every 6 Months", label: "Every 6 Months" },
            ]}
            placeholder="Select period"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-8">
          <button
            onClick={handleSaveAsDraft}
            disabled={isLoading.saveAsDraft || isLoading.continue}
            className="px-8 py-3 border border-[#0a6847] text-[#0a6847] rounded-xl font-medium hover:bg-slate-50 transition-colors disabled:cursor-not-allowed">
            {isLoading.saveAsDraft ? <DotLoader size="sm" color="default" /> : "Save as Draft"}
          </button>
          <button
            onClick={handleContinue}
            disabled={isLoading.continue || isLoading.saveAsDraft}
            className="px-12 py-3 bg-[#0a6847] text-white rounded-xl font-medium hover:bg-[#085a35] transition-colors shadow-sm disabled:cursor-not-allowed"
          >
            {isLoading.continue ? <DotLoader size="sm" color="white" /> : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step3_CapacityAndAvailability;
