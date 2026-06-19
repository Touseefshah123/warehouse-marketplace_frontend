"use client";

import { AlertCircle } from "lucide-react";
import StyledDivider from "@/components/common/StyledDivider";
import { Checkbox } from "@/lib/imports/components";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@/redux/hooks";
import {
  completeStep,
  setStep,
  updateStepData,
} from "@/redux/features/customer(buyer)/bookingSlice";
import { INVENTORY_CATEGORY_OPTIONS } from "@/lib/constants/auth.constants";
import { useState } from "react";

const Step2_InventoryDetails = () => {
  const dispatch = useDispatch();
  const [preferencesError, setPreferencesError] = useState("");

  const step2Data = useAppSelector((state) => state.booking.formData.step2);

  const form = {
    inventoryPreferences: step2Data.inventoryPreferences ?? [],
    isFragile: step2Data.isFragile ?? false,
    isTemperatureSensitive: step2Data.isTemperatureSensitive ?? false,
  };

  function togglePreference(value: string) {
    const current = form.inventoryPreferences;
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    dispatch(updateStepData({ step: "step2", data: { ...step2Data, inventoryPreferences: updated } }));
    if (updated.length > 0) setPreferencesError("");
  }

  function handleBoolChange(key: string, value: boolean) {
    dispatch(updateStepData({ step: "step2", data: { ...step2Data, [key]: value } }));
  }

  function validate(): boolean {
    if (form.inventoryPreferences.length === 0) {
      setPreferencesError("Please select at least one inventory preference.");
      return false;
    }
    setPreferencesError("");
    return true;
  }

  function handleContinue() {
    if (!validate()) return;
    dispatch(completeStep(2));
    dispatch(setStep(4));
  }

  return (
    <div className="w-full max-w-2xl space-y-6 px-1">
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Inventory Details</h2>
        <StyledDivider />
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Inventory Preferences
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {INVENTORY_CATEGORY_OPTIONS.map((opt) => {
              const selected = form.inventoryPreferences.includes(opt.value);
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => togglePreference(opt.value)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors text-left ${
                    selected
                      ? "bg-[#006747]/10 border-[#006747] text-[#006747]"
                      : "bg-white border-slate-200 text-slate-700 hover:border-[#006747]/40"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded border-2 flex items-center justify-center shrink-0 ${
                      selected ? "border-[#006747] bg-[#006747]" : "border-slate-300"
                    }`}
                  >
                    {selected && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 10 8">
                        <path d="M1 4l3 3 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </span>
                  {opt.label}
                </button>
              );
            })}
          </div>
          {preferencesError && (
            <p className="text-red-500 text-xs ml-1 mt-1">{preferencesError}</p>
          )}
        </div>

        <div className="space-y-3 pt-2">
          <Checkbox
            label="Fragile"
            id="fragile"
            checked={form.isFragile}
            onChange={(e) => handleBoolChange("isFragile", e.target.checked)}
          />
          <Checkbox
            label="Temperature Sensitive"
            id="temperature-sensitive"
            checked={form.isTemperatureSensitive}
            onChange={(e) => handleBoolChange("isTemperatureSensitive", e.target.checked)}
          />
        </div>

        <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-100 rounded-xl">
          <AlertCircle className="text-blue-600 shrink-0" size={20} />
          <p className="text-sm font-medium text-blue-900">
            Select all categories that apply to the goods you will be storing.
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

export default Step2_InventoryDetails;
