"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import BackArrow from "@/components/common/icons/backArrow";
import TypographyComponent from "@/components/common/TypographyComponent";
import { Button } from "@/components/ui/button";
import { SelectInput } from "@/lib/imports/components"
import { setBuyerPreferences } from "@/api/auth/individual";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { completeStep, setStep, updateStepData } from "@/redux/features/auth/registrationSlice";
import { useAppSelector } from "@/redux/hooks";
// CONSTANTS
import { STORAGE_TYPE_OPTIONS, CITY_OPTIONS, STORAGE_VOLUME_OPTIONS } from "@/lib/constants/auth.constants";

// ─── Options ──────────────────────────────────────────────────────────────────



type StorageRange = "1-10" | "11-50" | "51-100" | "101-500" | "500+";

const mapRangeToNumber: Record<StorageRange, number> = {
    "1-10": 10,
    "11-50": 50,
    "51-100": 100,
    "101-500": 500,
    "500+": 501,
};

// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
    storageType: string;
    storageVolume: string;
    preferredCity: string;
}

const INITIAL_FORM: FormState = {
    storageType: "",
    storageVolume: "",
    preferredCity: "",
};

// ─── Validation Rules ─────────────────────────────────────────────────────────

type Rule = { test: (value: string) => boolean; message: string };

const VALIDATION_RULES: Record<keyof FormState, Rule[]> = {
    storageType: [
        { test: (v) => v.length > 0, message: "Please select a storage type." },
    ],
    storageVolume: [
        { test: (v) => v.length > 0, message: "Please select storage volume." },
    ],
    preferredCity: [
        { test: (v) => v.length > 0, message: "Please select a city." },
    ],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function validateField(field: keyof FormState, value: string): string {
    const rules = VALIDATION_RULES[field];
    if (!rules) return "";
    for (const rule of rules) {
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

// ─── Component ────────────────────────────────────────────────────────────────

const INITIAL_ERRORS = {
    storageType: "", storageVolume: "", preferredCity: "",
};

const Step3_BusinessRegistration = () => {
    const router = useRouter();
    const dispatch = useDispatch();

    const [form, setForm] = useState<FormState>(INITIAL_FORM);
    const [errors, setErrors] = useState(INITIAL_ERRORS);
    const [isLoading, setIsLoading] = useState(false);

    const step3Data = useAppSelector((state) => state.registration.formData.business.step3);
    const currentStep = useAppSelector((state) => state.registration.currentStep);

    useEffect(() => {
        if (step3Data) {
            setForm(step3Data);
        }
    }, [step3Data]);

    const handleChange = (field: keyof FormState, value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    };

    const handleBack = () => {
        router.push("/register/business/2");
    };

    const handleNext = async () => {
        if (isLoading) return;
        if (currentStep > 3) {
            router.push("/register/business/4");
            return;
        }
        const newErrors = validateAll(form);
        setErrors(newErrors);
        const hasErrors = Object.values(newErrors).some((e) => e !== "");
        if (hasErrors) return;

        try {
            setIsLoading(true);
            const payload = {
                preferredStorageType: form.storageType.toUpperCase(),
                preferredSearchRange: mapRangeToNumber[form.storageVolume as keyof typeof mapRangeToNumber],
                preferredCity: form.preferredCity,
            };

            await setBuyerPreferences(payload);

            dispatch(updateStepData({
                type: "business",
                step: "step3",
                data: {
                    storageType: form.storageType,
                    storageVolume: form.storageVolume,
                    preferredCity: form.preferredCity,
                },
            }));
            dispatch(completeStep(3));
            dispatch(setStep(4));

            toast.success("Buyer preferences set successfully");

            router.push("/register/business/4");

        } catch (error: any) {
            console.error("Error: ", error);
            console.error("❌ Error Messages: ", error.response.data.message);

            toast.error("Buyer preferences update failed", {
                description: error.response.data.message,
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col border border-slate-100 w-full p-6 gap-6 bg-white shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] rounded-[24px]">
            {/* Header */}
            <div className="flex items-center justify-between">
                <BackArrow onClick={handleBack} className="cursor-pointer p-2 hover:bg-primary/5 rounded-sm" />
                <TypographyComponent className="font-bold text-center text-[24px] leading-8 text-[#006747]">
                    Storage Preferences
                </TypographyComponent>
                <div className="w-6" />
            </div>

            {/* Content */}
            <div className="flex flex-col gap-6">

                {/* Preferred Storage Type */}
                <SelectInput
                    label="Preferred storage type"
                    placeholder="Select"
                    value={form.storageType}
                    onValueChange={(value) => handleChange("storageType", value)}
                    options={STORAGE_TYPE_OPTIONS}
                    error={errors.storageType}
                />

                {/* Estimated Storage Volume */}
                <SelectInput
                    label="Estimated storage volume"
                    placeholder="Select range in pallets"
                    value={form.storageVolume}
                    onValueChange={(value) => handleChange("storageVolume", value)}
                    options={STORAGE_VOLUME_OPTIONS}
                    error={errors.storageVolume}
                />

                {/* Preferred City */}
                <SelectInput
                    label="Preferred city"
                    placeholder="Select"
                    value={form.preferredCity}
                    onValueChange={(value) => handleChange("preferredCity", value)}
                    options={CITY_OPTIONS}
                    error={errors.preferredCity}
                />
            </div>

            {/* Actions */}
            <div className="flex items-center justify-center mt-2">
                {/* <Button
                    variant="outline"
                    onClick={handleSkip}
                    className="h-10 px-6 border-[#006747] text-[#006747] hover:bg-[#006747]/5 font-medium text-[14px] rounded-md"
                >
                    Skip for now
                </Button> */}
                <Button
                    onClick={handleNext}
                    disabled={isLoading}
                    className="h-10 px-8 bg-[#006747] hover:bg-[#00553A] text-white font-medium text-[14px] rounded-md"
                >
                    {isLoading ? <DotLoader size="sm" color="white" /> : currentStep > 3 ? "Next" : "Continue"}
                </Button>
            </div>
        </div>
    );
};

export default Step3_BusinessRegistration;
