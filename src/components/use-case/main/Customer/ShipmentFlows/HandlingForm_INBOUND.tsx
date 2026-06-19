import { TextAreaInput } from "@/components/common/microComponents/TextAreaInput";
import { Checkbox, SelectInput, StyledDivider, TextInput } from "@/lib/imports/components";
import { useState } from "react";
import { createHandlingRequestApi, InboundHandlingPayload } from "@/api/buyer/operations.api";
import { toast } from "sonner";


interface FormState {
    bookingNumberSelection: string;
    palletCount: string;
    estimatedWeight: string;
    estimatedVolume: string;
    skuReference?: string;
    arrivalDate: string;
    expiryDate: string;
    expectedTime: string;
    // temperatureRequirement: string;
    isFragile: boolean;
    isHazardous: boolean;
    liftgateRequired: boolean;
    specialInstructions: string;
}

const INITIAL_FORM: FormState = {
    bookingNumberSelection: "",
    palletCount: "",
    estimatedWeight: "",
    estimatedVolume: "",
    skuReference: "",
    arrivalDate: "",
    expiryDate: "2030-05-31",
    expectedTime: "",
    // temperatureRequirement: "",
    isFragile: false,
    isHazardous: false,
    liftgateRequired: false,
    specialInstructions: "",
};

const INITIAL_ERRORS: Record<keyof FormState, string> = {
    bookingNumberSelection: "",
    palletCount: "",
    estimatedWeight: "",
    estimatedVolume: "",
    skuReference: "",
    arrivalDate: "",
    expiryDate: "",
    expectedTime: "",
    // temperatureRequirement: "",
    isFragile: "",
    isHazardous: "",
    liftgateRequired: "",
    specialInstructions: "",
};


const VALIDATION_RULES: Record<
    keyof FormState,
    { test: (v: any) => boolean; message: string }[]
> = {
    bookingNumberSelection: [{ test: (v) => !!v, message: "Required field" }],
    palletCount: [{ test: (v) => !!v, message: "Required field" }],
    estimatedWeight: [{ test: (v) => !!v, message: "Required field" }],
    estimatedVolume: [{ test: (v) => !!v, message: "Required field" }],
    skuReference: [],
    expiryDate: [
        {
            test: (v) => {
                if (!v) return true;
                const selected = new Date(v + "T00:00:00");
                const today = new Date(new Date().setHours(0, 0, 0, 0));
                return selected >= today;
            },
            message: "Pickup date must not be in the past.",
        }
    ],
    arrivalDate: [
        {
            test: (v) => !!v, message: "Required field"
        },
        {
            test: (v) => {
                if (!v) return true;
                const selected = new Date(v + "T00:00:00");
                const today = new Date(new Date().setHours(0, 0, 0, 0));
                return selected >= today;
            },
            message: "Arrival date must not be in the past.",
        }
    ],
    expectedTime: [{ test: (v) => !!v, message: "Required field" }],
    // temperatureRequirement: [{ test: (v) => !!v, message: "Required field" }],
    isFragile: [],
    isHazardous: [],
    liftgateRequired: [],
    specialInstructions: [],

};

