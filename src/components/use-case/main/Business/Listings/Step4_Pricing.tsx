"use client";

import StyledDivider from "@/components/common/StyledDivider";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { TextInput } from "@/lib/imports/components";
import { addPricingApi } from "@/api/seller(warehouse)/listing.api";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { toast } from "sonner";
import { setCurrentStep, updateStepData, markStepCompleted } from "@/redux/features/warehouse(seller)/newListingSlice";
import { useAppSelector } from "@/redux/hooks";
import DotLoader from "@/components/common/microComponents/DotLoader";

// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
  pricePerPalletePerMonth: string;
  minimumVolumeDiscount: string;
  volumeDiscountsPercentage: string;
  minimumVolume: string;
  maximumDurationDiscount: string;
  longTermDiscountsPercentage: string;
  minimumDuration: string;
  // inboundHandlingFee: string;
  // outboundHandlingFee: string;
  // transportType: string;
  // transportCoverageArea: string;
  // transportPricing: string;
  // transportFee: string;
}

type RequiredFields = "pricePerPalletePerMonth";
type OptionalFields = Exclude<keyof FormState, RequiredFields>;
type StringFields = keyof FormState;

const INITIAL_FORM: FormState = {
  pricePerPalletePerMonth: "",
  minimumVolumeDiscount: "",
  volumeDiscountsPercentage: "",
  minimumVolume: "",
  maximumDurationDiscount: "",
  longTermDiscountsPercentage: "",
  minimumDuration: "",
  // inboundHandlingFee: "",
  // outboundHandlingFee: "",
  // transportType: "",
  // transportCoverageArea: "",
  // transportPricing: "",
  // transportFee: "",
};

const INITIAL_ERRORS: Record<StringFields, string> = {
  pricePerPalletePerMonth: "",
  minimumVolumeDiscount: "",
  volumeDiscountsPercentage: "",
  minimumVolume: "",
  maximumDurationDiscount: "",
  longTermDiscountsPercentage: "",
  minimumDuration: "",
  // inboundHandlingFee: "",
  // outboundHandlingFee: "",
  // transportType: "",
  // transportCoverageArea: "",
  // transportPricing: "",
  // transportFee: "",
};

// ─── Validation ───────────────────────────────────────────────────────────────

type Rule = { test: (v: string, f: FormState) => boolean; message: string };

const isPositiveNumber = (v: string) => v.trim() === "" || (!isNaN(Number(v)) && Number(v) >= 0);
const isPercentage = (v: string) => v.trim() === "" || (!isNaN(Number(v)) && Number(v) >= 0 && Number(v) <= 100);

