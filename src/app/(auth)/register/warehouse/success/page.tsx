"use client";

import { useRegistrationGuard } from "@/hooks/useRegistrationGuard";
import Success_LastStep from "@/components/use-case/auth/Register/Success_RegisterUser";
import { FadeIntoView } from "@/lib/imports/wrappers";

const Page = () => {
    useRegistrationGuard(7, "/register/warehouse");
    return (
        <FadeIntoView>
            <Success_LastStep redirectionUrl="/login" />
        </FadeIntoView>
    );
};

export default Page;