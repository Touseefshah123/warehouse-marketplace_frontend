"use client";

import { useRegistrationGuard } from "@/hooks/useRegistrationGuard";
import Success_LastStep from "@/components/use-case/auth/Register/Success_RegisterUser";
import { FadeIntoView } from "@/lib/imports/wrappers";

const Page = () => {
    useRegistrationGuard(6, "/register/business");
    return (
        <FadeIntoView>
            <Success_LastStep redirectionUrl="/login" />
        </FadeIntoView>
    );
};

export default Page;