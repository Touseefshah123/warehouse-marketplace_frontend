"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle } from "lucide-react";
import StyledDivider from "@/components/common/StyledDivider";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@/redux/hooks";
import { RootState } from "@/redux/store";
import { appStore } from "@/redux/store";
import {
  updateStepData,
  selectListingId,
  setBookingId,
  setDueNow,
  setBookingCreated,
  setStep,
} from "@/redux/features/customer(buyer)/bookingSlice";
import Checkbox from "@/components/common/Checkbox";
import { createBookingApi } from "@/api/buyer/booking.api";
import { toast } from "sonner";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { useRouter } from "next/navigation";
import PolicyModal from "@/components/common/PolicyModal";

interface AgreementData {
  agreedToWarehouseRules: boolean;
  agreedToCancellationPolicy: boolean;
}

const Step4_ReviewBooking = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const step1 = useAppSelector((state) => state.booking.formData.step1);
  const step2 = useAppSelector((state) => state.booking.formData.step2);
  const listingId = useAppSelector(selectListingId);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [openModal, setOpenModal] = useState<"rules" | "policy" | null>(null);

  const [form, setForm] = useState<AgreementData>(() => {
    const s4 = (appStore.getState() as RootState).booking.formData.step4;
    return {
      agreedToWarehouseRules: s4.agreedToWarehouseRules ?? false,
      agreedToCancellationPolicy: s4.agreedToCancellationPolicy ?? false,
    };
  });

  const formRef = useRef(form);
  formRef.current = form;

  // If page was refreshed, Redux state is lost — redirect to step 1 so the
  // user re-fills the form instead of submitting null values to the backend.
  useEffect(() => {
    if (!step1.startDate || !step1.storageType || !step1.numberOfPallets) {
      toast.info("Session expired. Please fill in your booking details again.");
      dispatch(setStep(1));
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Save to Redux on unmount so back-navigation restores checkboxes
  useEffect(() => {
    return () => {
      dispatch(updateStepData({ step: "step4", data: formRef.current }));
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function handleChange<K extends keyof AgreementData>(
    key: K,
    value: AgreementData[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError("");
  }

  async function handleConfirm() {
    if (!step1.startDate || !step1.storageType || !step1.numberOfPallets) {
      toast.error("Booking data is missing. Please start over.");
      dispatch(setStep(1));
      return;
    }

    if (!form.agreedToWarehouseRules || !form.agreedToCancellationPolicy) {
      setError("Please agree to both policies before confirming.");
      return;
    }

    dispatch(
      updateStepData({
        step: "step4",
        data: {
          agreedToWarehouseRules: form.agreedToWarehouseRules,
          agreedToCancellationPolicy: form.agreedToCancellationPolicy,
        },
      }),
    );

    try {
      setLoading(true);
      const response = await createBookingApi({
        listingId: listingId!,
        storageType: step1.storageType!,
        numberOfPallets: step1.numberOfPallets!,
        startDate: step1.startDate!,
        endDate: step1.endDate!,
        billingFrequency: step1.billingFrequency!,
        inventoryPreferences: step2.inventoryPreferences ?? [],
        isFragile: step2.isFragile ?? false,
        isTemperatureSensitive: step2.isTemperatureSensitive ?? false,
        agreedToWarehouseRules: form.agreedToWarehouseRules,
        agreedToCancellationPolicy: form.agreedToCancellationPolicy,
      });

      if (!response.id) {
        toast.error(
          "Booking created but ID not returned. Please contact support.",
        );
        return;
      }
      dispatch(setBookingId(response.id));
      if (response.priceBreakdown?.dueNow != null) {
        dispatch(setDueNow(response.priceBreakdown.dueNow));
      }
      dispatch(setBookingCreated(true));
      toast.success("Booking created! Proceed to payment.");
      router.push(`/payments/${response.id}`);
    } catch (err: any) {
      toast.error(
        err?.message || "Failed to create booking. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  const reviewRows = [
    { label: "Storage Type", value: step1.storageType || "—" },
    { label: "Number of Pallets", value: step1.numberOfPallets ?? "—" },
    { label: "Start Date", value: step1.startDate || "—" },
    { label: "End Date", value: step1.endDate || "—" },
    { label: "Payment Frequency", value: step1.billingFrequency || "—" },
    {
      label: "Inventory Preferences",
      value: step2.inventoryPreferences?.length
        ? step2.inventoryPreferences.join(", ")
        : "—",
    },
    { label: "Fragile", value: step2.isFragile ? "Yes" : "No" },
    { label: "Temperature-sensitive", value: step2.isTemperatureSensitive ? "Yes" : "No" },
  ];

  return (
    <div className="w-full max-w-2xl space-y-6 px-1">
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Review Booking</h2>
        <StyledDivider />
      </div>

      {/* Review Table */}
      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white">
        {reviewRows.map((item, index) => (
          <div
            key={index}
            className={`flex justify-between items-center px-4 py-3 ${
              index !== reviewRows.length - 1 ? "border-b border-slate-100" : ""
            }`}
          >
            <span className="text-sm font-semibold text-slate-700">
              {item.label}
            </span>
            <span className="text-sm text-slate-500">{String(item.value)}</span>
          </div>
        ))}
      </div>

      {/* Agreements */}
      <div className="space-y-3 pt-1">
        <Checkbox
          label={
            <>
              I agree to the{" "}
              <button
                type="button"
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); setOpenModal("rules"); }}
                className="underline text-[#0a6847] hover:text-[#085036]"
              >
                warehouse rules
              </button>
            </>
          }
          id="warehouse-rules"
          checked={form.agreedToWarehouseRules}
          onChange={(e) => handleChange("agreedToWarehouseRules", e.target.checked)}
        />
        <Checkbox
          label={
            <>
              I agree to the{" "}
              <button
                type="button"
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); setOpenModal("policy"); }}
                className="underline text-[#0a6847] hover:text-[#085036]"
              >
                cancellation policy
              </button>
            </>
          }
          id="cancellation-policy"
          checked={form.agreedToCancellationPolicy}
          onChange={(e) => handleChange("agreedToCancellationPolicy", e.target.checked)}
        />
      </div>

      {/* Policy Modals */}
      <PolicyModal
        open={openModal === "rules"}
        onClose={() => setOpenModal(null)}
        title="Warehouse Rules & Regulations"
        sections={[
          { title: "Booking & Access", items: ["All bookings must be confirmed through the FLX platform before goods can be moved in.", "Access is only permitted during operating hours (6:00 AM – 10:00 PM, Sat–Thu).", "Unauthorised access outside booking hours requires written approval from the warehouse operator."] },
          { title: "Inbound & Outbound Handling", items: ["Goods must arrive within the scheduled inbound window. Late arrivals may incur additional fees.", "All pallets must be shrink-wrapped and labelled with your SKU reference number.", "Hazardous or restricted goods must be declared at booking time; undeclared goods will be rejected.", "Outbound dispatches must be pre-authorised via the platform at least 24 hours in advance."] },
          { title: "Storage & Liability", items: ["Temperature-controlled storage is maintained at agreed levels. Deviations must be reported immediately.", "FLX is not liable for damage resulting from improper packaging or labelling by the buyer.", "The buyer is responsible for insuring their goods unless insurance is explicitly included."] },
          { title: "Prohibited Items", items: ["Firearms, explosives, or IATA/IMDG dangerous goods without approval.", "Counterfeit or IP-infringing goods.", "Any item prohibited under Saudi Arabian law."] },
        ]}
      />
      <PolicyModal
        open={openModal === "policy"}
        onClose={() => setOpenModal(null)}
        title="Cancellation Policy"
        sections={[
          { title: "Refund Schedule", items: ["7+ days before start date → 100% refund.", "3–6 days before start date → 75% refund.", "1–2 days before start date → 50% refund.", "Same day or after start date → No refund."] },
          { title: "How to Cancel", items: ["Cancellations must be submitted through FLX under My Bookings → Cancel Booking.", "Verbal or email cancellations are not accepted.", "Confirmation is sent within 1 business hour of submission."] },
          { title: "Refund Processing", items: ["Eligible refunds are processed within 5–7 business days to the original payment method.", "Handling fees are non-refundable once the service has been performed.", "Partial-period refunds are not issued for early termination after the booking start date."] },
          { title: "Force Majeure", items: ["In cases of natural disaster or government restriction, FLX will issue a full refund.", "Medical emergencies with documentation may be reviewed for exceptional consideration."] },
        ]}
      />

      {/* Validation error */}
      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-xl">
          <AlertCircle className="text-red-500 shrink-0" size={20} />
          <p className="text-sm font-medium text-red-700">{error}</p>
        </div>
      )}

      <div className="flex justify-center pt-2">
        <button
          onClick={handleConfirm}
          disabled={loading}
          className="p-6 py-3 rounded-xl max-w-60 bg-primary w-full text-white font-bold hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {loading ? <DotLoader size="sm" color="white" /> : "Confirm Booking"}
        </button>
      </div>
    </div>
  );
};

export default Step4_ReviewBooking;
