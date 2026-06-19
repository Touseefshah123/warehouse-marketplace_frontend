"use client";

import { useRegistrationGuard } from "@/hooks/useRegistrationGuard";
import { Step3_WarehouseRegistration } from "@/lib/imports/components";
import { FadeIntoView } from "@/lib/imports/wrappers";

const page = () => {
    useRegistrationGuard(3, "/register/warehouse");
    return (
        <FadeIntoView>
            <Step3_WarehouseRegistration />
        </FadeIntoView>
    );
};

export default page;