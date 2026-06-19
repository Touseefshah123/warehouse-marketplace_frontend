"use client";

import SelectComponent from "@/components/common/SelectComponent";
import StyledDivider from "@/components/common/StyledDivider";
import { Plus } from "lucide-react";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { WAREHOUSE_LOCATIONS } from "@/lib/constants/warehouse.constants";
import { TextAreaInput } from "@/components/common/microComponents/TextAreaInput";
import { createListingApi } from "@/api/seller(warehouse)/listing.api";
import { toast } from "sonner";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { useDispatch } from "react-redux";
import { setCurrentStep, updateStepData, setListingId, markStepCompleted } from "@/redux/features/warehouse(seller)/newListingSlice";
import { useAppSelector } from "@/redux/hooks";
import { RootState } from "@/redux/store";
import { TextInput } from "@/lib/imports/components";
import { SAUDI_CITIES_WITH_COORDS, SAUDI_MAJOR_CITIES_SORTED } from "@/lib/constants/global.constants";

// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
  // warehouseLocation: string;
  name: string;
  streetAddress: string;
  city: string;
  postCode: string;
  country: string;
  description: string;
  aboutThisFacility: string;
}

type StringFields = Exclude<keyof FormState, "acceptTerms">;

const INITIAL_FORM: FormState = {
  name: "",
  streetAddress: "",
  city: "",
  postCode: "",
  country: "",
  description: "",
  aboutThisFacility: "",
};

const INITIAL_ERRORS = {
  name: "",
  streetAddress: "",
  city: "",
  postCode: "",
  country: "",
  description: "",
  aboutThisFacility: "",
};

// ─── Validation Rules ─────────────────────────────────────────────────────────

type Rule = { test: (value: string, form: FormState) => boolean; message: string };

