import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { useDispatch } from "react-redux";
import {
    setRegistrationType,
    completeStep,
    setStep,
    RegistrationType,
} from "@/redux/features/auth/registrationSlice";
import { getAuthStatusApi } from "@/api/auth/auth";

export interface AuthStatusResponse {
    clerkUserId: string;
    fName: string;
    lName: string;
    email: string;
    role: "BUYER" | "SELLER" | string;
    type: "SAUDI_CITIZEN" | "IQAMA" | "PASSPORT" | string;
    isVerified: boolean;
    isProfileComplete: boolean;
    onboardingStep: number;
    onboardingType: string;
}

interface UseLoggedInGuardOptions {
    redirectTo?: string;
    registrationBasePath?: string;
}

type GuardStatus = "loading" | "blocked" | "resuming" | "allowed";

const REGISTRATION_TYPES = ["individual", "business", "warehouse"] as const;

function isRegistrationType(value: string): value is RegistrationType {
    return (REGISTRATION_TYPES as readonly string[]).includes(value);
}

export function useLoggedInGuard({
    redirectTo = "/",
    registrationBasePath = "/register",
}: UseLoggedInGuardOptions = {}) {
    const { userId, isLoaded } = useAuth();
    const router = useRouter();
    const dispatch = useDispatch();
    const [status, setStatus] = useState<GuardStatus>("loading");

    useEffect(() => {
        if (!isLoaded) return;

        if (!userId) {
            setStatus("allowed");
            return;
        }

        async function checkProfile() {
            try {
                const response: AuthStatusResponse = await getAuthStatusApi();
                const { isProfileComplete, onboardingStep } = response;

                if (isProfileComplete) {
                    setStatus("blocked");
                    router.replace(redirectTo);
                    return;
                }

                if (!isRegistrationType(response.onboardingType)) {
                    setStatus("allowed");
                    return;
                }

                const onboardingType: RegistrationType = response.onboardingType;

                dispatch(setRegistrationType(onboardingType));
                for (let step = 1; step <= onboardingStep; step++) {
                    dispatch(completeStep(step));
                }

                const nextStep = onboardingStep + 1;
                dispatch(setStep(nextStep));

                setStatus("resuming");
                router.replace(`${registrationBasePath}/${onboardingType}/step/${nextStep}`);
            } catch {
                setStatus("allowed");
            }
        }

        checkProfile();
    }, [isLoaded, userId, redirectTo, registrationBasePath, router, dispatch]);

    return { status, isLoading: status === "loading" };
}