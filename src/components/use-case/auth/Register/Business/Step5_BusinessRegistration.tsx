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
import { toast } from "sonner";
import { completeStep, setStep } from "@/redux/features/auth/registrationSlice";
import { useDispatch } from "react-redux";

// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
    legalStatus: string;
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
        { test: (v: string) => v.trim().length > 0, message: "Legal Status is required." },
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
                if (!/^1\d{9}$/.test(v)) return true;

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

const LEGAL_STATUS_OPTIONS = [
    { value: "IQAMA_HOLDER", label: "Iqama Holder" },
    { value: "SAUDI_CITIZEN", label: "Saudi Citizen" },
    { value: "BUSINESS_VISA", label: "Business Visa" },
];


// ─── Component ────────────────────────────────────────────────────────────────

const Step5_BusinessRegistration = () => {
    const router = useRouter();
    const dispatch = useDispatch();

    const [form, setForm] = useState<FormState>(INITIAL_FORM);
    const [errors, setErrors] = useState(INITIAL_ERRORS);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (field: keyof FormState, value: any) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
    };

    const handleBack = () => {
        router.push("/register/business/4");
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

            const response = await verifyIndividual(payload);

            dispatch(setStep(6))
            dispatch(completeStep(5))

            toast.success("Verification successful", {
                description: "You can now continue to dashboard.",
            });

            router.push("/register/business/success");
        } catch (error: any) {
            console.error("Verification failed:", error);

            toast.error("Verification failed", {
                description: error.response.data.message,
            });
            // TODO:
            // if verification exists redirect to login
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
                {form.legalStatus === "BUSINESS_VISA" && (
                    <TextInput
                        label="Passport Number"
                        placeholder="Enter your Passport Number"
                        value={form.passportNumber}
                        onChange={(e) => handleChange("passportNumber", e.target.value)}
                        error={errors.passportNumber}
                    />
                )}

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
                {form.legalStatus === "BUSINESS_VISA" && (
                    <FileUploadInput
                        label="Trade License (optional)"
                        file={form.tradeLicense}
                        onFileChange={(file) => handleChange("tradeLicense", file)}
                        onRemove={() => handleChange("tradeLicense", null)}
                        error={errors.tradeLicense}
                    />
                )}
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
                    className="h-10 px-8 bg-[#006747] hover:bg-[#00553A] text-white font-medium text-[14px] rounded-md"
                >
                    {isLoading ? <DotLoader size="sm" color="white" /> : "Continue"}
                </Button>
            </div>
        </div>
    );
};

export default Step5_BusinessRegistration;