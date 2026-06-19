"use client";

import { useRegistrationGuard } from "@/hooks/useRegistrationGuard";
import { Step6_WarehouseRegistration } from "@/lib/imports/components";
import { FadeIntoView } from "@/lib/imports/wrappers";

const page = () => {
    useRegistrationGuard(6, "/register/warehouse");
    return (
        <FadeIntoView>
            <Step6_WarehouseRegistration />
        </FadeIntoView>
    );
};

export default page;