"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import TypographyComponent from "@/components/common/TypographyComponent";
import { Button } from "@/components/ui/button";
import BackArrow from "@/components/common/icons/backArrow";
import { MultiSelectListInput } from "@/components/common/microComponents/MultiSelectListInput";
import { updateWarehouseOperationCapabilitiesApi } from "@/api/auth/warehouse.apis";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { toast } from "sonner";
import { completeStep, setStep, updateStepData } from "@/redux/features/auth/registrationSlice";

// ─── Options ──────────────────────────────────────────────────────────────────

const storageTypeOptions = [
    { value: "COLD", label: "COLD" },
    { value: "DRY", label: "DRY" }
];

const servicesOfferedOptions = [
    { value: "PACKING", label: "PACKING" },
    { value: "INVENTORY", label: "INVENTORY" }
];

// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
    storageTypes: string[];
    servicesOffered: string[];
}

const INITIAL_FORM: FormState = {
    storageTypes: [],
    servicesOffered: [],
};

// ─── Validation Rules ─────────────────────────────────────────────────────────
// Each field has an ordered array of { test, message } rules.
// Add, remove, or reorder rules here without touching the rest of the component.

type Rule = { test: (value: any) => boolean; message: string };

const VALIDATION_RULES: Record<keyof FormState, Rule[]> = {
    storageTypes: [
        { test: (v) => v.length > 0, message: "Please select a storage type." },
    ],
    servicesOffered: [
        { test: (v) => v.length > 0, message: "Please select a service offered." },
    ],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function validateField(field: keyof FormState, value: any): string {
    for (const rule of VALIDATION_RULES[field]) {
        if (!rule.test(value)) return rule.message;
    }
    return "";
}

function validateAll(form: FormState): Record<keyof FormState, string> {
    const fields = Object.keys(VALIDATION_RULES) as (keyof FormState)[];
    const errors = {} as Record<keyof FormState, string>;
    for (const field of fields) {
        errors[field] = validateField(field, form[field]);
    }
    return errors;
}

const INITIAL_ERRORS: Record<keyof FormState, string> = {
    storageTypes: "",
    servicesOffered: "",
};

// ─── Component ────────────────────────────────────────────────────────────────

const Step4_WarehouseRegistration = () => {
    const router = useRouter();
    const dispatch = useAppDispatch();

    const [form, setForm] = useState<FormState>(INITIAL_FORM);
    const [errors, setErrors] = useState(INITIAL_ERRORS);
    const [isLoading, setIsLoading] = useState(false);

    const currentStep = useAppSelector((state) => state.registration.currentStep);
    const step4Data = useAppSelector((state) => state.registration.formData.warehouse.step4);

    useEffect(() => {
        if (step4Data) {
            setForm(step4Data);
        }
    }, [step4Data]);

    const handleChange = (field: keyof FormState, value: string[]) => {
        if (currentStep > 4) {
            toast.warning("You cannot edit this field", {
                description: "You can only edit this field in the first attempt",
            })
            return;
        };
        setForm((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    };

    const handleNext = async () => {
        if (isLoading) return;
        if (currentStep > 4) {
            router.push("/register/warehouse/5");
            return;
        }

        const newErrors = validateAll(form);
        setErrors(newErrors);
        const hasErrors = Object.values(newErrors).some((e) => e !== "");
        if (hasErrors) return;

        const payload = {
            storageTypes: form.storageTypes,
            services: form.servicesOffered,
        };

        try {
            setIsLoading(true);
            await updateWarehouseOperationCapabilitiesApi(payload);

            dispatch(updateStepData({
                type: "warehouse",
                step: "step4",
                data: {
                    storageTypes: form.storageTypes,
                    servicesOffered: form.servicesOffered,
                }
            }));
            dispatch(completeStep(4));
            dispatch(setStep(5));

            toast.success("Operation capabilities updated successfully");
            router.push("/register/warehouse/5");
        } catch (error: any) {
            console.error("Error updating operation capabilities:", error);
            toast.error("Error updating operation capabilities", {
                description: error.message,
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleBack = () => {
        router.push("/register/warehouse/3");
    };

    return (
        <div className="flex flex-col border border-slate-100 w-full p-6 gap-6 bg-white shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] rounded-[24px]">
            {/* Header */}
            <div className="flex items-center justify-between">
                <BackArrow onClick={handleBack} className="cursor-pointer p-2 hover:bg-primary/5 rounded-sm" />
                <TypographyComponent className="font-bold text-center text-[24px] leading-8 text-[#006747]">
                    Operational Capabilities
                </TypographyComponent>
                <div className="w-6" />
            </div>

            {/* Content */}
            <div className="flex flex-col gap-6">

                {/* Storage Types Supported */}
                <MultiSelectListInput
                    label="Storage types supported"
                    value={form.storageTypes}
                    onValueChange={(value) => handleChange("storageTypes", value)}
                    options={storageTypeOptions}
                    error={errors.storageTypes}
                    singleSelect
                />

                {/* Services Offered */}
                <MultiSelectListInput
                    label="Services offered"
                    value={form.servicesOffered}
                    onValueChange={(value) => handleChange("servicesOffered", value)}
                    options={servicesOfferedOptions}
                    error={errors.servicesOffered}
                    singleSelect
                />

                {/* Submit Button */}
                <div className="flex justify-center mt-2">
                    <Button
                        onClick={handleNext}
                        disabled={isLoading}
                        className="w-full max-w-[240px] h-10 bg-[#006747] hover:bg-[#00553A] text-white font-medium text-[14px] rounded-md"
                    >
                        {isLoading ? <DotLoader size="sm" color="white" /> : currentStep > 4 ? "Next" : "Continue"}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Step4_WarehouseRegistration;