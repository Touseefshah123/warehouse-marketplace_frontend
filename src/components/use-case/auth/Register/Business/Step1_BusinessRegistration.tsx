"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

import TypographyComponent from "@/components/common/TypographyComponent";
import { Button } from "@/components/ui/button";
import BackArrow from "@/components/common/icons/backArrow";
import { Checkbox, TextInput } from "@/lib/imports/components"
import { registerUser } from "@/api/auth/auth";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { completeStep, setRegistrationType, setStep, updateStepData } from "@/redux/features/auth/registrationSlice";
import { useAppSelector } from "@/redux/hooks";

// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
    acceptTerms: boolean;
}

type StringFields = Exclude<keyof FormState, "acceptTerms">;

const INITIAL_FORM: FormState = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
};


// ─── Validation Rules ─────────────────────────────────────────────────────────

type Rule = { test: (value: string, form: FormState) => boolean; message: string };

const VALIDATION_RULES: Record<StringFields, Rule[]> = {
    firstName: [
        { test: (v) => v.trim().length > 0, message: "First name is required." },
        { test: (v) => v.trim().length >= 2, message: "First name must be at least 2 characters." },
    ],
    lastName: [
        { test: (v) => v.trim().length > 0, message: "Last name is required." },
        { test: (v) => v.trim().length >= 2, message: "Last name must be at least 2 characters." },
    ],
    // legalStatus: [
    //     { test: (v) => v.trim().length > 0, message: "Legal status is required." },
    // ],
    email: [
        { test: (v) => v.trim().length > 0, message: "Email is required." },
        { test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), message: "Enter a valid email address." },
    ],
    password: [
        { test: (v) => v.length > 0, message: "Password is required." },
        { test: (v) => v.length >= 8, message: "Password must be at least 8 characters." },
    ],
    confirmPassword: [
        { test: (v) => v.length > 0, message: "Please confirm your password." },
        { test: (v, form) => v === form.password, message: "Passwords do not match." },
    ],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function validateField(field: StringFields, value: string, form: FormState): string {
    for (const rule of VALIDATION_RULES[field]) {
        if (!rule.test(value, form)) return rule.message;
    }
    return "";
}

function validateAll(form: FormState): Record<StringFields, string> & { acceptTerms: string } {
    const stringFields = Object.keys(VALIDATION_RULES) as StringFields[];
    const errors = {} as Record<StringFields, string> & { acceptTerms: string };
    for (const field of stringFields) {
        errors[field] = validateField(field, form[field], form);
    }
    errors.acceptTerms = form.acceptTerms ? "" : "You must accept the Terms of Service and Privacy Policy.";
    return errors;
}

// ─── Component ────────────────────────────────────────────────────────────────

const INITIAL_ERRORS = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: "",
};

