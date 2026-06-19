"use client"

import { Step3_IndivisualRegistration } from "@/lib/imports/components";
import { FadeIntoView } from "@/lib/imports/wrappers";
import { useRegistrationGuard } from "@/hooks/useRegistrationGuard";

const Page = () => {
    useRegistrationGuard(3, "/register/indivisual");
    return (
        <FadeIntoView>
            <Step3_IndivisualRegistration />
        </FadeIntoView>
    );
};

export default Page;