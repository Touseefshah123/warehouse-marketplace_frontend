"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, UserPlus } from "lucide-react";

import BackArrow from "@/components/common/icons/backArrow";
import TypographyComponent from "@/components/common/TypographyComponent";
import { Button } from "@/components/ui/button";
import { TextInput } from "@/lib/imports/components"
import { inviteBuyerTeamMembersApi } from "@/api/auth/business.apis";
import DotLoader from "@/components/common/microComponents/DotLoader";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { completeStep, setStep, updateStepData } from "@/redux/features/auth/registrationSlice";
import { useAppSelector } from "@/redux/hooks";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ─── Validation Rules ─────────────────────────────────────────────────────────

type Rule = { test: (value: string, allValues: string[], currentIndex: number) => boolean; message: string };

const EMAIL_RULES: Rule[] = [
    {
        test: (v) => v.trim() === "" || EMAIL_REGEX.test(v),
        message: "Enter a valid work email."
    },
    {
        test: (v, allValues, currentIndex) => {
            if (!v.trim()) return true; // skip duplicate check for empty strings
            const normalizedValue = v.trim().toLowerCase();
            const firstIndex = allValues.findIndex(email => email.trim().toLowerCase() === normalizedValue);
            return firstIndex === currentIndex || firstIndex === -1;
        },
        message: "This email has already been entered."
    }
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function validateEmailField(value: string, allValues: string[], currentIndex: number): string {
    for (const rule of EMAIL_RULES) {
        if (!rule.test(value, allValues, currentIndex)) return rule.message;
    }
    return "";
}

function validateAllEmails(emails: string[]): string[] {
    return emails.map((email, index) => validateEmailField(email, emails, index));
}

// ─── Component ────────────────────────────────────────────────────────────────

const Step4_BusinessRegistration = () => {
    const router = useRouter();
    const dispatch = useDispatch();

    const [teamMembers, setTeamMembers] = useState<string[]>(["", ""]);
    const [errors, setErrors] = useState<string[]>(["", ""]);
    const [loading, setLoading] = useState({
        continue: false,
        skip: false,
    });

    const step4Data = useAppSelector((state) => state.registration.formData.business.step4);
    const currentStep = useAppSelector((state) => state.registration.currentStep);

    useEffect(() => {
        if (step4Data) {
            setTeamMembers(step4Data.teamMembers);
        }
    }, [step4Data]);

    const handleBack = () => {
        router.push("/register/business/3");
    };

    const handleEmailChange = (index: number, value: string) => {
        const updatedMembers = [...teamMembers];
        updatedMembers[index] = value;
        setTeamMembers(updatedMembers);

        // Revalidate all to instantly clear/add duplicate errors across inputs
        setErrors(validateAllEmails(updatedMembers));
    };

    const handleAddMember = () => {
        const newMembers = [...teamMembers, ""];
        setTeamMembers(newMembers);
        setErrors(validateAllEmails(newMembers));
    };

    const handleRemoveMember = (index: number) => {
        const newMembers = teamMembers.filter((_, i) => i !== index);
        setTeamMembers(newMembers);
        setErrors(validateAllEmails(newMembers));
    };

    const handleNext = async () => {
        if (loading.continue || loading.skip) return;
        if (currentStep > 4) {
            router.push("/register/business/5");
            return;
        }
        const newErrors = validateAllEmails(teamMembers);

        // If all fields are empty, we might want to require at least one if they didn't skip
        // but often these steps are treated as "fill if you want or skip".
        // To match the "validation" requirement, I'll ensure that if they press continue, 
        // at least the filled ones are valid. If NONE are filled, I'll error the first one.
        const allEmpty = teamMembers.every(m => !m.trim());
        if (allEmpty) {
            newErrors[0] = "Please invite at least one team member or skip for now.";
        }

        setErrors(newErrors);
        const hasErrors = newErrors.some(e => e !== "");
        if (hasErrors) return;

        try {
            setLoading(prev => ({ ...prev, continue: true }));
            const validEmails = teamMembers.filter(email => email.trim() !== "");
            const response = await inviteBuyerTeamMembersApi({
                skipped: false,
                emails: validEmails,
            });

            dispatch(updateStepData({
                type: "business",
                step: "step4",
                data: {
                    teamMembers: teamMembers,
                },
            }));
            dispatch(completeStep(4));
            dispatch(setStep(5));

            toast.success("Team members invited successfully");

            router.push("/register/business/5");

        } catch (error: any) {
            console.error(error);

            toast.error("Team members invitation failed", {
                description: error.response.data.message,
            });
        } finally {
            setLoading(prev => ({ ...prev, continue: false }));
        }
    };

    const handleSkip = async () => {
        try {
            setLoading(prev => ({ ...prev, skip: true }));
            await inviteBuyerTeamMembersApi({
                skipped: true,
                emails: [],
            });

            dispatch(updateStepData({
                type: "business",
                step: "step4",
                data: {
                    teamMembers: [],
                },
            }));
            dispatch(completeStep(4));
            dispatch(setStep(5));

            // toast.success("Team members invited successfully");

            router.push("/register/business/5");
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(prev => ({ ...prev, skip: false }));
        }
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
            <div className="flex flex-col gap-6">
                {teamMembers.map((email, index) => (
                    <div key={index} className="flex flex-col gap-1">
                        <div className="flex items-end gap-2">
                            <TextInput
                                label={`Team Member ${index + 1}`}
                                type="email"
                                placeholder="Enter your team member's work email"
                                value={email}
                                onChange={(e) => handleEmailChange(index, e.target.value)}
                                error={errors[index]}
                                className="flex-1"
                            />
                            {/* Show delete icon for all except the first member (or allow removing all if needed) */}
                            {index > 0 && (
                                <button
                                    type="button"
                                    onClick={() => handleRemoveMember(index)}
                                    className="text-slate-400 hover:text-red-500 transition-colors p-2 mb-1"
                                    title="Remove member"
                                >
                                    <Trash2 size={18} />
                                </button>
                            )}
                        </div>
                    </div>
                ))}

                {/* Add Team Member */}
                <button
                    type="button"
                    onClick={handleAddMember}
                    className="flex items-center gap-2 text-[#006747] text-[14px] font-medium hover:underline w-fit ml-1"
                >
                    <span>Add Team Member</span>
                    <UserPlus size={16} />
                </button>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between mt-2">
                <Button
                    variant="outline"
                    onClick={handleSkip}
                    disabled={loading.skip || loading.continue}
                    className="h-10 px-6 border-[#006747] text-[#006747] hover:bg-[#006747]/5 font-medium text-[14px] rounded-md"
                >
                    Skip for now {loading.skip && <DotLoader size="sm" color="default" />}
                </Button>
                <Button
                    onClick={handleNext}
                    disabled={loading.continue || loading.skip}
                    className="h-10 px-8 bg-[#006747] hover:bg-[#00553A] text-white font-medium text-[14px] rounded-md"
                >
                    {loading.continue ? <DotLoader size="sm" color="white" /> : currentStep > 4 ? "Next" : "Continue"}
                </Button>
            </div>
        </div>
    );
};

export default Step4_BusinessRegistration;
