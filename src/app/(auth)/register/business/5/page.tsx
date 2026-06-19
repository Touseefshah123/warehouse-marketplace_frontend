"use client";

import { useRegistrationGuard } from "@/hooks/useRegistrationGuard";
import { Step5_BusinessRegistration } from "@/lib/imports/components";
import { FadeIntoView } from "@/lib/imports/wrappers";

const Page = () => {
    useRegistrationGuard(5, "/register/business");
    return (
        <FadeIntoView>
            <Step5_BusinessRegistration />
        </FadeIntoView>
    );
};

export default Page;