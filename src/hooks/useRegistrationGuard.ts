"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { selectRegistration } from "@/redux/features/auth/registrationSlice";

/**
 * Guards a registration step.
 * Redirects to step 1 if the user hasn't completed the prerequisite steps.
 *
 * @param requiredStep - the step number of the current page (e.g. 3 means step 2 must be in completedSteps)
 * @param basePath - e.g. "/register/business"
 */
export function useRegistrationGuard(requiredStep: number, basePath: string) {
    const router = useRouter();
    const { completedSteps } = useSelector(selectRegistration);

    useEffect(() => {
        if (requiredStep <= 1) return; // Step 1 is always accessible

        const prerequisite = requiredStep - 1;
        const allowed = completedSteps.includes(prerequisite);

        if (!allowed) {
            router.replace(`${basePath}/1`);
        }
    }, [completedSteps, requiredStep, basePath, router]);
}
