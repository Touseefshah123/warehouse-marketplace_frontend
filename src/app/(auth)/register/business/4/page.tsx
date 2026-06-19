"use client";

import { useRegistrationGuard } from "@/hooks/useRegistrationGuard";
import { Step4_BusinessRegistration } from "@/lib/imports/components";
import { FadeIntoView } from "@/lib/imports/wrappers";

const Page = () => {
    useRegistrationGuard(4, "/register/business");
    return (
        <FadeIntoView>
            <Step4_BusinessRegistration />
        </FadeIntoView>
    );
};

export default Page;