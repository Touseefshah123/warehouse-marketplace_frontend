"use client";

import { useRouter } from "next/navigation";
import { FC } from "react"; // Added for type safety

import TypographyComponent from "@/components/common/TypographyComponent";
import { Button } from "@/components/ui/button";
import { Icon_Checked } from "@/lib/imports/assets";
import { useDispatch } from "react-redux";
import { resetRegistration } from "@/redux/features/auth/registrationSlice";

interface SuccessLastStepProps {
    redirectionUrl?: string; // Optional prop for the URL
}

const Success_LastStep: FC<SuccessLastStepProps> = ({ redirectionUrl = "/login" }) => {
    const router = useRouter();
    const dispatch = useDispatch();

    const handleGoToDashboard = () => {
        dispatch(resetRegistration());
        router.push("/login");
    };

    return (
        <div className="flex items-center justify-center w-full min-h-[400px]">
            <div className="flex flex-col items-center w-full max-w-[480px] border border-slate-100 p-12 gap-8 bg-white shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] rounded-[40px]">
                {/* Success Icon */}
                <Icon_Checked size={48} />

                {/* Text Content */}
                <TypographyComponent className="font-medium text-center text-[32px] leading-tight text-[#006747]">
                    Your account is ready.
                </TypographyComponent>

                {/* Action Button */}
                <div className="flex justify-center w-full mt-2">
                    <Button
                        onClick={handleGoToDashboard}
                        className="w-full max-w-[320px] h-12 text-sm bg-[#006747] hover:bg-[#00553A] text-white rounded-lg transition-all"
                    >
                        Go to Dashboard
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Success_LastStep;