export const HandlingForm_INBOUND = (
    { bookingOptions }: { bookingOptions: { label: string; value: string }[] }
) => {

    const [form, setForm] = useState<FormState>(INITIAL_FORM);
    const [errors, setErrors] = useState<Record<keyof FormState, string>>(INITIAL_ERRORS);

    const validateField = (field: keyof FormState, value: any): string => {
        const rules = VALIDATION_RULES[field];
        if (!rules) return "";

        for (const rule of rules) {
            if (!rule.test(value)) {
                return rule.message;
            }
        }

        return "";
    };

    const validateAll = () => {
        let hasError = false;
        const newErrors: Record<keyof FormState, string> = { ...INITIAL_ERRORS };

        (Object.keys(VALIDATION_RULES) as (keyof FormState)[]).forEach((field) => {
            const err = validateField(field, form[field]);
            newErrors[field] = err;
            if (err) {
                hasError = true;
            }
        });
        setErrors(newErrors);
        if (hasError) {
            toast.error("Please fill all the required fields correctly");
        }
        return !hasError;
    };

    const handleChange = (field: keyof FormState, value: any) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        const err = validateField(field, value);
        setErrors((prev) => ({ ...prev, [field]: err }));
    };

    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent, isDraft: boolean) => {
        e.preventDefault();
        if (isDraft) {
        } else {
            if (validateAll()) {
                setIsLoading(true);
                try {
                    const payload: InboundHandlingPayload = {
                        bookingId: form.bookingNumberSelection,
                        numberOfPallets: parseInt(form.palletCount) || 0,
                        estimatedWeightKg: parseFloat(form.estimatedWeight) || 0,
                        estimatedVolumeM3: parseFloat(form.estimatedVolume) || 0,
                        batchNumber: form.skuReference || undefined,
                        isFragile: form.isFragile,
                        isHazardous: form.isHazardous,
                        liftgateRequired: form.liftgateRequired,
                        arrivalDate: form.arrivalDate,
                        expectedTime: form.expectedTime,
                    };
                    const response = await createHandlingRequestApi("INBOUND", payload);
                    // alert("Inbound request created successfully!");
                    toast.success("Inbound request created successfully!");

                    setForm(INITIAL_FORM);
                    setErrors(INITIAL_ERRORS);
                } catch (error: any) {
                    console.error("Failed to create inbound request:", error);
                    // alert(error?.message || "Failed to create inbound request");
                    toast.error(error?.message || "Failed to create inbound request");
                } finally {
                    setIsLoading(false);
                }
            } else {
            }
        }
    };
    return (
        <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-8">
            {/* Section 1: Inventory Details */}
            <div className="space-y-4">
                <div className="space-y-1">
                    <h3 className="text-xl font-bold text-gray-900">Incoming Shipment Details</h3>
                    <StyledDivider />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <SelectInput
                        label="Against Booking"
                        value={form.bookingNumberSelection}
                        onValueChange={(val) => handleChange("bookingNumberSelection", val)}
                        error={errors.bookingNumberSelection}
                        placeholder="Select Booking"
                        options={bookingOptions}
                    />
                    <TextInput
                        label="Number of Pallets"
                        type="number"
                        placeholder="Enter Number of Pallets"
                        value={form.palletCount}
                        onChange={(e) => handleChange("palletCount", e.target.value)}
                        error={errors.palletCount}
                    />
                    <TextInput
                        label="Estimated Weight (kg)"
                        type="number"
                        placeholder="Enter Estimated Weight"
                        value={form.estimatedWeight}
                        onChange={(e) => handleChange("estimatedWeight", e.target.value)}
                        error={errors.estimatedWeight}
                    />
                    <TextInput
                        label="Estimated Volume (m³)"
                        type="number"
                        placeholder="Enter Estimated Volume"
                        value={form.estimatedVolume}
                        onChange={(e) => handleChange("estimatedVolume", e.target.value)}
                        error={errors.estimatedVolume}
                    />
                    <TextInput
                        label="Batch / SKU Reference (Optional)"
                        type="text"
                        placeholder="Enter Batch / SKU Reference"
                        value={form.skuReference}
                        onChange={(e) => handleChange("skuReference", e.target.value)}
                        error={errors.skuReference}
                    />
                    <TextInput
                        label="Expiry Date (Optional)"
                        type="date"
                        value={form.expiryDate}
                        onChange={(e) => handleChange("expiryDate", e.target.value)}
                        error={errors.expiryDate}
                    />
                    <TextInput
                        label="Arrival Date"
                        type="date"
                        value={form.arrivalDate}
                        onChange={(e) => handleChange("arrivalDate", e.target.value)}
                        error={errors.arrivalDate}
                    />
                    <TextInput
                        label="Expected Time"
                        type="time"
                        value={form.expectedTime}
                        onChange={(e) => handleChange("expectedTime", e.target.value)}
                        error={errors.expectedTime}
                    />

                </div>
            </div>

            {/* Section 2: Handling & Compliance */}
            <div className="space-y-4">
                <div className="space-y-1">
                    <h3 className="text-xl font-bold text-gray-900">Handling & Compliance</h3>
                    <StyledDivider />
                </div>

                <div className="space-y-6">
                    {/* <div className="relative">
                        <SelectInput
                            label="Temperature Requirement"
                            value={form.temperatureRequirement}
                            onValueChange={(val) => handleChange("temperatureRequirement", val)}
                            error={errors.temperatureRequirement}
                            placeholder="Select Temperature"
                            options={[
                                { label: "Ambient (15°C to 25°C)", value: "Ambient (15°C to 25°C)" },
                                { label: "Chilled (2°C to 8°C)", value: "Chilled (2°C to 8°C)" },
                                { label: "Frozen (-18°C or below)", value: "Frozen (-18°C or below)" },
                                { label: "Deep Freeze (-25°C)", value: "Deep Freeze (-25°C)" },
                            ]}
                        />
                    </div> */}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-1">
                        <Checkbox
                            id="inbound-fragile"
                            label="Fragile"
                            checked={form.isFragile}
                            onChange={(e) => handleChange("isFragile", e.target.checked)}
                        />
                        <Checkbox
                            id="inbound-hazardous"
                            label="Hazardous Materials"
                            checked={form.isHazardous}
                            onChange={(e) => handleChange("isHazardous", e.target.checked)}
                        />
                        <Checkbox
                            id="inbound-liftgate"
                            label="Liftgate Required"
                            checked={form.liftgateRequired}
                            onChange={(e) => handleChange("liftgateRequired", e.target.checked)}
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-[14px] font-medium text-primary ml-0.5 mb-2">Special Instructions</label>
                        <TextAreaInput
                            rows={4}
                            placeholder="Type here..."
                            value={form.specialInstructions}
                            onChange={(e) => handleChange("specialInstructions", e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Bottom Actions Row */}
            <div className="flex flex-row items-center justify-center pt-6">
                {/* <button
                    type="button"
                    onClick={(e) => handleSubmit(e, true)}
                    className="px-6 py-3 border border-[#0a6847] text-[#0a6847] hover:bg-[#0a6847]/5 hover:border-[#085036] font-semibold text-sm rounded-xl transition-all cursor-pointer shadow-xs active:scale-95"
                >
                    Save as Draft
                </button> */}

                <button
                    type="submit"
                    className="px-8 py-3 bg-[#0a6847] hover:bg-[#085036] text-white font-semibold text-sm rounded-xl transition-all cursor-pointer shadow-md hover:shadow-lg active:scale-95 flex items-center gap-2"
                >
                    Submit Request
                </button>
            </div>


        </form>
    )
}





