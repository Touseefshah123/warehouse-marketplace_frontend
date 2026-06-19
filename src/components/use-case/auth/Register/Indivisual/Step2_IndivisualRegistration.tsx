"use client";

import { useEffect, useState } from "react";
import BackArrow from "@/components/common/icons/backArrow";
import TypographyComponent from "@/components/common/TypographyComponent";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { SelectInput } from "@/lib/imports/components";
import { setBuyerPreferences } from "@/api/auth/individual";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { useDispatch } from "react-redux";
import { completeStep, setStep, updateStepData } from "@/redux/features/auth/registrationSlice";
import { toast } from "sonner";
import { useAppSelector } from "@/redux/hooks";
// CONSTANTS
import { STORAGE_TYPE_OPTIONS, STORAGE_VOLUME_OPTIONS, CITY_OPTIONS } from "@/lib/constants/auth.constants";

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
};

const INITIAL_FORM: FormState = {
    storageType: "",
    storageVolume: "",
    preferredCity: "",
};

// ─── Validation Rules ─────────────────────────────────────────────────────────
// Each field has an ordered array of { test, message } rules.
// Add, remove, or reorder rules here without touching the rest of the component.

type Rule = { test: (value: string) => boolean; message: string };

const VALIDATION_RULES: Record<keyof FormState, Rule[]> = {
    storageType: [
        { test: (v) => v.length > 0, message: "Please select a storage type." },
    ],
    storageVolume: [
        { test: (v) => v.length > 0, message: "Please select an estimated storage volume." },
    ],
    preferredCity: [
        { test: (v) => v.length > 0, message: "Please select a preferred city." },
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
    return {
        storageType: validateField("storageType", form.storageType),
        storageVolume: validateField("storageVolume", form.storageVolume),
        preferredCity: validateField("preferredCity", form.preferredCity),
    };
}

const INITIAL_ERRORS: Record<keyof FormState, string> = {
    storageType: "", storageVolume: "", preferredCity: "",
};

// ─── Component ────────────────────────────────────────────────────────────────

const Step2_IndividualRegistration = () => {
    const router = useRouter();
    const dispatch = useDispatch();

    const [form, setForm] = useState<FormState>(INITIAL_FORM);
    const [errors, setErrors] = useState(INITIAL_ERRORS);
    const [isLoading, setIsLoading] = useState(false);

    const currentStep = useAppSelector((state) => state.registration.currentStep);
    const step2Data = useAppSelector((state) => state.registration.formData.individual.step2);

    const formDataNotChanged = step2Data === form;
    // const disableInputs = currentStep > 2;

    useEffect(() => {
        // populate data if already exists
        if (step2Data) {
            setForm(step2Data);
        }
    }, [step2Data])

    const handleChange = (field: keyof FormState, value: string) => {
        // if (disableInputs) {
        //     toast.warning("You cannot edit this field", {
        //         description: "You can only edit this field in the first attempt",
        //     })
        //     return;
        // };
        setForm((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    };

    const handleNext = async () => {
        if (isLoading) return;
        if (currentStep > 2 && formDataNotChanged) {
            router.push("/register/indivisual/3")
            return;
        };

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
            const response = await setBuyerPreferences(payload);

            dispatch(updateStepData({
                type: "individual",
                step: "step2",
                data: {
                    storageType: form.storageType,
                    storageVolume: form.storageVolume,
                    preferredCity: form.preferredCity,
                },
            }));
            dispatch(completeStep(2)); // marks step 2 as done
            dispatch(setStep(3));

            toast.success("Preferences set successfully", {
                // description: "You can now continue to the next step",
            })
            router.push("/register/indivisual/3");

        } catch (error: any) {
            console.error("Error: ", error);
            console.error("❌ Error Messages: ", error.response.data.message);
            toast.error(error.response.data.message, {
                description: "Please try again or login if you have an account"
            })
        } finally {
            setIsLoading(false);
        }
    };

    const handleBack = () => {
        router.push("/register/indivisual/1");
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
                    label="Preferred Storage Type"
                    placeholder="Select Storage Type"
                    value={form.storageType}
                    onValueChange={(value) => handleChange("storageType", value)}
                    options={STORAGE_TYPE_OPTIONS}
                    error={errors.storageType}
                />

                {/* Estimated Storage Volume */}
                <SelectInput
                    label="Estimated Storage Volume"
                    placeholder="Select range in pallets"
                    value={form.storageVolume}
                    onValueChange={(value) => handleChange("storageVolume", value)}
                    options={STORAGE_VOLUME_OPTIONS}
                    error={errors.storageVolume}
                />

                {/* Preferred City */}
                <SelectInput
                    label="Preferred City"
                    placeholder="Select preferred city"
                    value={form.preferredCity}
                    onValueChange={(value) => handleChange("preferredCity", value)}
                    options={CITY_OPTIONS}
                    error={errors.preferredCity}
                />

                {/* Submit Button */}
                <div className="flex justify-center mt-2">
                    <Button
                        onClick={handleNext}
                        disabled={isLoading}
                        className="w-full max-w-[240px] h-10 bg-[#006747] hover:bg-[#00553A] text-white font-medium text-[14px] rounded-md"
                    >
                        {isLoading ? <DotLoader size="sm" color="white" /> : (currentStep > 2 && formDataNotChanged) ? "Next" : "Save & Continue"}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Step2_IndividualRegistration;