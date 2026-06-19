"use client";

import { useAppSelector } from "@/redux/hooks";
import {
  selectListingData,
  selectCurrentStep,
  selectDueNow,
} from "@/redux/features/customer(buyer)/bookingSlice";

const REVIEW_STEP = 4;
const cycleDaysByFrequency: Record<string, number | null> = {
  DAILY: 1,
  WEEKLY: 7,
  MONTHLY: 30,
  FULL: null,
};

const InfoTable = () => {
  const listingData = useAppSelector(selectListingData);
  const currentStep = useAppSelector(selectCurrentStep);

  const step1 = useAppSelector((state) => state.booking.formData.step1);
  const dueNow = useAppSelector(selectDueNow);

  const costDetails = listingData?.costDetails;

  const pallets = step1.numberOfPallets ?? 0;
  const pricePerPallet =
    costDetails?.ratePerPallet ?? listingData?.pricePerPalletePerMonth ?? 0;

  const start = step1.startDate ? new Date(step1.startDate) : null;
  const end = step1.endDate ? new Date(step1.endDate) : null;
  const durationDays =
    start && end
      ? Math.max((end.getTime() - start.getTime()) / 86400000, 0)
      : 0;
  const durationMonths = parseFloat((durationDays / 30).toFixed(2));

  const handlingFees = 0;

  // Use user-entered data when available, fall back to listing costDetails
  const canCalcMonthly = pallets > 0 && pricePerPallet > 0;

  const displayPallets =
    pallets > 0 ? pallets : (costDetails?.storagePallets ?? 0);
  const displayRate = pricePerPallet;
  const displayDuration =
    durationMonths > 0 ? durationMonths : (costDetails?.durationMonths ?? 0);
  const displayMonthlyCost = canCalcMonthly
    ? pallets * pricePerPallet
    : (costDetails?.monthlyCost ?? 0);

  // Discount eligibility — use user input when available, fall back to costDetails thresholds
  const effectivePallets = displayPallets;
  const effectiveDurationDays =
    durationDays > 0 ? durationDays : (costDetails?.durationMonths ?? 0) * 30;

  const volDiscountPct = costDetails?.volumeDiscountPercentage ?? 0;
  const volMinPallets = costDetails?.minimumVolumeForDiscount ?? Infinity;
  const ltDiscountPct = costDetails?.longTermDiscountPercentage ?? 0;
  const ltMinDays = costDetails?.minimumDurationForDiscount ?? Infinity;

  const volumeDiscountEligible =
    volDiscountPct > 0 && effectivePallets >= volMinPallets;
  const longTermDiscountEligible =
    ltDiscountPct > 0 && effectiveDurationDays >= ltMinDays;

  const getDaysInMonth = (date: Date): number => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };
  const billingFrequency = step1.billingFrequency ?? null;

  const daysInStartMonth = start ? getDaysInMonth(start) : 30;
  const dailyRate = pricePerPallet > 0 ? pricePerPallet / daysInStartMonth : 0;
  const hasEstimateInputs =
    pallets > 0 && dailyRate > 0 && durationDays > 0 && !!billingFrequency;
  const billedDays =
    billingFrequency === "FULL"
      ? durationDays
      : (cycleDaysByFrequency[billingFrequency ?? ""] ?? 0);
  const periodBaseAmount = hasEstimateInputs
    ? pallets * dailyRate * billedDays
    : 0;
  const combinedDiscountPct =
    (volumeDiscountEligible ? volDiscountPct : 0) +
    (longTermDiscountEligible ? ltDiscountPct : 0);
  const discountAmount = hasEstimateInputs
    ? periodBaseAmount * (combinedDiscountPct / 100)
    : 0;
  const periodAfterDiscount = Math.max(
    0,
    periodBaseAmount + handlingFees - discountAmount,
  );
  const displaySubtotal = periodAfterDiscount;
  const estimatedDueNow = displaySubtotal;

  const cycleInfo =
    hasEstimateInputs && billingFrequency
      ? {
          label:
            billingFrequency === "FULL"
              ? "Full Payment"
              : `${billingFrequency[0]}${billingFrequency.slice(1).toLowerCase()} Payment`,
          amount: periodAfterDiscount,
        }
      : null;

  const fmt = (n: number) =>
    n > 0
      ? `SAR ${n.toLocaleString("en-SA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
      : "—";

  const fmtDuration = (d: number) => {
    if (d <= 0) return "—";
    const months = Math.floor(d);
    const days = Math.round((d - months) * 30);
    if (months === 0) return `${days} day${days !== 1 ? "s" : ""}`;
    if (days === 0) return `${months} month${months !== 1 ? "s" : ""}`;
    return `${months} month${months !== 1 ? "s" : ""} ${days} day${days !== 1 ? "s" : ""}`;
  };

  return (
    <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white max-w-sm">
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-center text-sm">
          <span className="font-bold text-gray-800">Storage</span>
          <span className="text-gray-600">
            {displayPallets > 0 ? `${displayPallets} pallets` : "—"}
          </span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="font-bold text-gray-800">Rate</span>
          <span className="text-gray-600">
            {displayRate > 0 ? `SAR ${displayRate} / pallet` : "—"}
          </span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="font-bold text-gray-800">Monthly Cost</span>
          <span className="text-gray-600">
            {displayMonthlyCost > 0
              ? `${fmt(displayMonthlyCost)} / month`
              : "—"}
          </span>
        </div>
        <div className="flex justify-between items-center text-sm">
          <span className="font-bold text-gray-800">Duration</span>
          <span className="text-gray-600">{fmtDuration(displayDuration)}</span>
        </div>
        {/* Volume discount row */}
        {volDiscountPct > 0 && volMinPallets !== Infinity && (
          <div className="flex justify-between items-center text-sm">
            <span className="font-bold text-gray-800">
              Volume discount ({volDiscountPct}%)
            </span>
            <span className="text-gray-600">{volMinPallets}+ pallets</span>
          </div>
        )}

        {/* Long-term discount row */}
        {ltDiscountPct > 0 && ltMinDays !== Infinity && (
          <div className="flex justify-between items-center text-sm">
            <span className="font-bold text-gray-800">
              Long-term discount ({ltDiscountPct}%)
            </span>
            <span className="text-gray-600">{ltMinDays}+ days</span>
          </div>
        )}
        {discountAmount > 0 && (
          <div className="flex justify-between items-center text-sm">
            <span className="font-bold text-gray-800">Discount</span>
            <span className="text-green-600">-{fmt(discountAmount)}</span>
          </div>
        )}
        <div className="flex justify-between items-center text-sm">
          <span className="font-bold text-gray-800">Subtotal</span>
          <span className="text-gray-600">{fmt(displaySubtotal)}</span>
        </div>
        {cycleInfo && (
          <div className="flex justify-between items-center text-sm border-t border-gray-100 pt-3">
            <span className="font-bold text-gray-800">{cycleInfo.label}</span>
            <span className="text-gray-600">{fmt(cycleInfo.amount)}</span>
          </div>
        )}
      </div>

      {/* Step 4 — estimated due now (frontend calc) — only when backend value not yet available */}
      {currentStep === REVIEW_STEP && cycleInfo && dueNow == null && (
        <div className="flex justify-between items-center px-4 py-3 border-t border-gray-100">
          <span className="text-base font-bold text-[#0a6847]">Due Now</span>
          <span className="text-base font-bold text-[#0a6847]">
            {fmt(estimatedDueNow)}
          </span>
        </div>
      )}

      {/* Backend-confirmed due now — takes priority whenever available */}
      {dueNow != null && (
        <div className="flex justify-between items-center px-4 py-3 border-t border-gray-100">
          <span className="text-base font-bold text-[#0a6847]">Due Now</span>
          <span className="text-base font-bold text-[#0a6847]">
            {fmt(dueNow)}
          </span>
        </div>
      )}
    </div>
  );
};

export default InfoTable;
