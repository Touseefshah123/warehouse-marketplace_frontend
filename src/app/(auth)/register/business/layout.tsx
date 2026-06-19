"use client";

import { type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { X_DIMENSIONS } from "@/lib/constants";
import { Progress_RegistrationSteps } from "@/lib/imports/components";
import { useAppSelector } from "@/redux/hooks";

const STEPS = [
    { id: 1, label: "Manager Account Details" },
    { id: 2, label: "Business Information" },
    { id: 3, label: "Storage Preferences" },
    { id: 4, label: "Team Members" },
    { id: 5, label: "Verification" },
];

export default function BusinessRegisterLayout({
    children,
}: {
    children: ReactNode;
}) {
    const pathname = usePathname();
    const viewingStep = parseInt(pathname.split("/").pop() ?? "1", 10) || 1;

    const currentStep = useAppSelector((state) => state.registration.currentStep);

    const steps = STEPS.map((step) => ({
        ...step,
        completed: step.id < currentStep,
    }));

    return (
        <div className="grow flex justify-center items-center py-6 lg:py-0">
            <div className={`gap-6 lg:gap-0 place-items-center grid lg:grid-cols-2 lg:my-10 ${X_DIMENSIONS}`}>
                <div className="">
                    <Progress_RegistrationSteps
                        title="Join FLX as a Business"
                        steps={steps}
                        currentStep={currentStep}
                        viewingStep={viewingStep}
                    />
                </div>
                <div className="w-full">
                    {children}
                </div>
            </div>
        </div>
    );
}
