"use client";

import { useRegistrationGuard } from "@/hooks/useRegistrationGuard";
import { Step2_BusinessRegistration } from "@/lib/imports/components";
import { FadeIntoView } from "@/lib/imports/wrappers";

const Page = () => {
    useRegistrationGuard(2, "/register/business");
    return (
        <FadeIntoView>
            <Step2_BusinessRegistration />
        </FadeIntoView>
    )
}

export default Page
