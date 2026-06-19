"use client";

import StyledDivider from "@/components/common/StyledDivider";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { TextInput } from "@/lib/imports/components";
import { SelectInput } from "@/components/common/microComponents/SelectInput";
import Checkbox from "@/components/common/Checkbox";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { setCurrentStep, updateStepData, markStepCompleted } from "@/redux/features/warehouse(seller)/newListingSlice";
import { addOperationsApi } from "@/api/seller(warehouse)/listing.api";
import { toast } from "sonner";
import { useAppSelector } from "@/redux/hooks";
import DotLoader from "@/components/common/microComponents/DotLoader";

// ─── Constants ────────────────────────────────────────────────────────────────

const TRANSPORT_TYPE_OPTIONS = [
  { value: "Truck", label: "Truck" },
  { value: "Van", label: "Van" },
  { value: "Flatbed", label: "Flatbed" },
  { value: "Refrigerated", label: "Refrigerated Truck" },
];

const TRANSPORT_PRICING_OPTIONS = [
  { value: "PER_TRIP", label: "Per Trip" },
  { value: "PER_KM", label: "Per Kilometer" },
  { value: "PER_PALLET", label: "Per Pallet" },
];

const COVERAGE_AREA_OPTIONS = [
  { value: "LOCAL", label: "Local (within city)" },
  { value: "REGIONAL", label: "Regional" },
  { value: "NATIONAL", label: "National" },
];

// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
  inboundHandlingFee: string;
  outboundHandlingFee: string;
  transportType: string;
  transportCoverageArea: string;
  transportPricing: string;
  transportFee: string;
}

type StringFields = keyof FormState;

const INITIAL_FORM: FormState = {
  inboundHandlingFee: "",
  outboundHandlingFee: "",
  transportType: "",
  transportCoverageArea: "",
  transportPricing: "",
  transportFee: "",
};

const INITIAL_ERRORS: Record<StringFields, string> = {
  inboundHandlingFee: "",
  outboundHandlingFee: "",
  transportType: "",
  transportCoverageArea: "",
  transportPricing: "",
  transportFee: "",
};

// ─── Checkbox toggles (not validated — boolean flags) ─────────────────────────

interface CheckboxState {
  inboundEnabled: boolean;
  outboundEnabled: boolean;
  transportEnabled: boolean;
}

const INITIAL_CHECKBOXES: CheckboxState = {
  inboundEnabled: true,
  outboundEnabled: true,
  transportEnabled: false,
};

// ─── Validation ───────────────────────────────────────────────────────────────

type Rule = { test: (v: string, f: FormState, c: CheckboxState) => boolean; message: string };

const isPositiveIfRequired = (enabled: boolean) =>
  (v: string) => !enabled || (!isNaN(Number(v)) && Number(v) >= 0 && v.trim().length > 0);

function buildRules(checkboxes: CheckboxState): Record<StringFields, Rule[]> {
  return {
    inboundHandlingFee: [
      {
        test: (v, _f, c) => !c.inboundEnabled || (v.trim().length > 0 && !isNaN(Number(v)) && Number(v) >= 0),
        message: "Inbound handling fee is required when inbound is enabled.",
      },
    ],
    outboundHandlingFee: [
      {
        test: (v, _f, c) => !c.outboundEnabled || (v.trim().length > 0 && !isNaN(Number(v)) && Number(v) >= 0),
        message: "Outbound handling fee is required when outbound is enabled.",
      },
    ],
    transportType: [
      {
        test: (v, _f, c) => !c.transportEnabled || v.trim().length > 0,
        message: "Transport type is required.",
      },
    ],
    transportCoverageArea: [
      {
        test: (v, _f, c) => !c.transportEnabled || v.trim().length > 0,
        message: "Coverage area is required.",
      },
    ],
    transportPricing: [
      {
        test: (v, _f, c) => !c.transportEnabled || v.trim().length > 0,
        message: "Transport pricing model is required.",
      },
    ],
    transportFee: [
      {
        test: (v, _f, c) => !c.transportEnabled || (v.trim().length > 0 && !isNaN(Number(v)) && Number(v) >= 0),
        message: "Transport fee is required.",
      },
    ],
  };
}

function validateField(
  field: StringFields,
  value: string,
  form: FormState,
  checkboxes: CheckboxState
): string {
  const rules = buildRules(checkboxes);
  for (const rule of rules[field]) {
    if (!rule.test(value, form, checkboxes)) return rule.message;
  }
  return "";
}

function validateAll(form: FormState, checkboxes: CheckboxState): Record<StringFields, string> {
  const fields = Object.keys(INITIAL_ERRORS) as StringFields[];
  const errors = {} as Record<StringFields, string>;
  for (const field of fields) {
    errors[field] = validateField(field, form[field], form, checkboxes);
  }
  return errors;
}

// ─── Component ────────────────────────────────────────────────────────────────

