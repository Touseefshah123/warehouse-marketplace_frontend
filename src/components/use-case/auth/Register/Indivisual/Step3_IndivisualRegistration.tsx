"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BackArrow from "@/components/common/icons/backArrow";
import TypographyComponent from "@/components/common/TypographyComponent";
import { Button } from "@/components/ui/button";
import FileUploadInput from "@/components/common/FileUploadInput";
import { SelectInput, TextInput } from "@/lib/imports/components";
import { verifyIndividual } from "@/api/auth/individual";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { useDispatch } from "react-redux";

import { completeStep, setStep } from "@/redux/features/auth/registrationSlice";
import { toast } from "sonner";
import { LEGAL_STATUS_OPTIONS } from "@/lib/constants/auth.constants";

// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
    legalStatus: "IQAMA_HOLDER" | "SAUDI_CITIZEN" | "BUSINESS_VISA" | "";
    citizenId: string;
    iqamaId: string;
    passportNumber: string;
    visaNumber: string;
    document: File | null;
    tradeLicense: File | null;
}

const INITIAL_FORM: FormState = {
    legalStatus: "",
    citizenId: "",
    iqamaId: "",
    passportNumber: "",
    visaNumber: "",
    document: null,
    tradeLicense: null,
};

// ─── Validation Rules ─────────────────────────────────────────────────────────

type Rule<T> = { test: (value: T) => boolean; message: string };