const Step1_BusinessRegistration = () => {
    const router = useRouter();
    const dispatch = useDispatch();

    const [form, setForm] = useState<FormState>(INITIAL_FORM);
    const [errors, setErrors] = useState(INITIAL_ERRORS);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const step1Data = useAppSelector((state) => state.registration.formData.business.step1);
    const currentStep = useAppSelector((state) => state.registration.currentStep);

    const disableInputs = currentStep > 1;

    useEffect(() => {
        if (step1Data) {
            setForm(step1Data);
        }
    }, [step1Data]);

    const handleChange = (field: keyof FormState, value: string | boolean) => {
        if (disableInputs) {
            toast.warning("You cannot edit this field", {
                description: "You can only edit this field in the first attempt",
            })
            return;
        };
        setForm((prev) => ({ ...prev, [field]: value }));
        if (typeof value === "string") {
            setErrors((prev) => ({
                ...prev,
                [field]: validateField(field as StringFields, value, { ...form, [field]: value }),
            }));
        } else {
            setErrors((prev) => ({ ...prev, [field]: "" }));
        }
    };

    const handleNext = async () => {
        if (isLoading) return;
        if (currentStep > 1) {
            router.push("/register/business/2");
            return;
        }

        const newErrors = validateAll(form);
        setErrors(newErrors);
        const hasErrors = Object.values(newErrors).some((e) => e !== "");
        if (hasErrors) return;

        const payload = {
            fName: form.firstName,
            lName: form.lastName,
            email: form.email,
            password: form.password,
            termsAccepted: form.acceptTerms,
        }

        try {
            setIsLoading(true);
            await registerUser(payload, "BUSINESS");

            dispatch(updateStepData({
                type: "business",
                step: "step1",
                data: {
                    firstName: form.firstName,
                    lastName: form.lastName,
                    email: form.email,
                    password: form.password,
                    confirmPassword: form.confirmPassword,
                    acceptTerms: form.acceptTerms,
                },
            }));
            dispatch(setRegistrationType("business"));
            dispatch(completeStep(1));
            dispatch(setStep(2));

            toast.success("User registered successfully");

            router.push("/register/business/2");

        } catch (error: any) {
            console.error("Error: ", error);
            console.error("❌ Error: ", error.response.data);

            toast.error("User registration failed", {
                description: error.response.data.message,
            });

        } finally {
            setIsLoading(false);
        }

    };

    const handleBack = () => {
        router.push("/register");
    };

    const fillDemoData = () => {
        setForm({
            firstName: "Test",
            lastName: "Business User 1",
            email: "test.business_user_1@flx.com",
            password: "p@ssW0rd!Test99%",
            confirmPassword: "p@ssW0rd!Test99%",
            acceptTerms: true,
        });
    };

    return (
        <div className="flex flex-col w-full border border-slate-100 p-6 gap-6 bg-white shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] rounded-[24px]">
            {/* Header */}
            <div className="flex items-center justify-between">
                <BackArrow onClick={handleBack} className="cursor-pointer p-2 hover:bg-primary/5 rounded-sm" />
                <TypographyComponent className="font-bold text-center text-[24px] leading-8 text-[#006747]">
                    Manager Account Details
                </TypographyComponent>
                <span onClick={fillDemoData} className="h-5 w-5 rounded-full cursor-pointer"></span>
                <div className="w-6" />
            </div>

            {/* Content Container */}
            <div className="flex flex-col gap-6">

                {/* Name Row */}
                <div className="flex flex-col md:flex-row gap-6">
                    <TextInput
                        label="First name"
                        placeholder="Enter your first name"
                        value={form.firstName}
                        onChange={(e) => handleChange("firstName", e.target.value)}
                        error={errors.firstName}
                        className="flex-1"
                    />
                    <TextInput
                        label="Last name"
                        placeholder="Enter your last name"
                        value={form.lastName}
                        onChange={(e) => handleChange("lastName", e.target.value)}
                        error={errors.lastName}
                        className="flex-1"
                    />
                </div>

                {/* Email */}
                <TextInput
                    label="Email"
                    type="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    error={errors.email}
                />

                {/* Password */}
                <TextInput
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={(e) => handleChange("password", e.target.value)}
                    error={errors.password}
                    suffix={
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="text-[#00553A]"
                        >
                            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    }
                />

                {/* Confirm Password */}
                <TextInput
                    label="Confirm Password"
                    type={showConfirm ? "text" : "password"}
                    placeholder="Enter your password again"
                    value={form.confirmPassword}
                    onChange={(e) => handleChange("confirmPassword", e.target.value)}
                    error={errors.confirmPassword}
                    suffix={
                        <button
                            type="button"
                            onClick={() => setShowConfirm(!showConfirm)}
                            className="text-[#00553A]"
                        >
                            {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    }
                />

                {/* Terms Checkbox */}
                <div className="flex flex-col gap-1">
                    <Checkbox
                        label={<>
                            I accept the <span className="underline">Terms of Service</span> and <span className="underline">Privacy Policy</span>
                        </>}
                        checked={form.acceptTerms}
                        onChange={(e) => handleChange("acceptTerms", e.target.checked)}
                    />
                    {errors.acceptTerms && (
                        <p className="text-red-500 text-xs ml-1 animate-in fade-in slide-in-from-top-1 duration-300">{errors.acceptTerms}</p>
                    )}
                </div>

                {/* Submit Button */}
                <div className="flex justify-center mt-2">
                    <Button
                        onClick={handleNext}
                        disabled={isLoading}
                        className="w-full max-w-[240px] h-10 bg-[#006747] hover:bg-[#00553A] text-white font-medium text-[14px] rounded-md"
                    >
                        {isLoading ? <DotLoader size="sm" color="white" /> : currentStep > 1 ? "Next" : "Sign Up & Continue"}
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default Step1_BusinessRegistration;
