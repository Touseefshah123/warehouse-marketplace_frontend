"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import TypographyComponent from "@/components/common/TypographyComponent";
import { Button } from "@/components/ui/button";
import BackArrow from "@/components/common/icons/backArrow";
import { TextInput, SelectInput } from "@/lib/imports/components";
import { updateWarehouseBusinessInfoApi } from "@/api/auth/warehouse.apis";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { completeStep, setStep, updateStepData } from "@/redux/features/auth/registrationSlice";
import { useAppSelector } from "@/redux/hooks";

// ─── Options ──────────────────────────────────────────────────────────────────

const countryOptions = [
    { value: "saudi_arabia", label: "Saudi Arabia" },
    { value: "uae", label: "United Arab Emirates" },
    { value: "bahrain", label: "Bahrain" },
    { value: "kuwait", label: "Kuwait" },
    { value: "oman", label: "Oman" },
    { value: "qatar", label: "Qatar" },
];

const companyTypeOptions = [
    { value: "retailer", label: "Retailer" },
    { value: "wholesaler", label: "Wholesaler" },
    { value: "distributor", label: "Distributor" },
    { value: "manufacturer", label: "Manufacturer" },
    { value: "ecommerce", label: "E-Commerce" },
    { value: "logistics", label: "Logistics" },
    { value: "other", label: "Other" },
];

// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
    legalCompanyName: string;
    companyType: string;
    commercialRegistrationNumber: string;
    vatNumber: string;
    countryOfOperation: string;
    registeredAddress: string;
}

const INITIAL_FORM: FormState = {
    legalCompanyName: "",
    companyType: "",
    commercialRegistrationNumber: "",
    vatNumber: "",
    countryOfOperation: "",
    registeredAddress: "",
};

// ─── Validation Rules ─────────────────────────────────────────────────────────
// Each field has an ordered array of { test, message } rules.
// Add, remove, or reorder rules here without touching the rest of the component.

type Rule = { test: (value: string) => boolean; message: string };

