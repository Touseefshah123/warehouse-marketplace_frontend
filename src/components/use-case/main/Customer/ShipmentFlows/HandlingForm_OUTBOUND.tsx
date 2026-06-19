import { TextAreaInput } from "@/components/common/microComponents/TextAreaInput";
import StyledDivider from "@/components/common/StyledDivider";
import { Checkbox, SelectInput, TextInput } from "@/lib/imports/components";
import { useState } from "react";
import { createHandlingRequestApi, OutboundHandlingPayload } from "@/api/buyer/operations.api"; import { toast } from "sonner";
interface FormState {
    fromBooking: string;
    palletCount: string;
    skuReference: string;
    readyByDate: string;
    readyByTime: string;

    // isFragile: boolean;
    // isHazardous: boolean;
    // isLiftgateRequired: boolean;
    // specialInstructions: string;
}


const INITIAL_FORM: FormState = {
    fromBooking: "",
    palletCount: "",
    skuReference: "",
    readyByDate: "",
    readyByTime: "",
    // isFragile: false,
    // isHazardous: false,
    // isLiftgateRequired: false,
    // specialInstructions: "",
};

const INITIAL_ERRORS: Record<keyof FormState, string> = {
    fromBooking: "",
    palletCount: "",
    skuReference: "",
    readyByDate: "",
    readyByTime: "",
    // isFragile: "",
    // isHazardous: "",
    // isLiftgateRequired: "",
    // specialInstructions: "",
};

const VALIDATION_RULES: Record<
    keyof FormState,
    { test: (v: any) => boolean; message: string }[]
> = {
    fromBooking: [{ test: (v) => !!v, message: "Required field" }],
    palletCount: [{ test: (v) => !!v, message: "Required field" }],
    skuReference: [],
    readyByDate: [
        { test: (v) => !!v, message: "Required field" },
        {
            test: (v) => {
                if (!v) return true;
                const selected = new Date(v + "T00:00:00");
                const today = new Date(new Date().setHours(0, 0, 0, 0));
                return selected >= today;
            },
            message: "Ready by date must not be in the past.",
        }
    ],
    readyByTime: [{ test: (v) => !!v, message: "Required field" }],
    // isFragile: [{ test: (v) => !!v, message: "Required field" }],
    // isHazardous: [{ test: (v) => !!v, message: "Required field" }],
    // isLiftgateRequired: [{ test: (v) => !!v, message: "Required field" }],
    // specialInstructions: [{ test: (v) => !!v, message: "Required field" }],
};


export const HandlingForm_OUTBOUND = (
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
        return !hasError;
    };

    const handleChange = (field: keyof FormState, value: any) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        const err = validateField(field, value);
        setErrors((prev) => ({ ...prev, [field]: err }));
    };

    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (validateAll()) {
            setIsLoading(true);
            try {
                const payload: OutboundHandlingPayload = {
                    bookingId: form.fromBooking,
                    numberOfPallets: parseInt(form.palletCount) || 0,
                    batchNumber: form.skuReference || undefined,
                    readyByDate: form.readyByDate,
                    expectedTime: form.readyByTime,
                };
                const response = await createHandlingRequestApi("OUTBOUND", payload);
                // alert("Outbound request created successfully!");
                toast.success("Outbound request created successfully!");

                setForm(INITIAL_FORM);
                setErrors(INITIAL_ERRORS);
            } catch (error: any) {
                console.error("Failed to create outbound request:", error);
                // alert(error?.message || "Failed to create outbound request");
                toast.error(error?.message || "Failed to create outbound request");
            } finally {
                setIsLoading(false);
            }
        } else {
            toast.error("Please fill all the required fields");
        }
    };

    return (
        <>
            <form onSubmit={(e) => handleSubmit(e)} className="space-y-8">
                {/* Section 1: Outgoing Shipment Details */}
                <div className="space-y-4">
                    <div className="space-y-1">
                        <h3 className="text-xl font-bold text-gray-900">Outgoing Shipment Details</h3>
                        <StyledDivider />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <SelectInput
                            label="From Booking"
                            value={form.fromBooking}
                            onValueChange={(val) => handleChange("fromBooking", val)}
                            error={errors.fromBooking}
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
                            label="Batch / SKU Reference (Optional)"
                            type="text"
                            placeholder="Enter Batch / SKU Reference"
                            value={form.skuReference}
                            onChange={(e) => handleChange("skuReference", e.target.value)}
                            error={errors.skuReference}
                        />
                        <TextInput
                            label="Ready by"
                            type="date"
                            value={form.readyByDate}
                            onChange={(e) => handleChange("readyByDate", e.target.value)}
                            error={errors.readyByDate}
                        />
                        <TextInput
                            label="Expected Time"
                            type="time"
                            value={form.readyByTime}
                            onChange={(e) => handleChange("readyByTime", e.target.value)}
                            error={errors.readyByTime}
                        />

                    </div>
                </div>

                {/* Section 2: Handling & Compliance */}
                {/* <div className="space-y-4">
                    <div className="space-y-1">
                        <h3 className="text-xl font-bold text-gray-900">Handling & Compliance</h3>
                        <StyledDivider />
                    </div>

                    <div className="space-y-6">
                        <div className="relative">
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
                    </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-1">
                            <Checkbox
                                id="outbound-fragile"
                                label="Fragile"
                                checked={form.isFragile}
                                onChange={(e) => handleChange("isFragile", e.target.checked)}
                            />
                            <Checkbox
                                id="outbound-hazardous"
                                label="Hazardous Materials"
                                checked={form.isHazardous}
                                onChange={(e) => handleChange("isHazardous", e.target.checked)}
                            />
                            <Checkbox
                                id="outbound-liftgate"
                                label="Liftgate Required"
                                checked={form.isLiftgateRequired}
                                onChange={(e) => handleChange("isLiftgateRequired", e.target.checked)}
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
                </div> */}

                <div className="flex flex-row items-center justify-center pt-6">
                    <button
                        type="submit"
                        className="px-8 py-3 bg-[#0a6847] hover:bg-[#085036] text-white font-semibold text-sm rounded-xl transition-all cursor-pointer shadow-md hover:shadow-lg active:scale-95 flex items-center gap-2"
                    >
                        Submit Request
                    </button>
                </div>
            </form>
        </>
    )
}