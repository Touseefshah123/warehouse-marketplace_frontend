"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle } from "lucide-react";
import StyledDivider from "@/components/common/StyledDivider";
import { Checkbox } from "@/lib/imports/components";
import { DateInput } from "@/components/common/microComponents/DateInput";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@/redux/hooks";

import {
  completeStep,
  setStep,
  updateStepData,
  selectListingData,
} from "@/redux/features/customer(buyer)/bookingSlice";

interface Errors {
  expectedInboundDate: string;
  expectedOutboundDate: string;
}

const INITIAL_ERRORS: Errors = {
  expectedInboundDate: "",
  expectedOutboundDate: "",
};

const TODAY = new Date().toISOString().split("T")[0];

const Step3_OpsAndHandling = () => {
  const dispatch = useDispatch();

  const listingData = useAppSelector(selectListingData);
  const step1Data = useAppSelector((state) => state.booking.formData.step1);
  const step3Data = useAppSelector((state) => state.booking.formData.step3);

  const listingSupportsInbound = listingData?.inboundHandling === true;
  const listingSupportsOutbound = listingData?.outboundHandling === true;
  const noOpsAvailable = !listingSupportsInbound && !listingSupportsOutbound;

  const form = {
    inboundHandling: step3Data.inboundHandling ?? false,
    expectedInboundDate: step3Data.expectedInboundDate ?? "",
    outboundHandling: step3Data.outboundHandling ?? false,
    expectedOutboundDate: step3Data.expectedOutboundDate ?? "",
  };

  const [errors, setErrors] = useState(INITIAL_ERRORS);

  function handleChange(key: string, value: any) {
    dispatch(
      updateStepData({
        step: "step3",
        data: {
          ...step3Data,
          [key]: value,
        },
      }),
    );

    if (key === "expectedInboundDate")
      setErrors((p) => ({ ...p, expectedInboundDate: "" }));
    if (key === "expectedOutboundDate")
      setErrors((p) => ({ ...p, expectedOutboundDate: "" }));
  }

  function validate(): boolean {
    const newErrors: Errors = {
      expectedInboundDate: "",
      expectedOutboundDate: "",
    };

    const bookingStart = step1Data.startDate
      ? new Date(step1Data.startDate)
      : null;
    const bookingEnd = step1Data.endDate ? new Date(step1Data.endDate) : null;

    if (form.inboundHandling) {
      if (!form.expectedInboundDate) {
        newErrors.expectedInboundDate = "Expected inbound date is required.";
      } else if (bookingStart && bookingEnd) {
        const inbound = new Date(form.expectedInboundDate);
        if (inbound < bookingStart || inbound > bookingEnd)
          newErrors.expectedInboundDate =
            "Inbound date must be within booking dates.";
      }
    }

    if (form.outboundHandling) {
      if (!form.expectedOutboundDate) {
        newErrors.expectedOutboundDate = "Expected outbound date is required.";
      } else if (bookingStart && bookingEnd) {
        const outbound = new Date(form.expectedOutboundDate);

        if (outbound < bookingStart || outbound > bookingEnd)
          newErrors.expectedOutboundDate =
            "Outbound date must be within booking dates.";

        if (
          form.inboundHandling &&
          form.expectedInboundDate &&
          outbound <= new Date(form.expectedInboundDate)
        )
          newErrors.expectedOutboundDate =
            "Outbound must be after inbound date.";
      }
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  }

  function handleContinue() {
    if (!validate()) return;
    dispatch(completeStep(3));
    dispatch(setStep(4));
  }
  return (
    <div className="w-full max-w-2xl space-y-6 px-1">
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">
          Operations &amp; Handling
        </h2>
        <StyledDivider />
      </div>

      <div className="space-y-6">
        {noOpsAvailable ? (
          <div className="flex items-center gap-3 p-4 bg-gray-50 border border-gray-200 rounded-xl">
            <AlertCircle className="text-gray-400 shrink-0" size={20} />
            <p className="text-sm font-medium text-gray-600">
              This warehouse does not offer inbound or outbound handling services.
            </p>
          </div>
        ) : (
          <>
            {/* Inbound */}
            {listingSupportsInbound && (
              <div className="space-y-3">
                <Checkbox
                  label="Inbound handling"
                  checked={form.inboundHandling}
                  id="inbound-handling"
                  onChange={(e) => handleChange("inboundHandling", e.target.checked)}
                />
                {form.inboundHandling && (
                  <div className="pl-7 space-y-1">
                    <DateInput
                      label="Expected inbound date"
                      value={form.expectedInboundDate}
                      onChange={(e) =>
                        handleChange("expectedInboundDate", e.target.value)
                      }
                      min={TODAY}
                    />
                    {errors.expectedInboundDate && (
                      <p className="text-red-500 text-xs ml-1">
                        {errors.expectedInboundDate}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Outbound */}
            {listingSupportsOutbound && (
              <div className="space-y-3">
                <Checkbox
                  label="Outbound handling"
                  id="outbound-handling"
                  checked={form.outboundHandling}
                  onChange={(e) => handleChange("outboundHandling", e.target.checked)}
                />
                {form.outboundHandling && (
                  <div className="pl-7 space-y-1">
                    <DateInput
                      label="Expected outbound date"
                      value={form.expectedOutboundDate}
                      onChange={(e) =>
                        handleChange("expectedOutboundDate", e.target.value)
                      }
                      min={TODAY}
                    />
                    {errors.expectedOutboundDate && (
                      <p className="text-red-500 text-xs ml-1">
                        {errors.expectedOutboundDate}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            <div className="flex items-center gap-3 p-4 bg-blue-50 border border-blue-100 rounded-xl">
              <AlertCircle className="text-blue-600 shrink-0" size={20} />
              <p className="text-sm font-medium text-blue-900">
                Handling fees are shown in the price breakdown.
              </p>
            </div>
          </>
        )}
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

export default Step3_OpsAndHandling;