const Step5_OperationsAndSLAs = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<StringFields, string>>(INITIAL_ERRORS);
  const [isLoading, setIsLoading] = useState(
    {
      continue: false,
      saveAsDraft: false,
    }
  );

  const listingId = useSelector((state: RootState) => state.newListing.listingId);
  const step5Data = useAppSelector((state: RootState) => state.newListing.formData.step5);

  useEffect(() => {
    if (step5Data) {
      setForm(step5Data);
    }
  }, [step5Data]);

  const [checkboxes, setCheckboxes] = useState<CheckboxState>({
    inboundEnabled: step5Data.inboundHandlingFee ? true : false,
    outboundEnabled: step5Data.outboundHandlingFee ? true : false,
    transportEnabled: step5Data.transportFee ? true : false,
  });

  function handleChange(field: StringFields, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateField(field, value, form, checkboxes),
    }));
  }

  function toggleCheckbox(key: keyof CheckboxState) {
    setCheckboxes((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  const handleContinue = async () => {
    const newErrors = validateAll(form, checkboxes);
    setErrors(newErrors);
    const hasErrors = Object.values(newErrors).some((e) => e !== "");
    if (hasErrors) return;

    try {
      setIsLoading((prev) => ({ ...prev, continue: true }));

      const payload = {
        ...(checkboxes.inboundEnabled && { inboundHandlingFee: Number(form.inboundHandlingFee) }),
        ...(checkboxes.outboundEnabled && { outboundHandlingFee: Number(form.outboundHandlingFee) }),
        ...(checkboxes.transportEnabled && { transportType: form.transportType }),
        ...(checkboxes.transportEnabled && { transportCoverageArea: form.transportCoverageArea }),
        ...(checkboxes.transportEnabled && { transportPricing: Number(form.transportPricing) }),
        ...(checkboxes.transportEnabled && { transportFee: Number(form.transportFee) }),
      };

      if (!listingId) {
        console.error("listingId missing")
        return;
      }

      await addOperationsApi(listingId, payload);

      dispatch(updateStepData({ step: "step5", data: form }));
      dispatch(setCurrentStep(6));
      dispatch(markStepCompleted(5));

      toast.success("Operations & SLAs added successfully");

      router.push("/business/listings/new/6");

    } catch (error: any) {
      toast.error("Failed to add operations & SLAs", {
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
        ...(checkboxes.inboundEnabled && { inboundHandlingFee: Number(form.inboundHandlingFee) }),
        ...(checkboxes.outboundEnabled && { outboundHandlingFee: Number(form.outboundHandlingFee) }),
        ...(checkboxes.transportEnabled && { transportType: form.transportType }),
        ...(checkboxes.transportEnabled && { transportCoverageArea: form.transportCoverageArea }),
        ...(checkboxes.transportEnabled && { transportPricing: Number(form.transportPricing) }),
        ...(checkboxes.transportEnabled && { transportFee: Number(form.transportFee) }),
      };

      if (!listingId) {
        console.error("listingId missing")
        return;
      }

      await addOperationsApi(listingId, payload);

      dispatch(markStepCompleted(5));
      dispatch(setCurrentStep(6));
      dispatch(updateStepData({ step: "step5", data: form }));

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
        <h2 className="text-2xl font-bold text-slate-900">Operations &amp; SLAs</h2>
        <StyledDivider />
      </div>

      <div className="space-y-8">
        {/* Handling Fees */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {/* Inbound */}
          <div className="space-y-4">
            <Checkbox
              id="inboundEnabled"
              label="Inbound handling supported"
              checked={checkboxes.inboundEnabled}
              onChange={() => toggleCheckbox("inboundEnabled")}
            />
            {checkboxes.inboundEnabled && (
              <TextInput
                label="Inbound handling fee (SAR per pallet)"
                type="number"
                placeholder="e.g. 25"
                value={form.inboundHandlingFee}
                onChange={(e) => handleChange("inboundHandlingFee", e.target.value)}
                error={errors.inboundHandlingFee}
              />
            )}
          </div>

          {/* Outbound */}
          <div className="space-y-4">
            <Checkbox
              id="outboundEnabled"
              label="Outbound handling supported"
              checked={checkboxes.outboundEnabled}
              onChange={() => toggleCheckbox("outboundEnabled")}
            />
            {checkboxes.outboundEnabled && (
              <TextInput
                label="Outbound handling fee (SAR per pallet)"
                type="number"
                placeholder="e.g. 25"
                value={form.outboundHandlingFee}
                onChange={(e) => handleChange("outboundHandlingFee", e.target.value)}
                error={errors.outboundHandlingFee}
              />
            )}
          </div>
        </div>

        {/* Transport */}
        <div className="space-y-5 pt-2">
          <Checkbox
            id="transportEnabled"
            label="Transport / logistics offered"
            checked={checkboxes.transportEnabled}
            onChange={() => toggleCheckbox("transportEnabled")}
          />

          {checkboxes.transportEnabled && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <SelectInput
                label="Transport Type"
                placeholder="Select type"
                options={TRANSPORT_TYPE_OPTIONS}
                value={form.transportType}
                onValueChange={(v) => handleChange("transportType", v)}
                error={errors.transportType}
              />
              <SelectInput
                label="Coverage Area"
                placeholder="Select area"
                options={COVERAGE_AREA_OPTIONS}
                value={form.transportCoverageArea}
                onValueChange={(v) => handleChange("transportCoverageArea", v)}
                error={errors.transportCoverageArea}
              />
              <SelectInput
                label="Transport Pricing Model"
                placeholder="Select pricing"
                options={TRANSPORT_PRICING_OPTIONS}
                value={form.transportPricing}
                onValueChange={(v) => handleChange("transportPricing", v)}
                error={errors.transportPricing}
              />
              <TextInput
                label="Transport Fee (SAR)"
                type="number"
                placeholder="e.g. 200"
                value={form.transportFee}
                onChange={(e) => handleChange("transportFee", e.target.value)}
                error={errors.transportFee}
              />
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-8">
          <button
            onClick={handleSaveAsDraft}
            disabled={isLoading.saveAsDraft || isLoading.continue}
            className="px-8 py-3 border border-[#0a6847] text-[#0a6847] rounded-xl font-medium hover:bg-slate-50 transition-colors disabled:cursor-not-allowed">

            {isLoading.saveAsDraft ? <DotLoader size="sm" color="white" /> : "Save as Draft"}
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

export default Step5_OperationsAndSLAs;
