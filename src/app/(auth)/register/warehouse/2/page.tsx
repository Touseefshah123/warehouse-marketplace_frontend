"use client";

import { useRegistrationGuard } from "@/hooks/useRegistrationGuard";
import { Step2_WarehouseRegistration } from "@/lib/imports/components";
import { FadeIntoView } from "@/lib/imports/wrappers";

const page = () => {
    useRegistrationGuard(2, "/register/warehouse");
    return (
        <FadeIntoView>
            <Step2_WarehouseRegistration />
        </FadeIntoView>
    );
};

export default page;
