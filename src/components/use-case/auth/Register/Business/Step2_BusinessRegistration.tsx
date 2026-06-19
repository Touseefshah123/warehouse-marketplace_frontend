"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import BackArrow from "@/components/common/icons/backArrow";
import TypographyComponent from "@/components/common/TypographyComponent";
import { Button } from "@/components/ui/button";
import { TextInput, SelectInput } from "@/lib/imports/components"
import { updateBusinessInfoApi } from "@/api/auth/business.apis";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { completeStep, setStep, updateStepData } from "@/redux/features/auth/registrationSlice";
import { useAppSelector } from "@/redux/hooks";
// CONSTANTS
import { BUSINESS_TYPE_OPTIONS, COUNTRY_OPTIONS } from "@/lib/constants/auth.constants";

// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
    businessName: string;
    registrationNumber: string;
    vatNumber: string;
    businessType: string;
    country: string;
    website: string;
}

const INITIAL_FORM: FormState = {
    businessName: "",
    registrationNumber: "",
    vatNumber: "",
    businessType: "",
    country: "",
    website: "",
};

// ─── Validation Rules ─────────────────────────────────────────────────────────

type Rule = { test: (value: string) => boolean; message: string };

const VALIDATION_RULES: Record<keyof FormState, Rule[]> = {
    businessName: [
        { test: (v) => v.trim().length > 0, message: "Business name is required." },
    ],
    // Commercial Registration Number (CR Number)
    registrationNumber: [
        { test: (v) => v.trim().length > 0, message: "CR number is required." },
        {
            test: (v) => /^\d{10}$/.test(v),
            message: "CR number must be exactly 10 digits."
        },
    ],
    // VAT Number (issued by ZATCA)
    vatNumber: [
        { test: (v) => v.trim().length > 0, message: "VAT number is required." },
        {
            // Starts with 3 (KSA code), ends with 03 (VAT type), 15 digits total
            test: (v) => /^3\d{12}03$/.test(v),
            message: "Enter a valid 15-digit KSA VAT number starting with 3."
        },
    ],
    businessType: [
        { test: (v) => v.length > 0, message: "Please select a business type." },
    ],
    country: [
        { test: (v) => v.length > 0, message: "Please select a country." },
    ],
    website: [
        // Optional field, so we don't necessarily need a rule unless it's malformed
        { test: (v) => v.length === 0 || /^https?:\/\/.*/.test(v), message: "Enter a valid URL (e.g., https://example.com)." },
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
    businessName: "", registrationNumber: "", vatNumber: "", businessType: "", country: "", website: "",
};

const Step2_BusinessRegistration = () => {
    const router = useRouter();
    const dispatch = useDispatch();

    const [form, setForm] = useState<FormState>(INITIAL_FORM);
    const [errors, setErrors] = useState(INITIAL_ERRORS);
    const [isLoading, setIsLoading] = useState(false);

    const step2Data = useAppSelector((state) => state.registration.formData.business.step2);
    const currentStep = useAppSelector((state) => state.registration.currentStep);

    const disabledInputs = currentStep > 2;

    useEffect(() => {
        if (step2Data) {
            setForm(step2Data);
        }
    }, [step2Data]);

    const handleChange = (field: keyof FormState, value: string) => {
        if (disabledInputs) {
            toast.error("You cannot edit this field", {
                description: "You can only edit this field in the current step",
            });
            return;
        }

        setForm((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    };

    const handleNext = async () => {
        if (isLoading) return;
        if (currentStep > 2) {
            router.push("/register/business/3");
            return;
        }

        const newErrors = validateAll(form);
        setErrors(newErrors);
        const hasErrors = Object.values(newErrors).some((e) => e !== "");
        if (hasErrors) return;

        const payload = {
            legalName: form.businessName,
            registrationNumber: form.registrationNumber,
            vatNumber: form.vatNumber,
            type: form.businessType,
            country: form.country,
            websiteUrl: form.website,
        }

        try {
            setIsLoading(true);
            const response = await updateBusinessInfoApi(payload);

            dispatch(updateStepData({
                type: "business",
                step: "step2",
                data: {
                    businessName: form.businessName,
                    registrationNumber: form.registrationNumber,
                    vatNumber: form.vatNumber,
                    businessType: form.businessType,
                    country: form.country,
                    website: form.website,
                },
            }));
            dispatch(completeStep(2));
            dispatch(setStep(3));

            toast.success("Business information updated successfully");

            router.push("/register/business/3");

        } catch (error: any) {
            console.error("Error: ", error);
            console.error("❌ Error: ", error.response.data);

            toast.error("Business information update failed", {
                description: error.response.data.message,
            });

        } finally {
            setIsLoading(false);
        }
    };

    const handleBack = () => {
        router.push("/register/business/1");
    };

    return (
        <div className="flex flex-col border border-slate-100 w-full p-6 gap-6 bg-white shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] rounded-[24px]">
            {/* Header */}
            <div className="flex items-center justify-between">
                <BackArrow onClick={handleBack} className="cursor-pointer p-2 hover:bg-primary/5 rounded-sm" />
                <TypographyComponent className="font-bold text-center text-[24px] leading-8 text-[#006747]">
                    Business Information
                </TypographyComponent>
                <div className="w-6" />
            </div>

            {/* Content */}
            <div className="flex flex-col gap-6">

                {/* Legal Business Name */}
                <TextInput
                    label="Legal Business Name"
                    placeholder="Enter your legal business name"
                    value={form.businessName}
                    onChange={(e) => handleChange("businessName", e.target.value)}
                    error={errors.businessName}
                />
                <TextInput
                    label="Commercial Registration Number (CR Number)"
                    placeholder="Enter your CR number"
                    value={form.registrationNumber}
                    onChange={(e) => handleChange("registrationNumber", e.target.value)}
                    error={errors.registrationNumber}
                />
                <TextInput
                    label="VAT Number (issued by ZATCA)"
                    placeholder="Enter your VAT number"
                    value={form.vatNumber}
                    onChange={(e) => handleChange("vatNumber", e.target.value)}
                    error={errors.vatNumber}
                />

                {/* Business Type */}
                <SelectInput
                    label="Business Type"
                    placeholder="Select"
                    value={form.businessType}
                    onValueChange={(value) => handleChange("businessType", value)}
                    options={BUSINESS_TYPE_OPTIONS}
                    error={errors.businessType}
                />

                {/* Country of Registration */}
                <SelectInput
                    label="Country of Registration"
                    placeholder="Select"
                    value={form.country}
                    onValueChange={(value) => handleChange("country", value)}
                    options={COUNTRY_OPTIONS}
                    error={errors.country}
                />

                {/* Website */}
                <TextInput
                    label="Website"
                    type="url"
                    placeholder="Enter your website"
                    value={form.website}
                    onChange={(e) => handleChange("website", e.target.value)}
                    error={errors.website}
                />

                {/* Continue Button */}
                <div className="flex justify-center mt-2">
                    <Button
                        onClick={handleNext}
                        disabled={isLoading}
                        className="w-full max-w-[240px] h-10 bg-[#006747] hover:bg-[#00553A] text-white font-medium text-[14px] rounded-md"
                    >
                        {isLoading ? <DotLoader size="sm" color="white" /> : currentStep > 2 ? "Next" : "Continue"}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Step2_BusinessRegistration;
