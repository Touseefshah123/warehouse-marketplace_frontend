"use client";

import Success_LastStep from "@/components/use-case/auth/Register/Success_RegisterUser";
import { FadeIntoView } from "@/lib/imports/wrappers";
import { useRegistrationGuard } from "@/hooks/useRegistrationGuard";

const Page = () => {
    useRegistrationGuard(4, "/register/indivisual");
    return (
        <FadeIntoView>
            <Success_LastStep redirectionUrl="/login" />
        </FadeIntoView>
    );
};

export default Page;