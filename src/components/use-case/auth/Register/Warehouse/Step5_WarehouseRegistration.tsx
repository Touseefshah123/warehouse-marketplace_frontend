"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, UserPlus } from "lucide-react";

import BackArrow from "@/components/common/icons/backArrow";
import TypographyComponent from "@/components/common/TypographyComponent";
import { Button } from "@/components/ui/button";
import { TextInput } from "@/lib/imports/components";
import { inviteSellerTeamMembersApi } from "@/api/auth/warehouse.apis";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { useAppDispatch } from "@/redux/hooks";
import { useSelector } from "react-redux";
import { completeStep, setStep, updateStepData } from "@/redux/features/auth/registrationSlice";
import { toast } from "sonner";
import { RootState } from "@/redux/store";

// ─── Validation Rules ─────────────────────────────────────────────────────────
// Rules applied to each non-empty email entry.
// Leave empty to skip validation for that position.

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateEmail(value: string): string {
    if (value.trim().length === 0) return ""; // blank entries are fine (optional)
    if (!EMAIL_REGEX.test(value)) return "Please enter a valid email address.";
    return "";
}

// ─── Component ────────────────────────────────────────────────────────────────

const Step5_WarehouseRegistration = () => {
    const router = useRouter();
    const dispatch = useAppDispatch();

    const [teamMembers, setTeamMembers] = useState<string[]>(["", ""]);
    const [emailErrors, setEmailErrors] = useState<string[]>(["", ""]);
    const [isLoading, setIsLoading] = useState({
        continue: false,
        skip: false,
    });

    const step5Data = useSelector((state: RootState) => state.registration.formData.warehouse.step5);
    const currentStep = useSelector((state: RootState) => state.registration.currentStep);

    useEffect(() => {
        if (step5Data && step5Data.members && step5Data.members.length > 0) {
            setTeamMembers(step5Data.members.map((m) => m.email));
            setEmailErrors(new Array(step5Data.members.length).fill(""));
        }
    }, [step5Data]);

    const handleBack = () => {
        router.push("/register/warehouse/4");
    };

    const handleNext = async () => {
        if (isLoading.continue || isLoading.skip) return;
        if (currentStep > 5) {
            router.push("/register/warehouse/6");
            return;
        }
        // Validate all entries; at least the first one must be filled
        const newErrors = teamMembers.map(validateEmail);

        // At least one valid email is required when not skipping
        if (teamMembers[0].trim().length === 0) {
            newErrors[0] = "Please enter at least one team member email, or skip.";
        }

        setEmailErrors(newErrors);
        const hasErrors = newErrors.some((e) => e !== "");
        if (hasErrors) return;

        try {
            const validEmails = teamMembers.filter((email) => email.trim() !== "");
            setIsLoading((prev) => ({ ...prev, continue: true }));
            await inviteSellerTeamMembersApi({
                skipped: false,
                emails: validEmails,
            });

            dispatch(updateStepData({
                type: "warehouse",
                step: "step5",
                data: {
                    members: validEmails.map((email) => ({ email })),
                },
            }));
            dispatch(completeStep(5));
            dispatch(setStep(6));

            toast.success("Team members invited successfully");
            router.push("/register/warehouse/6");
        } catch (error) {
            console.error("Error inviting team members:", error);
            toast.error("Failed to invite team members");
        } finally {
            setIsLoading((prev) => ({ ...prev, continue: false }));
        }
    };

    const handleSkip = async () => {
        try {
            setIsLoading((prev) => ({ ...prev, skip: true }));
            await inviteSellerTeamMembersApi({
                skipped: true,
                emails: [],
            });

            dispatch(updateStepData({
                type: "warehouse",
                step: "step5",
                data: {
                    members: []
                }
            }));
            dispatch(completeStep(5));
            dispatch(setStep(6));

            router.push("/register/warehouse/6");
        } catch (error) {
            console.error("Error skipping team member invite:", error);
        } finally {
            setIsLoading((prev) => ({ ...prev, skip: false }));
        }
    };

    const handleEmailChange = (index: number, value: string) => {
        setTeamMembers((prev) => {
            const updated = [...prev];
            updated[index] = value;
            return updated;
        });
        setEmailErrors((prev) => {
            const updated = [...prev];
            updated[index] = validateEmail(value);
            return updated;
        });
    };

    const handleAddMember = () => {
        setTeamMembers((prev) => [...prev, ""]);
        setEmailErrors((prev) => [...prev, ""]);
    };

    const handleRemoveMember = (index: number) => {
        setTeamMembers((prev) => prev.filter((_, i) => i !== index));
        setEmailErrors((prev) => prev.filter((_, i) => i !== index));
    };

    return (
        <div className="flex flex-col border border-slate-100 w-full p-6 gap-6 bg-white shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] rounded-[24px]">
            {/* Header */}
            <div className="flex items-center justify-between">
                <BackArrow onClick={handleBack} className="cursor-pointer p-2 hover:bg-primary/5 rounded-sm" />
                <TypographyComponent className="font-bold text-center text-[24px] leading-8 text-[#006747]">
                    Invite Team Members
                </TypographyComponent>
                <div className="w-6" />
            </div>

            {/* Team Member Fields */}
            <div className="flex flex-col gap-5">
                {teamMembers.map((email, index) => (
                    <div key={index} className="flex items-center gap-3">
                        <TextInput
                            label={`Team Member ${index + 1}`}
                            type="email"
                            placeholder="Enter your team member's work email"
                            value={email}
                            onChange={(e) => handleEmailChange(index, e.target.value)}
                            error={emailErrors[index]}
                            className="flex-1"
                        />
                        {/* Show delete icon for all except the first member */}
                        {index > 0 && (
                            <button
                                type="button"
                                onClick={() => handleRemoveMember(index)}
                                className="text-slate-400 hover:text-red-500 transition-colors mt-6"
                            >
                                <Trash2 size={20} />
                            </button>
                        )}
                    </div>
                ))}

                {/* Add Team Member */}
                <button
                    type="button"
                    onClick={handleAddMember}
                    className="flex items-center gap-2 text-[#006747] font-medium text-[14px] w-fit hover:opacity-80"
                >
                    Add Team Member <UserPlus size={16} />
                </button>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center mt-2">
                <Button
                    variant="outline"
                    onClick={handleSkip}
                    disabled={isLoading.skip}
                    className="px-6 h-10 border-[#006747] text-[#006747] hover:bg-[#006747]/5 font-medium text-[14px] rounded-md"
                >
                    {isLoading.skip ? <DotLoader size="sm" color="default" /> : "Skip for now"}
                </Button>
                <Button
                    onClick={handleNext}
                    disabled={isLoading.continue}
                    className="px-6 h-10 bg-[#006747] hover:bg-[#00553A] text-white font-medium text-[14px] rounded-md"
                >
                    {isLoading.continue ? <DotLoader size="sm" color="white" /> : "Continue"}
                </Button>
            </div>
        </div>
    );
};

export default Step5_WarehouseRegistration;