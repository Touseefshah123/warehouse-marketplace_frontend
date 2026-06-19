"use client";

import StyledDivider from "@/components/common/StyledDivider";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { TextInput } from "@/lib/imports/components";
import { SelectInput } from "@/components/common/microComponents/SelectInput";
import Checkbox from "@/components/common/Checkbox";
import { addStorageDetailsApi, getDraftListingApi } from "@/api/seller(warehouse)/listing.api";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentStep, updateStepData, markStepCompleted } from "@/redux/features/warehouse(seller)/newListingSlice";
import { RootState } from "@/redux/store";
import { useAppSelector } from "@/redux/hooks";

// ─── Constants ────────────────────────────────────────────────────────────────
import { STORAGE_TYPE_OPTIONS } from "@/lib/constants/auth.constants";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { toast } from "sonner";

const PALLET_UNIT_OPTIONS = [
  { value: "PALLET", label: "Pallet" },
  { value: "CUBIC_METER", label: "Cubic Meter (m³)" },
];

const PALLET_TYPE_OPTIONS = [
  { value: "EURO", label: "Euro Pallet (1.2 × 0.8 m)" },
  { value: "STANDARD", label: "Standard Pallet (1.2 × 1.0 m)" },
  { value: "CUSTOM", label: "Custom" },
];

// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
  storageType: string;
  minimumTemperature: string;
  maximumTemperature: string;
  palletUnit: string;
  palletType: string;
  maxPalletHeight: string;
  allowedGeneralGoods: boolean;
  allowedHazardousMaterial: boolean;
}

type SelectFields = "storageType" | "palletUnit" | "palletType";
type NumericFields = "minimumTemperature" | "maximumTemperature" | "maxPalletHeight";
type StringFields = SelectFields | NumericFields;

const INITIAL_FORM: FormState = {
  storageType: "",
  minimumTemperature: "",
  maximumTemperature: "",
  palletUnit: "",
  palletType: "",
  maxPalletHeight: "",
  allowedGeneralGoods: false,
  allowedHazardousMaterial: false,
};

const INITIAL_ERRORS: Record<StringFields, string> = {
  storageType: "",
  minimumTemperature: "",
  maximumTemperature: "",
  palletUnit: "",
  palletType: "",
  maxPalletHeight: "",
};

// ─── Validation ───────────────────────────────────────────────────────────────

type Rule = { test: (v: string, f: FormState) => boolean; message: string };

const VALIDATION_RULES: Record<StringFields, Rule[]> = {
  storageType: [
    { test: (v) => v.trim().length > 0, message: "Storage type is required." },
  ],
  minimumTemperature: [
    { test: (v) => v.trim().length > 0, message: "Temperature is required." },
    { test: (v) => !isNaN(Number(v)), message: "Must be a valid number." },
    // need to warn if the temperature is out of range based on the storage type
    { test: (v, f) => f.storageType === "DRY" ? Number(v) >= 25 && Number(v) <= 45 : true, message: "Temperature is out of range for Dry storage." },
    { test: (v, f) => f.storageType === "AC" ? Number(v) >= 15 && Number(v) <= 25 : true, message: "Temperature is out of range for AC storage." },
    { test: (v, f) => f.storageType === "COOL" ? Number(v) >= 2 && Number(v) <= 8 : true, message: "Temperature is out of range for Cool storage." },
    { test: (v, f) => f.storageType === "FROZEN" ? Number(v) >= -20 && Number(v) <= -10 : true, message: "Temperature is out of range for Frozen storage." },

  ],
  maximumTemperature: [
    { test: (v) => v.trim().length > 0, message: "Temperature is required." },
    { test: (v) => !isNaN(Number(v)), message: "Must be a valid number." },
    // need to warn if the temperature is out of range based on the storage type
    { test: (v, f) => f.storageType === "DRY" ? Number(v) >= 25 && Number(v) <= 45 : true, message: "Temperature is out of range for Dry storage." },
    { test: (v, f) => f.storageType === "AC" ? Number(v) >= 15 && Number(v) <= 25 : true, message: "Temperature is out of range for AC storage." },
    { test: (v, f) => f.storageType === "COOL" ? Number(v) >= 2 && Number(v) <= 8 : true, message: "Temperature is out of range for Cool storage." },
    { test: (v, f) => f.storageType === "FROZEN" ? Number(v) >= -20 && Number(v) <= -10 : true, message: "Temperature is out of range for Frozen storage." },
  ],
  palletUnit: [
    { test: (v) => v.trim().length > 0, message: "Unit of measurement is required." },
  ],
  palletType: [
    { test: (v) => v.trim().length > 0, message: "Pallet type is required." },
  ],
  maxPalletHeight: [
    { test: (v) => v.trim().length > 0, message: "Max pallet height is required." },
    { test: (v) => !isNaN(Number(v)) && Number(v) > 0, message: "Must be a positive number." },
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
    errors[field] = validateField(field, form[field] as string, form);
  }
  return errors;
}

// ─── Component ────────────────────────────────────────────────────────────────

