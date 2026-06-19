"use client"

import React, { useState } from 'react';
import FlxLogo from '@/components/common/icons/FlxLogo';
import { Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { TextInput } from '@/lib/imports/components';
import ResetPassword from '@/components/common/macroComponents/ResetPassword';
import { getAuthStatusApi } from '@/api/auth/auth';
import { useSignIn, useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useAuth } from '@clerk/nextjs';
import { useDispatch } from 'react-redux';

import { setRole } from '@/redux/features/appSlice';
import DotLoader from '@/components/common/microComponents/DotLoader';


// ─── Form State ───────────────────────────────────────────────────────────────

interface FormState {
    email: string;
    password: string;
}

const INITIAL_FORM: FormState = {
    email: "",
    password: "",
};

// ─── Validation Rules ─────────────────────────────────────────────────────────

type Rule = { test: (value: string, form: FormState) => boolean; message: string };

const VALIDATION_RULES: Record<keyof FormState, Rule[]> = {
    email: [
        { test: (v) => v.trim().length > 0, message: "Email is required." },
        { test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), message: "Enter a valid email address." },
    ],
    password: [
        { test: (v) => v.length > 0, message: "Password is required." },
        { test: (v) => v.length >= 8, message: "Password must be at least 8 characters." },
    ],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function validateField(field: keyof FormState, value: string, form: FormState): string {
    for (const rule of VALIDATION_RULES[field]) {
        if (!rule.test(value, form)) return rule.message;
    }
    return "";
}

function validateAll(form: FormState): Record<keyof FormState, string> {
    const fields = Object.keys(VALIDATION_RULES) as (keyof FormState)[];
    const errors = {} as Record<keyof FormState, string>;
    for (const field of fields) {
        errors[field] = validateField(field, form[field], form);
    }
    return errors;
}

const INITIAL_ERRORS: Record<keyof FormState, string> = {
    email: "",
    password: "",
};

const LoginForm = () => {
    const dispatch = useDispatch();

    const [form, setForm] = useState<FormState>(INITIAL_FORM);
    const [errors, setErrors] = useState(INITIAL_ERRORS);
    const [err, setErr] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [isResetOpen, setIsResetOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const { signIn, setActive, isLoaded } = useSignIn();
    const { getToken } = useAuth();
    const router = useRouter();

    // ──── Helpers ──────────────────────────────────────────────────────────────────

    function getUserStatus() {
        try {

        } catch (error) {

        }
    }

    async function getMetadata_Clerk() {
        const { user } = useUser();
        return user;
    }
    // ──── Helpers ──────────────────────────────────────────────────────────────────


    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const handleChange = (field: keyof FormState, value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({
            ...prev,
            [field]: validateField(field, value, { ...form, [field]: value }),
        }));
    };

    // const handleLogin = async (e: React.FormEvent) => {
    //     e.preventDefault();
    //     const newErrors = validateAll(form);
    //     setErrors(newErrors);

    //     const hasErrors = Object.values(newErrors).some((e) => e !== "");
    //     if (hasErrors) return;

    //     // Mock login - just log to console for now
    //     console.log('Logging in with:', form);
    //     try {
    //         const response = await loginUser(form);
    //         console.log(response);
    //         // localStorage.setItem("token", response.signInToken);
    //         // router.push("/dashboard");
    //     } catch (error: any) {
    //         console.log(error);
    //         console.log("❌ Error Messages: ", error.response.data.message);
    //     }
    // };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors = validateAll(form);
        setErrors(newErrors);
        setErr("");

        const hasErrors = Object.values(newErrors).some((e) => e !== "");
        if (hasErrors) return;

        try {
            setIsLoading(true);
            const result = await signIn?.create({
                identifier: form.email,
                password: form.password,
            });

            if (result?.status === "complete") {
                await setActive?.({ session: result.createdSessionId });

                // TODO:
                // need to check if profile is completed or not
                // if not completed then redirect to registration flow
                // if completed then redirect to dashboard page

                try {
                    const authStatus = await getAuthStatusApi();

                    // const metadata = await getMetadata_Clerk();
                    // console.log("Metadata: ", metadata);

                    if (authStatus.isProfileComplete) {
                        localStorage.setItem("role", authStatus.role);
                        if (authStatus.role === "BUYER") {
                            dispatch(setRole("BUYER"));
                            router.push("/customer/dashboard");
                        } else if (authStatus.role === "SELLER") {
                            dispatch(setRole("SELLER"));
                            router.push("/business/dashboard");
                        } else if (authStatus.role === "ADMIN") {
                            dispatch(setRole("ADMIN"));
                            router.push("/admin/dashboard");
                        }
                    } else {
                        if (authStatus.onboardingType.toLowerCase() === "individual") {
                            router.push("/register/indivisual");
                            // TODO: 
                            // Idealy 
                            // 1. should get steps completed, 
                            // 2. update store for input fields
                            // 3. and redirect to onboarding step + 1
                        } else if (authStatus.onboardingType.toLowerCase() === "business") {
                            router.push("/register/business");
                            // TODO: 
                            // Idealy 
                            // 1. should get steps completed, 
                            // 2. update store for input fields
                            // 3. and redirect to onboarding step + 1
                        } else if (authStatus.onboardingType.toLowerCase() === "warehouse") {
                            router.push("/register/warehouse");
                            // TODO: 
                            // Idealy 
                            // 1. should get steps completed, 
                            // 2. update store for input fields
                            // 3. and redirect to onboarding step + 1
                        }
                    }

                } catch (error) {
                    console.error("Error in getting auth status from api: ", error);
                    try {
                        const metadata = await getMetadata_Clerk();
                        if (metadata?.publicMetadata.role === "BUYER") {
                            dispatch(setRole("BUYER"));
                            localStorage.setItem("role", "BUYER");
                            router.push("/customer/dashboard");
                        } else if (metadata?.publicMetadata.role === "SELLER") {
                            dispatch(setRole("SELLER"));
                            localStorage.setItem("role", "SELLER");
                            router.push("/business/dashboard");
                        }
                    } catch (error) {
                        console.error("Error in getting metadata from clerk: ", error);
                        router.push("/");
                    }
                }



            } else if (result?.status === "needs_second_factor") {
                // setErr("2FA required");

                // 👉 Save this temporarily (state)
                // setPendingSignIn(result);

                // 👉 Show OTP UI to user
            } else {
                setErr("Something went wrong");
                console.error("STATUS: ", result?.status);
            }



            // SOME EDGECASES TO HANDLE IN FUTURE
            // 1. already signed in

        } catch (err: any) {
            console.error("Login error:", err);
            console.error("Login error:", err.errors[0].message);
            setErr(err.errors[0].code);

            //   setError(err.errors?.[0]?.message || "Login failed");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-[440px] p-8 md:p-10 bg-white rounded-3xl shadow-lg border border border-slate-200 flex flex-col items-center">
            {/* Logo */}
            <div className="mb-6">
                <FlxLogo width={120} height={40} />
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold text-[#006747] mb-8">Login to your account</h2>

            {/* Form */}
            <form onSubmit={handleLogin} className="w-full space-y-5">
                {/* Email Input */}
                <div className="space-y-1.5">
                    <TextInput
                        type='text'
                        label='Email'
                        placeholder='Enter your email'
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        error={errors.email}
                    // required
                    />
                </div>

                {/* Password Input */}
                <div className="space-y-1.5">
                    <TextInput
                        type={showPassword ? "text" : "password"}
                        label='Password'
                        placeholder='Enter your password'
                        value={form.password}
                        onChange={(e) => handleChange("password", e.target.value)}
                        error={errors.password}
                        // required
                        suffix={
                            <button
                                type="button"
                                onClick={togglePasswordVisibility}
                                className="text-[#00553A]"
                            >
                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                            </button>
                        }
                    />
                </div>

                {/* Login Button */}
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#006747] hover:bg-[#005238] text-white font-semibold py-3 rounded-lg transition-colors shadow-sm mt-2"
                >
                    {isLoading ? <DotLoader size='sm' color='white' /> : "Login"}
                </button>

                {err && <p className="text-red-500 text-sm">{err}</p>}

                {/* Forgot Password */}
                <div className="text-center pt-2">
                    <button
                        type="button"
                        onClick={() => setIsResetOpen(true)}
                        className="text-[#006747] font-semibold text-sm hover:underline"
                    >
                        Forgot password?
                    </button>
                </div>
            </form>

            <ResetPassword
                isOpen={isResetOpen}
                onClose={() => setIsResetOpen(false)}
            />

            <div className="w-full flex items-center gap-4 my-6">
                <div className="h-px bg-gray-200 grow"></div>
            </div>

            {/* Create Account */}
            <div className="w-full text-center space-y-4">
                <p className="text-sm font-bold text-[#006747]">Don't have an account?</p>
                <Link
                    href="/register"
                    className="w-full inline-block text-center bg-white border border-[#006747] text-[#006747] hover:bg-[#006747]/5 font-semibold py-3 rounded-lg transition-colors"
                >
                    Create Your Account
                </Link>
            </div>
        </div>
    );
};

export default LoginForm;
