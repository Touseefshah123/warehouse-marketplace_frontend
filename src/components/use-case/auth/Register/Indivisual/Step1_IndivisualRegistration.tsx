"use client";

import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox, TextInput } from "@/lib/imports/components"
import TypographyComponent from "@/components/common/TypographyComponent";
import BackArrow from "@/components/common/icons/backArrow";
import { registerUser } from "@/api/auth/auth";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { toast } from "sonner"
// Redux
import { completeStep, setStep, updateStepData, setRegistrationType } from "@/redux/features/auth/registrationSlice";

// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
    acceptTerms: boolean;
};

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
    email: [
        { test: (v) => v.trim().length > 0, message: "Email is required." },
        { test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), message: "Enter a valid email address." },
    ],
    password: [
        { test: (v) => v.length > 0, message: "Password is required." },
        { test: (v) => v.length >= 8, message: "Password must be at least 8 characters." },
        // { test: (v) => /[A-Z]/.test(v), message: "Password must contain an uppercase letter." },
        // { test: (v) => /[0-9]/.test(v), message: "Password must contain a number." },
    ],
    confirmPassword: [
        { test: (v) => v.length > 0, message: "Please confirm your password." },
        { test: (v, form) => v === form.password, message: "Passwords do not match." },
    ],
};

// ─── Validate a single field ──────────────────────────────────────────────────

function validateField(field: StringFields, value: string, form: FormState): string {
    for (const rule of VALIDATION_RULES[field]) {
        if (!rule.test(value, form)) return rule.message;
    }
    return "";
}

// ─── Validate all fields ──────────────────────────────────────────────────────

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

const Step1_IndivisualRegistration = () => {
    const router = useRouter();
    const dispatch = useAppDispatch();

    const [form, setForm] = useState<FormState>(INITIAL_FORM);
    const [errors, setErrors] = useState(INITIAL_ERRORS);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const currentStep = useAppSelector((state) => state.registration.currentStep);
    const step1Data = useAppSelector((state) => state.registration.formData.individual.step1);

    const disableInputs = currentStep > 1;

    useEffect(() => {
        // populate form data if already exists
        if (step1Data) {
            setForm(step1Data);
        }
    }, [step1Data])

    const handleChange = (field: keyof FormState, value: string | boolean) => {
        if (disableInputs) {
            toast.warning("You cannot edit this field", {
                description: "You can only edit this field in the first attempt",
            })
            return;
        };
        setForm((prev) => ({ ...prev, [field]: value }));
        if (field !== "acceptTerms") {
            setErrors((prev) => ({
                ...prev,
                [field]: validateField(field as StringFields, value as string, { ...form, [field]: value }),
            }));
        } else {
            setErrors((prev) => ({ ...prev, acceptTerms: "" }));
        }
    };

    const handleNext = async () => {
        if (isLoading) return;
        if (currentStep > 1) {
            router.push("/register/indivisual/2")
            return;
        };

        const newErrors = validateAll(form);
        setErrors(newErrors);
        const hasErrors = Object.values(newErrors).some((e) => e !== "");
        if (hasErrors) return;

        setIsLoading(true);

        const payload = {
            fName: form.firstName,
            lName: form.lastName,
            email: form.email,
            password: form.password,
            termsAccepted: form.acceptTerms,
        }

        try {
            await registerUser(payload, "INDIVIDUAL");

            // check if user already exists
            // redirect to login if user already exists

            // isProfileCompleted

            // check how many steps user has completed
            // onboardingSteps

            // if user has completed all steps, redirect to dashboard

            // else redirect to the next step

            dispatch(updateStepData({
                type: "individual",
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
            dispatch(setRegistrationType("individual"));
            dispatch(completeStep(1));
            dispatch(setStep(2));

            toast.success("User registered successfully")

            router.push("/register/indivisual/2");

        } catch (error: any) {
            console.error("Error: ", error);
            console.error("❌ Error: ", error.response.data);

            toast.error(error.response.data.message, {
                description: "Please try again or login if you have an account",
                action: {
                    label: "Login",
                    onClick: () => router.push("/login"),
                },
            })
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
            lastName: "Individual User 1",
            email: "test.individual_user_1@flx.com",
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
                    Your Account Details
                </TypographyComponent>
                <span onClick={fillDemoData} className="h-5 w-5 rounded-full cursor-pointer"></span>
                <div className="w-6" />
            </div>

            {/* Content */}
            <div className="flex flex-col gap-6">

                {/* Name Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* First Name */}
                    <TextInput
                        label="First name"
                        placeholder="Enter your first name"
                        value={form.firstName}
                        onChange={(e) => handleChange("firstName", e.target.value)}
                        error={errors.firstName}
                    />

                    {/* Last Name */}
                    <TextInput
                        label="Last name"
                        placeholder="Enter your last name"
                        value={form.lastName}
                        onChange={(e) => handleChange("lastName", e.target.value)}
                        error={errors.lastName}
                    />
                </div>

                {/* Legal Status */}
                {/* <SelectInput
                    label="Legal Status"
                    placeholder="Select your legal status"
                    value={form.legalStatus}
                    onValueChange={(value) => handleChange("legalStatus", value)}
                    options={LEGAL_STATUS_OPTIONS}
                    error={errors.legalStatus}
                /> */}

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

                {/* acceptTerms */}
                <div className="flex flex-col gap-1">
                    <Checkbox
                        label={<>
                            I accept the <span className="underline">Terms of Service</span> and <span className="underline">Privacy Policy</span>
                        </>}
                        checked={form.acceptTerms}
                        onChange={(e) => handleChange("acceptTerms", e.target.checked)}
                    />
                    {errors.acceptTerms && (
                        <p className="text-red-500 text-xs ml-1">{errors.acceptTerms}</p>
                    )}
                </div>

                {/* Submit */}
                <div className="flex justify-center mt-2 gap-4">
                    <Button
                        onClick={handleNext}
                        disabled={isLoading}
                        className="w-full max-w-[240px] h-10 bg-[#006747] hover:bg-[#00553A] text-white font-medium text-[14px] rounded-md"
                    >
                        {isLoading ? <DotLoader size="sm" color="white" /> : currentStep > 1 ? "Next" : "Sign Up & Continue"}
                    </Button>
                    {/* <Button
                        onClick={fillDemoData}
                        className="w-full max-w-[240px] h-10 bg-[#006747] hover:bg-[#00553A] text-white font-medium text-[14px] rounded-md"
                    >
                        Fill Demo Data
                    </Button> */}
                </div>
            </div>
        </div>
    );
};

export default Step1_IndivisualRegistration;