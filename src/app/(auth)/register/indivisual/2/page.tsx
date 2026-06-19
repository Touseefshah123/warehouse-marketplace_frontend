"use client"

import { Step2_IndivisualRegistration } from "@/lib/imports/components";
import { FadeIntoView } from "@/lib/imports/wrappers";
import { useRegistrationGuard } from "@/hooks/useRegistrationGuard";

const Page = () => {
    useRegistrationGuard(2, "/register/indivisual");
    return (
        <FadeIntoView>
            <Step2_IndivisualRegistration />
        </FadeIntoView>
    )
}

export default Page