"use client";

import { useRegistrationGuard } from "@/hooks/useRegistrationGuard";
import { Step4_WarehouseRegistration } from "@/lib/imports/components";
import { FadeIntoView } from "@/lib/imports/wrappers";

const page = () => {
    useRegistrationGuard(4, "/register/warehouse");
    return (
        <FadeIntoView>
            <Step4_WarehouseRegistration />
        </FadeIntoView>
    );
};

export default page;