const VALIDATION_RULES: Record<StringFields, Rule[]> = {
  name: [
    { test: (v) => v.trim().length > 0, message: "Warehouse location is required." },
    // { test: (v) => v.trim().length >= 2, message: "Warehouse location must be at least 2 characters." },
  ],
  streetAddress: [
    { test: (v) => v.trim().length > 0, message: "Street address is required." },
    { test: (v) => v.trim().length >= 2, message: "Street address must be at least 2 characters." },
  ],
  city: [
    { test: (v) => v.trim().length > 0, message: "City is required." },
    { test: (v) => v.trim().length >= 2, message: "City must be at least 2 characters." },
  ],
  postCode: [
    { test: (v) => v.trim().length > 0, message: "Post code is required." },
    { test: (v) => v.trim().length >= 2, message: "Post code must be at least 2 characters." },
  ],
  country: [
    // { test: (v) => v.trim().length > 0, message: "Country is required." },
    // { test: (v) => v.trim().length >= 2, message: "Country must be at least 2 characters." },
  ],
  description: [
    { test: (v) => v.trim().length > 0, message: "Description is required." },
    { test: (v) => v.trim().length >= 20, message: "Description must be at least 20 characters." },
  ],
  aboutThisFacility: [
    { test: (v) => v.trim().length > 0, message: "About this facility is required." },
    { test: (v) => v.trim().length >= 20, message: "About this facility must be at least 20 characters." },
  ],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function validateField(field: StringFields, value: string, form: FormState): string {
  for (const rule of VALIDATION_RULES[field]) {
    if (!rule.test(value, form)) return rule.message;
  }
  return "";
}

function validateAll(form: FormState): Record<StringFields, string> {
  const stringFields = Object.keys(VALIDATION_RULES) as StringFields[];
  const errors = {} as Record<StringFields, string>;
  for (const field of stringFields) {
    errors[field] = validateField(field, form[field], form);
  }
  return errors;
}

const Step1_LocationSelection = () => {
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

  const step1Data = useAppSelector((state: RootState) => state.newListing.formData.step1);

  useEffect(() => {
    if (step1Data) {
      setForm(step1Data);
    }
  }, [step1Data]);

  function handleChange(field: keyof FormState, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value, form) }));
  }

  const handleContinue = async () => {
    const newErrors = validateAll(form);
    setErrors(newErrors);
    const hasErrors = Object.values(newErrors).some((e) => e !== "");
    if (hasErrors) return;

    const payload = {
      name: form.name,
      streetAddress: form.streetAddress,
      city: form.city,
      postcode: Number(form.postCode),
      country: "Saudi Arabia",
      description: form.description,
      aboutFacility: form.aboutThisFacility,
    };

    try {
      setIsLoading((prev) => ({ ...prev, continue: true }));
      const response = await createListingApi(payload);

      dispatch(setListingId(response?.id));
      dispatch(setCurrentStep(2));
      dispatch(markStepCompleted(1));
      dispatch(updateStepData({ step: "step1", data: form }));

      toast.success("Listing created successfully");

      router.push("/business/listings/new/2");
    } catch (error: any) {
      toast.error("Failed to create listing", {
        description: error?.message || "Please try again",
      });
    } finally {
      setIsLoading((prev) => ({ ...prev, continue: false }));
    }

  };

  const handleSaveAsDraft = () => {
  };

  return (
    <div className="w-full max-w-4xl bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
      {/* Header with Title and Add Action */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-slate-900">
            Location Selection
          </h2>
          <button className="flex items-center gap-1 text-[#0a6847] text-sm font-bold hover:opacity-80 transition-opacity">
            Add new warehouse location <Plus size={16} />
          </button>
        </div>
        <StyledDivider />
      </div>


      <div className="space-y-4">
        <TextInput
          label="Warehouse Name"
          placeholder="Enter warehouse name"
          value={form.name}
          onChange={(e) => handleChange("name", e.target.value)}
          error={errors.name}
        />

        {/* Address Section */}
        <div className="gap-2 grid grid-cols-4">
          <TextInput
            label="Street Address"
            placeholder="Enter street address"
            value={form.streetAddress}
            onChange={(e) => handleChange("streetAddress", e.target.value)}
            error={errors.streetAddress}
          />
          <SelectComponent
            label="City"
            placeholder="Select city"
            options={SAUDI_MAJOR_CITIES_SORTED.map((city) => ({
              label: city.name,
              value: city.name,
            }))}
            value={form.city}
            onValueChange={(value) => handleChange("city", value)}
          // error={errors.city}
          />
          <TextInput
            label="Post Code"
            placeholder="Enter post code"
            value={form.postCode}
            onChange={(e) => handleChange("postCode", e.target.value)}
            error={errors.postCode}
          />
          <TextInput
            label="Country"
            placeholder="Enter country"
            value={"Saudi Arabia"}
            // onChange={(value) => handleChange("country", value)}
            // error={errors.country}
            className="opacity-60"
          />
        </div>

        {/* Select Warehouse Section */}
        {/* <div className="space-y-2">
          <label className="block text-[#0a6847] text-sm font-medium">
            Select warehouse location
          </label>
          <div className="relative group">
            <SelectComponent
              options={WAREHOUSE_LOCATIONS}
              placeholder="Select warehouse location"
              value={form.warehouseLocation}
              onValueChange={(value) => handleChange("warehouseLocation", value)}
            />
            {errors.warehouseLocation && (
              <p className="text-red-500 text-[11px] sm:text-xs ml-2 mt-1 animate-in fade-in slide-in-from-top-1 duration-300">
                {errors.warehouseLocation}
              </p>
            )}
          </div>
        </div> */}

        {/* Description Section */}
        <div className="space-y-2">
          {/* <label className="block text-[#0a6847] text-sm font-medium">
            Description
          </label>
          <textarea
            rows={2}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-[#0a6847]/10 focus:border-[#0a6847] transition-all resize-none"
            defaultValue="Secure, temperature-controlled warehouse with flexible monthly capacity."
          /> */}
          <TextAreaInput
            label="Description"
            placeholder="Secure, temperature-controlled warehouse with flexible monthly capacity."
            rows={3}
            value={form.description}
            onChange={(e) => handleChange("description", e.target.value)}
            error={errors.description}
          />
        </div>

        {/* About this Facility Section */}
        <div className="space-y-2">
          {/* <label className="block text-[#0a6847] text-sm font-medium">
            About this facility
          </label>
          <textarea
            rows={5}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-[#0a6847]/10 focus:border-[#0a6847] transition-all resize-none leading-relaxed"
            defaultValue="This professionally managed warehouse offers flexible storage solutions for growing businesses. Located within Riyadh’s industrial zone, the facility is equipped to handle temperature-sensitive and general goods, with modern security and efficient loading operations."
          /> */}
          <TextAreaInput
            label="About this facility"
            placeholder="This professionally managed warehouse offers flexible storage solutions for growing businesses. Located within Riyadh’s industrial zone, the facility is equipped to handle temperature-sensitive and general goods, with modern security and efficient loading operations."
            rows={8}
            value={form.aboutThisFacility}
            onChange={(e) => handleChange("aboutThisFacility", e.target.value)}
            error={errors.aboutThisFacility}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-4">
          <button
            onClick={handleSaveAsDraft}
            disabled={isLoading.saveAsDraft || isLoading.continue}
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

export default Step1_LocationSelection;