const VALIDATION_RULES: {
    legalStatus: Rule<string>[];
    citizenId: Rule<string>[];
    iqamaId: Rule<string>[];
    passportNumber: Rule<string>[];
    visaNumber: Rule<string>[];
    document: Rule<File | null>[];
    tradeLicense: Rule<File | null>[];
} = {
    legalStatus: [
        { test: (v: string) => v.trim().length > 0, message: "Legal status is required." },
    ],
    citizenId: [
        {
            test: (v: string) => v.trim().length > 0,
            message: "Citizen ID is required."
        },
        {
            test: (v: string) => /^1\d{9}$/.test(v),
            message: "ID must be 10 digits and start with 1 (Saudi Citizens only)."
        },
        {
            test: (v: string) => {
                if (!/^1\d{9}$/.test(v)) return true; // Skip checksum if basic format is wrong

                const digits = v.split('').map(Number);
                let sum = 0;
                for (let i = 0; i < 9; i++) {
                    if (i % 2 === 0) {
                        let d = digits[i] * 2;
                        sum += (d > 9) ? Math.floor(d / 10) + (d % 10) : d;
                    } else {
                        sum += digits[i];
                    }
                }
                const checkDigit = (10 - (sum % 10)) % 10;
                return digits[9] === checkDigit;
            },
            message: "The Citizen ID entered is not valid."
        }
    ],
    iqamaId: [
        { test: (v: string) => v.trim().length > 0, message: "Iqama ID is required." },
        { test: (v: string) => /^2\d{9}$/.test(v), message: "Iqama ID must be 10 digits and start with 2." },
        {
            test: (v: string) => {
                if (!/^2\d{9}$/.test(v)) return true;
                const digits = v.split('').map(Number);
                let sum = 0;
                for (let i = 0; i < 9; i++) {
                    if (i % 2 === 0) {
                        let d = digits[i] * 2;
                        sum += (d > 9) ? Math.floor(d / 10) + (d % 10) : d;
                    } else {
                        sum += digits[i];
                    }
                }
                return digits[9] === (10 - (sum % 10)) % 10;
            },
            message: "Invalid Iqama ID format."
        }
    ],
    passportNumber: [
        { test: (v: string) => v.trim().length > 0, message: "Passport Number is required." },
        { test: (v: string) => /^[A-Z0-9]{6,15}$/i.test(v), message: "Enter a valid passport number (6-15 chars)." }
    ],
    visaNumber: [
        { test: (v: string) => v.trim().length > 0, message: "Visa Number is required." },
        { test: (v: string) => /^\d{10}$/.test(v), message: "Visa Number must be 10 digits." }
    ],
    document: [
        { test: (f: File | null) => f !== null, message: "Please upload the required document." },
    ],
    tradeLicense: [
        // Optional field
    ],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function validateField<K extends keyof FormState>(field: K, value: FormState[K]): string {
    const rules = VALIDATION_RULES[field] as Rule<any>[];
    if (!rules || rules.length === 0) return "";
    for (const rule of rules) {
        if (!rule.test(value)) return rule.message;
    }
    return "";
}

function validateAll(form: FormState): Record<keyof FormState, string> {
    const errors: Record<keyof FormState, string> = {
        legalStatus: "",
        citizenId: "",
        iqamaId: "",
        passportNumber: "",
        visaNumber: "",
        document: "",
        tradeLicense: "",
    };

    if (form.legalStatus === "SAUDI_CITIZEN") {
        errors.citizenId = validateField("citizenId", form.citizenId);
        errors.document = validateField("document", form.document);
    } else if (form.legalStatus === "IQAMA_HOLDER") {
        errors.iqamaId = validateField("iqamaId", form.iqamaId);
        errors.document = validateField("document", form.document);
    } else if (form.legalStatus === "BUSINESS_VISA") {
        errors.passportNumber = validateField("passportNumber", form.passportNumber);
        errors.visaNumber = validateField("visaNumber", form.visaNumber);
        errors.document = validateField("document", form.document);
        errors.tradeLicense = validateField("tradeLicense", form.tradeLicense);
    }

    return errors;
}

const INITIAL_ERRORS: Record<keyof FormState, string> = {
    legalStatus: "",
    citizenId: "",
    iqamaId: "",
    passportNumber: "",
    visaNumber: "",
    document: "",
    tradeLicense: "",
};


// ─── Component ────────────────────────────────────────────────────────────────

const Step3_IndivisualRegistration = () => {
    const router = useRouter();
    const dispatch = useDispatch();

    const [form, setForm] = useState<FormState>(INITIAL_FORM);
    const [errors, setErrors] = useState(INITIAL_ERRORS);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (field: keyof FormState, value: any) => {
        if (field === "legalStatus") {
            setForm(INITIAL_FORM);
        }
        setForm((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    };

    const handleBack = () => {
        router.push("/register/indivisual/2");
    };

    const handleNext = async () => {
        const newErrors = validateAll(form);
        setErrors(newErrors);
        const hasErrors = Object.values(newErrors).some((e) => e !== "");
        if (hasErrors) return;

        try {
            setIsLoading(true);
            const payload = new FormData();
            payload.append("legalStatus", form.legalStatus);

            if (form.legalStatus === "SAUDI_CITIZEN") {
                payload.append("citizenId", form.citizenId);
                if (form.document) payload.append("document", form.document);
            } else if (form.legalStatus === "IQAMA_HOLDER") {
                payload.append("iqamaId", form.iqamaId);
                if (form.document) payload.append("document", form.document);
            } else if (form.legalStatus === "BUSINESS_VISA") {
                payload.append("passportNumber", form.passportNumber);
                payload.append("visaNumber", form.visaNumber);
                if (form.document) payload.append("document", form.document);
                if (form.tradeLicense) payload.append("tradeLicense", form.tradeLicense);
            }

            await verifyIndividual(payload);

            toast.success("Verification successful");

            dispatch(completeStep(3));
            dispatch(setStep(4));

            router.push("/register/indivisual/success");

        } catch (error: any) {
            console.error("Verification failed:", error);
            toast.error(error.response.data.message, {
                description: "Please try again",
            });
            // Optionally, we could set an error state here based on error.response.data.message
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
                    Verification
                </TypographyComponent>
                <div className="w-6" />
            </div>

            {/* Content */}
            <div className="flex flex-col gap-6">

                {/* Legal Status */}
                <SelectInput
                    label="Legal Status"
                    placeholder="Select your legal status"
                    value={form.legalStatus}
                    onValueChange={(value) => handleChange("legalStatus", value)}
                    options={LEGAL_STATUS_OPTIONS}
                    error={errors.legalStatus}
                />

                {/* -------------------- SAUDI_CITIZEN -------------------- */}
                {/* Required only when user type is SAUDI_CITIZEN. */}
                {form.legalStatus === "SAUDI_CITIZEN" && (
                    <TextInput
                        label="Citizen ID"
                        placeholder="Enter your Citizen ID"
                        value={form.citizenId}
                        onChange={(e) => handleChange("citizenId", e.target.value)}
                        error={errors.citizenId}
                    />
                )}

                {/* -------------------- IQAMA_HOLDER -------------------- */}
                {/* Required only when user type is IQAMA_HOLDER. */}
                {form.legalStatus === "IQAMA_HOLDER" && (
                    <TextInput
                        label="Iqama ID"
                        placeholder="Enter your Iqama ID"
                        value={form.iqamaId}
                        onChange={(e) => handleChange("iqamaId", e.target.value)}
                        error={errors.iqamaId}
                    />
                )}

                {/* -------------------- BUSINESS_VISA -------------------- */}
                {/* Required only when user type is BUSINESS_VISA. */}
                {form.legalStatus === "BUSINESS_VISA" && (
                    <TextInput
                        label="Passport Number"
                        placeholder="Enter your Passport Number"
                        value={form.passportNumber}
                        onChange={(e) => handleChange("passportNumber", e.target.value)}
                        error={errors.passportNumber}
                    />
                )}

                {/* Required only when user type is BUSINESS_VISA. */}
                {form.legalStatus === "BUSINESS_VISA" && (
                    <TextInput
                        label="Visa Number"
                        placeholder="Enter your Visa Number"
                        value={form.visaNumber}
                        onChange={(e) => handleChange("visaNumber", e.target.value)}
                        error={errors.visaNumber}
                    />
                )}

                {/* File Upload Field */}
                {form.legalStatus && (
                    <FileUploadInput
                        label={`${form.legalStatus === "SAUDI_CITIZEN" ? "Citizen ID" : form.legalStatus === "IQAMA_HOLDER" ? "Iqama ID" : "Business Visa"} Image`}
                        file={form.document}
                        onFileChange={(file) => handleChange("document", file)}
                        onRemove={() => handleChange("document", null)}
                        error={errors.document}
                    />
                )}

                {/* optional File Upload Field for business */}
                {/* {form.legalStatus === "BUSINESS_VISA" && (
                    <FileUploadInput
                        label="Trade License (optional)"
                        file={form.tradeLicense}
                        onFileChange={(file) => handleChange("tradeLicense", file)}
                        onRemove={() => handleChange("tradeLicense", null)}
                        error={errors.tradeLicense}
                    />
                )} */}

                {/* Continue Button */}
                <div className="flex justify-center mt-2">
                    <Button
                        onClick={handleNext}
                        disabled={isLoading}
                        className="w-full max-w-[240px] h-10 bg-[#006747] hover:bg-[#00553A] text-white font-medium text-[14px] rounded-md"
                    >
                        {isLoading ? <DotLoader size="sm" color="white" /> : "Continue"}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Step3_IndivisualRegistration;
