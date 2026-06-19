"use client";

import { useState } from "react";
import SelectComponent from "@/components/common/SelectComponent/index";
import StyledDivider from "@/components/common/StyledDivider";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { TextInput } from "@/lib/imports/components";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  selectBookingId,
  selectDueNow,
  selectListingId,
  setStep,
} from "@/redux/features/customer(buyer)/bookingSlice";
import { confirmPaymentApi } from "@/api/buyer/booking.api";
import { toast } from "sonner";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { useParams, useRouter } from "next/navigation";
import SuccessAlert from "@/components/common/macroComponents/SuccessAlert";

const countryOptions = [
  { value: "SA", label: "Saudi Arabia" },
  { value: "AE", label: "United Arab Emirates" },
  { value: "KW", label: "Kuwait" },
];

interface FormData {
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  billingName: string;
  billingAddress: string;
  country: string;
  city: string;
  postalCode: string;
}

interface Errors {
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  billingName: string;
  billingAddress: string;
  country: string;
  city: string;
  postalCode: string;
}

const INITIAL_FORM: FormData = {
  cardholderName: "",
  cardNumber: "",
  expiryDate: "",
  cvv: "",
  billingName: "",
  billingAddress: "",
  country: "",
  city: "",
  postalCode: "",
};

const INITIAL_ERRORS: Errors = {
  cardholderName: "",
  cardNumber: "",
  expiryDate: "",
  cvv: "",
  billingName: "",
  billingAddress: "",
  country: "",
  city: "",
  postalCode: "",
};

