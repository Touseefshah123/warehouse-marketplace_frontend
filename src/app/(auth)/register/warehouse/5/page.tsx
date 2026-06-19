"use client";

import { useRegistrationGuard } from "@/hooks/useRegistrationGuard";
import { Step5_WarehouseRegistration } from "@/lib/imports/components";
import { FadeIntoView } from "@/lib/imports/wrappers";

const page = () => {
    useRegistrationGuard(5, "/register/warehouse");
    return (
        <FadeIntoView>
            <Step5_WarehouseRegistration />
        </FadeIntoView>
    );
};

export default page;