const VALIDATION_RULES: Record<keyof FormState, Rule[]> = {
    legalCompanyName: [
        { test: (v) => v.trim().length > 0, message: "Legal company name is required." },
    ],
    companyType: [
        { test: (v) => v.length > 0, message: "Please select a company type." },
    ],
    commercialRegistrationNumber: [
        { test: (v) => v.trim().length > 0, message: "Commercial registration number is required." },
        {
            test: (v) => /^\d{10}$/.test(v),
            message: "CR number must be exactly 10 digits."
        },
    ],
    vatNumber: [
        // VAT is optional — no required rule. Add rules here if needed.
        {
            // Starts with 3 (KSA code), ends with 03 (VAT type), 15 digits total
            test: (v) => v.trim().length === 0 ? true : /^3\d{12}03$/.test(v),
            message: "Enter a valid 15-digit KSA VAT number starting with 3."
        },
    ],
    countryOfOperation: [
        { test: (v) => v.length > 0, message: "Please select a country of operation." },
    ],
    registeredAddress: [
        { test: (v) => v.trim().length > 0, message: "Registered address is required." },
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
    legalCompanyName: "",
    companyType: "",
    commercialRegistrationNumber: "",
    vatNumber: "",
    countryOfOperation: "",
    registeredAddress: "",
};

// ─── Component ────────────────────────────────────────────────────────────────

const Step2_WarehouseRegistration = () => {
    const router = useRouter();
    const dispatch = useDispatch();

    const [form, setForm] = useState<FormState>(INITIAL_FORM);
    const [errors, setErrors] = useState(INITIAL_ERRORS);
    const [isLoading, setIsLoading] = useState(false);

    const currentStep = useAppSelector((state) => state.registration.currentStep);
    const step2Data = useAppSelector((state) => state.registration.formData.warehouse.step2);

    useEffect(() => {
        if (step2Data) {
            setForm(step2Data);
        }
    }, [step2Data]);

    const handleChange = (field: keyof FormState, value: string) => {
        if (currentStep > 2) {
            toast.warning("You cannot edit this field", {
                description: "You can only edit this field in the first attempt",
            })
            return;
        }

        setForm((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    };

    const handleNext = async () => {
        if (isLoading) return;
        if (currentStep > 2) {
            router.push("/register/warehouse/3");
            return;
        }

        const newErrors = validateAll(form);
        setErrors(newErrors);
        const hasErrors = Object.values(newErrors).some((e) => e !== "");
        if (hasErrors) return;

        const payload = {
            legalName: form.legalCompanyName,
            type: form.companyType,
            country: form.countryOfOperation,
            registrationNumber: form.commercialRegistrationNumber,
            vatNumber: form.vatNumber,
            registeredAddress: form.registeredAddress,
        };

        try {
            setIsLoading(true);
            await updateWarehouseBusinessInfoApi(payload);

            dispatch(updateStepData({
                type: "warehouse",
                step: "step2",
                data: {
                    legalCompanyName: form.legalCompanyName,
                    companyType: form.companyType,
                    commercialRegistrationNumber: form.commercialRegistrationNumber,
                    vatNumber: form.vatNumber,
                    countryOfOperation: form.countryOfOperation,
                    registeredAddress: form.registeredAddress,
                },
            }));
            dispatch(completeStep(2));
            dispatch(setStep(3));

            toast.success("Business info updated successfully");

            router.push("/register/warehouse/3");
        } catch (error: any) {
            console.error("Error updating business info:", error);

            toast.error("Error updating business info", {
                description: error.response.data.message,
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleBack = () => {
        router.push("/register/warehouse/1");
    };

    return (
        <div className="flex flex-col border border-slate-100 w-full p-6 gap-6 bg-white shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] rounded-[24px]">
            {/* Header */}
            <div className="flex items-center justify-between">
                <BackArrow onClick={handleBack} className="cursor-pointer p-2 hover:bg-primary/5 rounded-sm" />
                <TypographyComponent className="font-bold text-center text-[24px] leading-8 text-[#006747]">
                    Company Information
                </TypographyComponent>
                <div className="w-6" />
            </div>

            {/* Content */}
            <div className="flex flex-col gap-6">

                {/* Legal Company Name */}
                <TextInput
                    label="Legal Company Name"
                    placeholder="Enter your legal company name"
                    value={form.legalCompanyName}
                    onChange={(e) => handleChange("legalCompanyName", e.target.value)}
                    error={errors.legalCompanyName}
                />

                {/* Company Type */}
                <SelectInput
                    label="Company Type"
                    placeholder="Select Company Type"
                    value={form.companyType}
                    onValueChange={(value) => handleChange("companyType", value)}
                    options={companyTypeOptions}
                    error={errors.companyType}
                />

                {/* Commercial Registration Number */}
                <TextInput
                    label="Commercial Registration Number"
                    placeholder="Enter your commercial registration number"
                    value={form.commercialRegistrationNumber}
                    onChange={(e) => handleChange("commercialRegistrationNumber", e.target.value)}
                    error={errors.commercialRegistrationNumber}
                />

                {/* VAT Number */}
                <TextInput
                    label="VAT Number (if applicable)"
                    placeholder="Enter your VAT number"
                    value={form.vatNumber}
                    onChange={(e) => handleChange("vatNumber", e.target.value)}
                    error={errors.vatNumber}
                />

                {/* Country of Operation */}
                <SelectInput
                    label="Country of Operation"
                    placeholder="Select Country of Operation"
                    value={form.countryOfOperation}
                    onValueChange={(value) => handleChange("countryOfOperation", value)}
                    options={countryOptions}
                    error={errors.countryOfOperation}
                />

                {/* Registered Address */}
                <TextInput
                    label="Registered Address"
                    placeholder="Enter your registered address"
                    value={form.registeredAddress}
                    onChange={(e) => handleChange("registeredAddress", e.target.value)}
                    error={errors.registeredAddress}
                />

                {/* Submit Button */}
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

export default Step2_WarehouseRegistration;