const Step5_PaymentsAndBillings = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const params = useParams<{ bookingId: string }>();
  const reduxBookingId = useAppSelector(selectBookingId);
  const listingId = useAppSelector(selectListingId);

  const bookingId = reduxBookingId ?? params?.bookingId;

  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const dueNow = useAppSelector(selectDueNow);
  const totalAmount = dueNow ?? 0;

  function handleChange<K extends keyof FormData>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  }

  function handleCardNumberChange(raw: string) {
    const digits = raw.replace(/\D/g, "").slice(0, 16);
    const formatted = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
    handleChange("cardNumber", formatted);
  }

  function handleExpiryChange(raw: string) {
    const prev = form.expiryDate;
    const digits = raw.replace(/\D/g, "").slice(0, 4);

    let formatted = digits;
    if (digits.length > 2) {
      formatted = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    } else if (raw.length < prev.length && prev.endsWith("/")) {
      formatted = digits.slice(0, 1);
    }
    handleChange("expiryDate", formatted);
  }

  function handleCvvChange(raw: string) {
    handleChange("cvv", raw.replace(/\D/g, "").slice(0, 4));
  }

  function handleBackToReview() {
    dispatch(setStep(4));

    if (listingId) {
      router.replace(`/booking/${listingId}?step=review`);
      return;
    }

    router.back();
  }

  function validate(): boolean {
    const e: Errors = { ...INITIAL_ERRORS };

    if (!form.cardholderName.trim()) {
      e.cardholderName = "Cardholder name is required.";
    } else if (!/[a-zA-Z]/.test(form.cardholderName)) {
      e.cardholderName = "Name must contain letters, not just numbers.";
    }

    const rawCard = form.cardNumber.replace(/\s/g, "");
    if (!rawCard) {
      e.cardNumber = "Card number is required.";
    } else if (rawCard.length < 13 || rawCard.length > 16) {
      e.cardNumber = "Enter a valid card number (13–16 digits).";
    }

    if (!form.expiryDate) {
      e.expiryDate = "Expiry date is required.";
    } else if (!/^\d{2}\/\d{2}$/.test(form.expiryDate)) {
      e.expiryDate = "Enter expiry as MM/YY (e.g. 12/26).";
    } else {
      const [mm, yy] = form.expiryDate.split("/").map(Number);
      if (mm < 1 || mm > 12) {
        e.expiryDate = "Month must be between 01 and 12.";
      } else {
        const now = new Date();
        const cardExpiry = new Date(2000 + yy, mm, 1); // first day AFTER expiry month
        const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        if (cardExpiry <= thisMonth) {
          e.expiryDate = "This card has expired.";
        }
      }
    }

    if (!form.cvv) {
      e.cvv = "CVV is required.";
    } else if (!/^\d{3,4}$/.test(form.cvv)) {
      e.cvv = "CVV must be 3 or 4 digits.";
    }

    if (!form.billingName.trim()) {
      e.billingName = "Billing name is required.";
    } else if (!/[a-zA-Z]/.test(form.billingName)) {
      e.billingName = "Name must contain letters, not just numbers.";
    }

    if (!form.billingAddress.trim()) {
      e.billingAddress = "Billing address is required.";
    } else if (form.billingAddress.trim().length < 5) {
      e.billingAddress = "Enter a complete billing address.";
    }

    if (!form.country) e.country = "Country is required.";

    if (!form.city.trim()) {
      e.city = "City is required.";
    } else if (!/[a-zA-Z]/.test(form.city)) {
      e.city = "City name must contain letters.";
    }

    if (!form.postalCode.trim()) {
      e.postalCode = "Postal code is required.";
    } else if (!/^[a-zA-Z0-9\s-]{3,10}$/.test(form.postalCode.trim())) {
      e.postalCode = "Enter a valid postal code (3–10 characters).";
    }

    setErrors(e);
    return !Object.values(e).some(Boolean);
  }

  async function handlePay() {
    if (!validate()) return;
    if (!bookingId) {
      toast.error("Booking ID not found. Please restart the booking.");
      return;
    }

    try {
      setLoading(true);
      await confirmPaymentApi(bookingId, {
        cardholderName: form.cardholderName,
        cardNumber: form.cardNumber,
        expiryDate: form.expiryDate,
        billingName: form.billingName,
        billingAddress: form.billingAddress,
        country: form.country,
        city: form.city,
        postalCode: form.postalCode,
        amount: totalAmount,
        currency: "SAR",
      });

      setPaymentSuccess(true);
    } catch (err: any) {
      toast.error(err?.message || "Payment failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const fmt = (n: number) =>
    `SAR ${n.toLocaleString("en-SA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <div className="bg-white rounded-2xl p-6 space-y-6 grow h-fit shadow-xl border border-slate-200">
      <div className="w-full max-w-2xl space-y-8">
        <button
          type="button"
          onClick={handleBackToReview}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
        >
          <ArrowLeft size={18} />
          Back to Review Booking
        </button>

        {/* Payment Information */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900">
              Payment Information
            </h2>
            <StyledDivider />
          </div>

          <div className="space-y-4">
            <div>
              <TextInput
                label="Cardholder Name"
                placeholder="Enter the name on your card"
                value={form.cardholderName}
                onChange={(e) => handleChange("cardholderName", e.target.value)}
              />
              {errors.cardholderName && (
                <p className="text-red-500 text-xs ml-1 mt-1">
                  {errors.cardholderName}
                </p>
              )}
            </div>

            <div>
              <TextInput
                label="Card Number"
                placeholder="1234 5678 9012 3456"
                value={form.cardNumber}
                onChange={(e) => handleCardNumberChange(e.target.value)}
              />
              {errors.cardNumber && (
                <p className="text-red-500 text-xs ml-1 mt-1">
                  {errors.cardNumber}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <TextInput
                  label="Expiry Date"
                  placeholder="MM/YY"
                  value={form.expiryDate}
                  onChange={(e) => handleExpiryChange(e.target.value)}
                />
                {errors.expiryDate && (
                  <p className="text-red-500 text-xs ml-1 mt-1">
                    {errors.expiryDate}
                  </p>
                )}
              </div>
              <div>
                <TextInput
                  label="CVV"
                  placeholder="Enter security code"
                  value={form.cvv}
                  onChange={(e) => handleCvvChange(e.target.value)}
                />
                {errors.cvv && (
                  <p className="text-red-500 text-xs ml-1 mt-1">{errors.cvv}</p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-orange-50 border border-orange-100 rounded-xl">
              <AlertCircle className="text-slate-600 shrink-0" size={20} />
              <p className="text-sm font-medium text-slate-800">
                All card information is encrypted and never stored.
              </p>
            </div>
          </div>
        </div>

        {/* Billing Information */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-bold text-slate-900">
              Billing Information
            </h2>
            <StyledDivider />
          </div>

          <div className="space-y-4">
            <div>
              <TextInput
                label="Billing Name"
                placeholder="Type here.."
                value={form.billingName}
                onChange={(e) => handleChange("billingName", e.target.value)}
              />
              {errors.billingName && (
                <p className="text-red-500 text-xs ml-1 mt-1">
                  {errors.billingName}
                </p>
              )}
            </div>

            <div>
              <TextInput
                label="Billing Address"
                placeholder="Type here.."
                value={form.billingAddress}
                onChange={(e) => handleChange("billingAddress", e.target.value)}
              />
              {errors.billingAddress && (
                <p className="text-red-500 text-xs ml-1 mt-1">
                  {errors.billingAddress}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <SelectComponent
                  label="Country"
                  placeholder="Select"
                  options={countryOptions}
                  value={form.country}
                  onValueChange={(value) => handleChange("country", value)}
                />
                {errors.country && (
                  <p className="text-red-500 text-xs ml-1 mt-1">
                    {errors.country}
                  </p>
                )}
              </div>
              <div>
                <TextInput
                  label="City"
                  placeholder="Enter city"
                  value={form.city}
                  onChange={(e) => handleChange("city", e.target.value)}
                />
                {errors.city && (
                  <p className="text-red-500 text-xs ml-1 mt-1">
                    {errors.city}
                  </p>
                )}
              </div>
              <div>
                <TextInput
                  label="Postal Code"
                  placeholder="Enter postal code"
                  value={form.postalCode}
                  onChange={(e) => handleChange("postalCode", e.target.value)}
                />
                {errors.postalCode && (
                  <p className="text-red-500 text-xs ml-1 mt-1">
                    {errors.postalCode}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Amount summary */}
        {totalAmount > 0 && (
          <div className="flex justify-between items-center p-4 bg-slate-50 border border-slate-200 rounded-xl">
            <span className="font-bold text-slate-800">Total Amount</span>
            <span className="text-lg font-bold text-[#0a6847]">
              {fmt(totalAmount)}
            </span>
          </div>
        )}
      </div>

      <div className="flex justify-center pt-2">
        <button
          onClick={handlePay}
          disabled={loading}
          className="p-6 py-3 rounded-xl max-w-60 bg-primary w-full text-white font-bold hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {loading ? (
            <DotLoader size="sm" color="white" />
          ) : (
            "Pay & Confirm Booking"
          )}
        </button>
      </div>

      <SuccessAlert
        isOpen={paymentSuccess}
        onClose={() => router.push("/customer/bookings")}
        title="Payment Successful"
        description="Your booking request has been submitted to the warehouse."
        warningMessage="You'll receive a confirmation once the warehouse approves your request."
        primaryButton={{
          label: "View Booking Details",
          onClick: () => router.push(`/customer/bookings/${bookingId}`),
        }}
        secondaryButton={{
          label: "Go to Dashboard",
          onClick: () => router.push("/customer/dashboard"),
        }}
      />
    </div>
  );
};

export default Step5_PaymentsAndBillings;
