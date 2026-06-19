"use client";

import { FC, useState } from "react";
import { XIcon } from "lucide-react";

import PopupModal from "../PopupModal";
import TypographyComponent from "@/components/common/TypographyComponent";
import { Button } from "@/components/ui/button";
import { TextInput } from "@/lib/imports/components";
import { Icon_Key } from "@/lib/imports/assets";
import { cn } from "@/lib/utils";

interface ResetPasswordProps {
    isOpen: boolean;
    onClose: () => void;
    onReset?: (email: string) => void;
    className?: string;
}

const ResetPassword: FC<ResetPasswordProps> = ({
    isOpen,
    onClose,
    onReset,
    className,
}) => {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    const validateEmail = (v: string) => {
        // if (v.trim().length === 0) return "Email is required.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
            return "Enter a valid email address.";
        return "";
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setEmail(val);
        setError(validateEmail(val));
    };

    const handleSubmit = (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        const emailError = validateEmail(email);
        if (emailError) {
            setError(emailError);
            return;
        }
        if (onReset) onReset(email);
    };

    return (
        <PopupModal
            isOpen={isOpen}
            onClose={onClose}
            className={cn("max-w-[480px]", className)}
        >
            <div className="relative flex flex-col items-center w-full p-8 md:p-10 gap-6 bg-white overflow-y-auto max-h-[90vh]">
                {/* Close Icon */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-[#006747] hover:opacity-70 transition-opacity"
                >
                    <XIcon size={24} />
                </button>

                {/* Header Icon */}
                <div className="mt-4 flex items-center justify-center">
                    <Icon_Key size={100} />
                </div>

                {/* Text Content */}
                <div className="flex flex-col gap-4 items-center">
                    <TypographyComponent className="font-bold text-center text-[28px] md:text-[32px] leading-tight text-[#006747]">
                        Reset Your Password
                    </TypographyComponent>

                    <TypographyComponent className="text-center text-base md:text-lg text-slate-600 max-w-[340px]">
                        Enter your email address, we'll send you a link to reset your
                        password.
                    </TypographyComponent>
                </div>

                {/* Form Container */}
                <form
                    onSubmit={handleSubmit}
                    className="w-full flex flex-col gap-6"
                >
                    <TextInput
                        label="Email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={handleChange}
                        error={error}
                        className="w-full"
                    />

                    <Button
                        type="submit"
                        className="w-full h-14 text-base font-semibold bg-[#006747] hover:bg-[#00553A] text-white rounded-[14px] transition-all"
                        disabled={!email}
                    >
                        Send Password Reset Link
                    </Button>
                </form>
            </div>
        </PopupModal>
    );
};

export default ResetPassword;