const Step2_StorageDetails = () => {
  const router = useRouter();
  const dispatch = useDispatch();


  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<StringFields, string>>(INITIAL_ERRORS);
  const [isLoading, setIsLoading] = useState<{
    continue: boolean;
    saveAsDraft: boolean;
  }>({
    continue: false,
    saveAsDraft: false,
  });

  const listingId = useSelector((state: RootState) => state.newListing.listingId);
  const step2Data = useAppSelector((state: RootState) => state.newListing.formData.step2);

  useEffect(() => {
    if (step2Data) {
      setForm(step2Data);
    }
  }, [step2Data]);

  function handleChange(field: StringFields, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value, form) }));
  }

  function handleCheckbox(field: "allowedGeneralGoods" | "allowedHazardousMaterial") {
    setForm((prev) => ({ ...prev, [field]: !prev[field] }));
  }

  const handleContinue = async () => {
    if (isLoading.continue || isLoading.saveAsDraft) return;

    const newErrors = validateAll(form);
    setErrors(newErrors);
    const hasErrors = Object.values(newErrors).some((e) => e !== "");
    if (hasErrors) return;

    try {
      setIsLoading({ ...isLoading, continue: true });

      const payload = {
        storageType: form.storageType,
        palletUnit: form.palletUnit,
        palletType: form.palletType,
        maxPalletHeight: Number(form.maxPalletHeight),
        minimumTemperature: Number(form.minimumTemperature),
        maximumTemperature: Number(form.maximumTemperature),
        allowedGeneralGoods: form.allowedGeneralGoods,
        allowedHazardousMaterial: form.allowedHazardousMaterial
      }

      if (!listingId) {
        console.error("listingId missing")
        return;
      }

      await addStorageDetailsApi(listingId, payload);

      dispatch(setCurrentStep(3));
      dispatch(markStepCompleted(2));
      dispatch(updateStepData({ step: "step2", data: form }));

      toast.success("Storage details added successfully");

      router.push("/business/listings/new/3");
    } catch (error: any) {
      console.error("Failed to add storage details", error);
      toast.error("Failed to add storage details", {
        description: error.message[0] || "Please try again",
      });
    } finally {
      setIsLoading({ ...isLoading, continue: false });
    }
  };

  async function getdraftlistingdata() {
    try {
      setIsLoading({ ...isLoading, saveAsDraft: true });

      if (listingId) {
        const response = await getDraftListingApi(listingId);
      }
    } catch (error: any) {
      console.error("Failed to save as draft", error);
      toast.error("Failed to save as draft", {
        description: error.message[0] || "Please try again",
      });
    } finally {
      setIsLoading({ ...isLoading, saveAsDraft: false });
    }
  }

  async function handleSaveAsDraft() {
    if (isLoading.continue || isLoading.saveAsDraft) return;

    const payload = {
      storageType: form.storageType,
      palletUnit: form.palletUnit,
      palletType: form.palletType,
      maxPalletHeight: Number(form.maxPalletHeight),
      minimumTemperature: Number(form.minimumTemperature),
      maximumTemperature: Number(form.maximumTemperature),
      allowedGeneralGoods: form.allowedGeneralGoods,
      allowedHazardousMaterial: form.allowedHazardousMaterial
    }

    if (!listingId) {
      console.error("listingId missing")
      return;
    }

    await addStorageDetailsApi(listingId, payload);

    dispatch(setCurrentStep(3));
    dispatch(markStepCompleted(2));
    dispatch(updateStepData({ step: "step2", data: form }));

    toast.success("Draft saved successfully");

  }

  return (
    <div className="w-full max-w-4xl bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
      {/* Header */}
      <div className="space-y-3 mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Storage Details</h2>
        <StyledDivider />
      </div>

      <div className="space-y-8">
        {/* Storage Type */}
        <SelectInput
          label="Storage Type"
          placeholder="Select storage type"
          options={STORAGE_TYPE_OPTIONS}
          value={form.storageType}
          onValueChange={(v) => handleChange("storageType", v)}
          error={errors.storageType}
        />

        {/* Temperature */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TextInput
            label="Minimum Temperature (°C)"
            type="number"
            placeholder="e.g. -18"
            value={form.minimumTemperature}
            onChange={(e) => handleChange("minimumTemperature", e.target.value)}
            error={errors.minimumTemperature}
          />
          <TextInput
            label="Maximum Temperature (°C)"
            type="number"
            placeholder="e.g. -18"
            value={form.maximumTemperature}
            onChange={(e) => handleChange("maximumTemperature", e.target.value)}
            error={errors.maximumTemperature}
          />

        </div>

        {/* Triple Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SelectInput
            label="Unit of Measurement"
            placeholder="Select unit"
            options={PALLET_UNIT_OPTIONS}
            value={form.palletUnit}
            onValueChange={(v) => handleChange("palletUnit", v)}
            error={errors.palletUnit}
          />

          <SelectInput
            label="Pallet Type"
            placeholder="Select pallet type"
            options={PALLET_TYPE_OPTIONS}
            value={form.palletType}
            onValueChange={(v) => handleChange("palletType", v)}
            error={errors.palletType}
          />

          <TextInput
            label="Max Pallet Height (cm)"
            type="number"
            placeholder="e.g. 180"
            value={form.maxPalletHeight}
            onChange={(e) => handleChange("maxPalletHeight", e.target.value)}
            error={errors.maxPalletHeight}
          />
        </div>

        {/* Checkboxes */}
        <div className="space-y-4 pt-2">
          <Checkbox
            id="allowedGeneralGoods"
            label="General goods allowed?"
            checked={form.allowedGeneralGoods}
            onChange={() => handleCheckbox("allowedGeneralGoods")}
          />
          <Checkbox
            id="allowedHazardousMaterial"
            label="Hazardous materials allowed?"
            checked={form.allowedHazardousMaterial}
            onChange={() => handleCheckbox("allowedHazardousMaterial")}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-6">
          <button
            onClick={handleSaveAsDraft}
            disabled={isLoading.continue || isLoading.saveAsDraft}
            className="px-8 py-3 border border-[#0a6847] text-[#0a6847] rounded-xl font-medium hover:bg-slate-50 transition-colors disabled:cursor-not-allowed"
          >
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

export default Step2_StorageDetails;
