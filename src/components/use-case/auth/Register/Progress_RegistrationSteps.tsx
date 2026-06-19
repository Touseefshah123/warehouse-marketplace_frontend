"use client";

import { usePathname } from "next/navigation";
import TypographyComponent from "@/components/common/TypographyComponent";
import { cn } from "@/lib/utils";
import { Step } from "@/types/warehouse";
import CheckIcon from "@/components/common/icons/CheckIcon";

interface Props_RegistrationStepsProgress {
    title: string;
    steps: Step[];
    currentStep: number;
    viewingStep?: number;
}

const Progress_RegistrationSteps = ({
    title,
    steps,
    currentStep,
    viewingStep,
}: Props_RegistrationStepsProgress) => {
    const pathname = usePathname();
    const isSuccessPage = pathname?.includes("success");

    return (
        <div className="flex flex-col gap-4 md:gap-6 w-full md:w-auto max-w-[588px] px-1 shrink-0">
            <TypographyComponent
                variant="h1"
                className="text-primary font-bold text-[32px] md:text-[44px] leading-9 md:leading-12 tracking-[0px] text-left lg:text-center lg:whitespace-nowrap"
            >
                {title}
            </TypographyComponent>

            <div className="flex flex-col gap-2">
                {steps.map((step) => {
                    // If on success page, all steps are effectively completed
                    const isStepCompleted = isSuccessPage || step.completed;
                    const isCurrentStep = !isSuccessPage && currentStep === step.id;

                    return (
                        <div key={step.id} className="flex items-center gap-2">
                            {isStepCompleted ? (
                                <div className="flex items-center justify-center w-5 h-5">
                                    <CheckIcon />
                                </div>
                            ) : (
                                <div
                                    className="shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center"
                                    style={{
                                        borderColor: isCurrentStep ? "#006747" : "#DDDDDD",
                                    }}
                                >
                                    {isCurrentStep && (
                                        <div className="w-2 h-2 rounded-full bg-[#006747]" />
                                    )}
                                </div>
                            )}

                            <TypographyComponent
                                className={cn(
                                    " text-sm leading-5 tracking-[0px]",
                                    isStepCompleted || isCurrentStep
                                        ? "text-[#006747]"
                                        : "text-[#DDDDDD]",
                                    viewingStep === step.id ? "font-bold" : "font-medium",
                                )}
                            >
                                {step.label}
                            </TypographyComponent>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Progress_RegistrationSteps;