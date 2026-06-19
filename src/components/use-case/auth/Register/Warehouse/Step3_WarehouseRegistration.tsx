"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import TypographyComponent from "@/components/common/TypographyComponent";
import { Button } from "@/components/ui/button";
import BackArrow from "@/components/common/icons/backArrow";
import { TextInput, SelectInput } from "@/lib/imports/components";
import { updateWarehouseOperationsApi } from "@/api/auth/warehouse.apis";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { toast } from "sonner";
import { useAppSelector } from "@/redux/hooks";
import { useDispatch } from "react-redux";
import { completeStep, setStep, updateStepData } from "@/redux/features/auth/registrationSlice";

// ─── Options ──────────────────────────────────────────────────────────────────

const operatorOptions = [
    { value: "3pl", label: "3PL (Third Party Logistics)" },
    { value: "distributor", label: "Distributor" },
    { value: "manufacturer", label: "Manufacturer" },
    { value: "retailer", label: "Retailer" },
    { value: "other", label: "Other" },
];

// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
    operatorType: string;
    yearsInOperation: string;
    numberOfFacilities: string;
}

const INITIAL_FORM: FormState = {
    operatorType: "",
    yearsInOperation: "",
    numberOfFacilities: "",
};

// ─── Validation Rules ─────────────────────────────────────────────────────────
// Each field has an ordered array of { test, message } rules.
// Add, remove, or reorder rules here without touching the rest of the component.

type Rule = { test: (value: string) => boolean; message: string };

const VALIDATION_RULES: Record<keyof FormState, Rule[]> = {
    operatorType: [
        { test: (v) => v.length > 0, message: "Please select an operator type." },
    ],
    yearsInOperation: [
        { test: (v) => v.trim().length > 0, message: "Years in operation is required." },
        { test: (v) => Number(v) >= 0, message: "Please enter a valid number." },
    ],
    numberOfFacilities: [
        { test: (v) => v.trim().length > 0, message: "Number of facilities is required." },
        { test: (v) => Number(v) >= 1, message: "Must have at least 1 facility." },
    ],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function validateField(field: keyof FormState, value: string): string {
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
    operatorType: "",
    yearsInOperation: "",
    numberOfFacilities: "",
};

// ─── Component ────────────────────────────────────────────────────────────────

const Step3_WarehouseRegistration = () => {
    const router = useRouter();
    const dispatch = useDispatch();

    const currentStep = useAppSelector((state) => state.registration.currentStep);
    const step3Data = useAppSelector((state) => state.registration.formData.warehouse.step3);

    const [form, setForm] = useState<FormState>(INITIAL_FORM);
    const [errors, setErrors] = useState(INITIAL_ERRORS);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (step3Data) {
            setForm(step3Data);
        }
    }, [step3Data]);

    const handleChange = (field: keyof FormState, value: string) => {
        if (currentStep > 3) {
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
        if (currentStep > 3) {
            router.push("/register/warehouse/4")
            return;
        };

        const newErrors = validateAll(form);
        setErrors(newErrors);
        const hasErrors = Object.values(newErrors).some((e) => e !== "");
        if (hasErrors) return;

        const payload = {
            operatorType: form.operatorType,
            numberOfYearsInOperation: Number(form.yearsInOperation),
            numberOfFacilities: Number(form.numberOfFacilities),
        };

        try {
            setIsLoading(true);
            await updateWarehouseOperationsApi(payload);

            dispatch(updateStepData({
                type: "warehouse",
                step: "step3",
                data: {
                    operatorType: form.operatorType,
                    numberOfYearsInOperation: Number(form.yearsInOperation),
                    numberOfFacilities: Number(form.numberOfFacilities),
                },
            }));
            dispatch(completeStep(3));
            dispatch(setStep(4));

            toast.success("Operations info updated successfully");
            router.push("/register/warehouse/4");
        } catch (error: any) {
            console.error("Error updating operations info:", error);
            toast.error("Error updating operations info");
        } finally {
            setIsLoading(false);
        }
    };

    const handleBack = () => {
        router.push("/register/warehouse/2");
    };

    return (
        <div className="flex flex-col border border-slate-100 w-full p-6 gap-6 bg-white shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] rounded-[24px]">
            {/* Header */}
            <div className="flex items-center justify-between">
                <BackArrow onClick={handleBack} className="cursor-pointer p-2 hover:bg-primary/5 rounded-sm" />
                <TypographyComponent className="font-bold text-center text-[24px] leading-8 text-[#006747]">
                    Warehouse Operator Profile
                </TypographyComponent>
                <div className="w-6" />
            </div>

            {/* Content */}
            <div className="flex flex-col gap-6">

                {/* Operator Type */}
                <SelectInput
                    label="Operator Type"
                    placeholder="Select"
                    value={form.operatorType}
                    onValueChange={(value) => handleChange("operatorType", value)}
                    options={operatorOptions}
                    error={errors.operatorType}
                />

                <div className="flex flex-col md:flex-row gap-6">
                    {/* Years in Operation */}
                    <TextInput
                        className="flex-1"
                        label="Years in Operation"
                        type="number"
                        placeholder="Enter a number"
                        value={form.yearsInOperation}
                        onChange={(e) => handleChange("yearsInOperation", e.target.value)}
                        error={errors.yearsInOperation}
                    />

                    {/* Number of Facilities */}
                    <TextInput
                        className="flex-1"
                        label="Number of Facilities"
                        type="number"
                        placeholder="Enter a number"
                        value={form.numberOfFacilities}
                        onChange={(e) => handleChange("numberOfFacilities", e.target.value)}
                        error={errors.numberOfFacilities}
                    />
                </div>

                {/* Submit Button */}
                <div className="flex justify-center mt-2">
                    <Button
                        onClick={handleNext}
                        disabled={isLoading}
                        className="w-full max-w-[240px] h-10 bg-[#006747] hover:bg-[#00553A] text-white font-medium text-[14px] rounded-md"
                    >
                        {isLoading ? <DotLoader size="sm" color="white" /> : currentStep > 3 ? "Next" : "Continue"}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Step3_WarehouseRegistration;