const VALIDATION_RULES: Record<StringFields, Rule[]> = {
  pricePerPalletePerMonth: [
    { test: (v) => v.trim().length > 0, message: "Price per pallet / month is required." },
    { test: (v) => !isNaN(Number(v)) && Number(v) > 0, message: "Must be a positive number." },
  ],
  minimumVolumeDiscount: [
    { test: isPositiveNumber, message: "Must be a non-negative number." },
  ],
  volumeDiscountsPercentage: [
    { test: isPercentage, message: "Must be a percentage between 0 and 100." },
  ],
  minimumVolume: [
    { test: isPositiveNumber, message: "Must be a non-negative number." },
  ],
  maximumDurationDiscount: [
    { test: isPositiveNumber, message: "Must be a non-negative number." },
  ],
  longTermDiscountsPercentage: [
    { test: isPercentage, message: "Must be a percentage between 0 and 100." },
  ],
  minimumDuration: [
    { test: isPositiveNumber, message: "Must be a non-negative number." },
  ],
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

const Step4_Pricing = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<StringFields, string>>(INITIAL_ERRORS);
  const [isLoading, setIsLoading] = useState(
    {
      continue: false,
      saveAsDraft: false
    }
  );

  const listingId = useSelector((state: RootState) => state.newListing.listingId);
  const step4Data = useAppSelector((state: RootState) => state.newListing.formData.step4);

  useEffect(() => {
    if (step4Data) {
      setForm(step4Data);
    }
  }, [step4Data]);

  function handleChange(field: StringFields, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value, form) }));
  }

  const handleContinue = async () => {
    const newErrors = validateAll(form);
    setErrors(newErrors);
    const hasErrors = Object.values(newErrors).some((e) => e !== "");
    if (hasErrors) return;

    try {
      setIsLoading((prev) => ({ ...prev, continue: true }));
      const payload = {
        pricePerPalletePerMonth: Number(form.pricePerPalletePerMonth),

        ...(form.minimumVolumeDiscount && { minimumVolumeDiscount: Number(form.minimumVolumeDiscount) }),
        ...(form.volumeDiscountsPercentage && { volumeDiscountsPercentage: Number(form.volumeDiscountsPercentage) }),
        ...(form.minimumVolume && { minimumVolume: Number(form.minimumVolume) }),

        ...(form.maximumDurationDiscount && { maximumDurationDiscount: Number(form.maximumDurationDiscount) }),
        ...(form.longTermDiscountsPercentage && { longTermDiscountsPercentage: Number(form.longTermDiscountsPercentage) }),
        ...(form.minimumDuration && { minimumDuration: Number(form.minimumDuration) }),
      };

      if (!listingId) {
        console.error("listingId missing")
        return;
      }

      await addPricingApi(listingId, payload);

      dispatch(setCurrentStep(5));
      dispatch(markStepCompleted(4));
      dispatch(updateStepData({ step: "step4", data: form }));

      toast.success("Pricing added successfully");

      router.push("/business/listings/new/5");
    } catch (error: any) {
      toast.error("Failed to add pricing", {
        description: error?.message || "Please try again",
      });
    } finally {
      setIsLoading((prev) => ({ ...prev, continue: false }));
    }

  };

  const handleSaveAsDraft = async () => {
    try {
      setIsLoading((prev) => ({ ...prev, saveAsDraft: true }));
      const payload = {
        pricePerPalletePerMonth: Number(form.pricePerPalletePerMonth),

        ...(form.minimumVolumeDiscount && { minimumVolumeDiscount: Number(form.minimumVolumeDiscount) }),
        ...(form.volumeDiscountsPercentage && { volumeDiscountsPercentage: Number(form.volumeDiscountsPercentage) }),
        ...(form.minimumVolume && { minimumVolume: Number(form.minimumVolume) }),

        ...(form.maximumDurationDiscount && { maximumDurationDiscount: Number(form.maximumDurationDiscount) }),
        ...(form.longTermDiscountsPercentage && { longTermDiscountsPercentage: Number(form.longTermDiscountsPercentage) }),
        ...(form.minimumDuration && { minimumDuration: Number(form.minimumDuration) }),
      };

      if (!listingId) {
        console.error("listingId missing")
        return;
      }

      await addPricingApi(listingId, payload);

      dispatch(setCurrentStep(5));
      dispatch(markStepCompleted(4));
      dispatch(updateStepData({ step: "step4", data: form }));

      toast.success("Draft saved successfully");
    } catch (error: any) {
      toast.error("Failed to save draft", {
        description: error?.message || "Please try again",
      });
    } finally {
      setIsLoading((prev) => ({ ...prev, saveAsDraft: false }));
    }

  };

  return (
    <div className="w-full max-w-4xl bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
      {/* Header */}
      <div className="space-y-3 mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Pricing</h2>
        <StyledDivider />
      </div>

      <div className="space-y-6">
        {/* Base Price */}
        <TextInput
          label="Price per pallet / month (SAR)"
          type="number"
          placeholder="e.g. 120"
          value={form.pricePerPalletePerMonth}
          onChange={(e) => handleChange("pricePerPalletePerMonth", e.target.value)}
          error={errors.pricePerPalletePerMonth}
        />

        {/* Section: Volume Discounts */}
        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
            Volume Discounts <span className="normal-case font-normal text-slate-400">(optional)</span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TextInput
              label="Min. volume to qualify (pallets)"
              type="number"
              placeholder="e.g. 100"
              value={form.minimumVolume}
              onChange={(e) => handleChange("minimumVolume", e.target.value)}
              error={errors.minimumVolume}
            />
            <TextInput
              label="Min. volume discount threshold"
              type="number"
              placeholder="e.g. 10"
              value={form.minimumVolumeDiscount}
              onChange={(e) => handleChange("minimumVolumeDiscount", e.target.value)}
              error={errors.minimumVolumeDiscount}
            />
            <TextInput
              label="Volume discount (%)"
              type="number"
              placeholder="e.g. 10"
              value={form.volumeDiscountsPercentage}
              onChange={(e) => handleChange("volumeDiscountsPercentage", e.target.value)}
              error={errors.volumeDiscountsPercentage}
            />
          </div>
        </div>

        {/* Section: Long-term Discounts */}
        <div className="space-y-3">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
            Long-Term Discounts <span className="normal-case font-normal text-slate-400">(optional)</span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TextInput
              label="Min. duration to qualify (days)"
              type="number"
              placeholder="e.g. 90"
              value={form.minimumDuration}
              onChange={(e) => handleChange("minimumDuration", e.target.value)}
              error={errors.minimumDuration}
            />
            <TextInput
              label="Max duration discount threshold (days)"
              type="number"
              placeholder="e.g. 90"
              value={form.maximumDurationDiscount}
              onChange={(e) => handleChange("maximumDurationDiscount", e.target.value)}
              error={errors.maximumDurationDiscount}
            />
            <TextInput
              label="Long-term discount (%)"
              type="number"
              placeholder="e.g. 15"
              value={form.longTermDiscountsPercentage}
              onChange={(e) => handleChange("longTermDiscountsPercentage", e.target.value)}
              error={errors.longTermDiscountsPercentage}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-8">
          <button
            onClick={handleSaveAsDraft}
            disabled={isLoading.continue || isLoading.saveAsDraft}
            className="px-8 py-3 border border-[#0a6847] text-[#0a6847] rounded-xl font-medium hover:bg-slate-50 transition-colors disabled:cursor-not-allowed disabled:opacity-50">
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

export default Step4_Pricing;
