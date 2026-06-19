"use client";

import { useRegistrationGuard } from "@/hooks/useRegistrationGuard";
import { Step3_BusinessRegistration } from "@/lib/imports/components"
import { FadeIntoView } from "@/lib/imports/wrappers"

const Page = () => {
    useRegistrationGuard(3, "/register/business");
    return (
        <FadeIntoView>
            <Step3_BusinessRegistration />
        </FadeIntoView>
    )
}

export default Page
