"use client";

import { FC } from "react";
import { AlertTriangle, XIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import PopupModal from "../PopupModal";
import TypographyComponent from "@/components/common/TypographyComponent";
import { Button } from "@/components/ui/button";
import { Icon_Checked } from "@/lib/imports/assets";
import { cn } from "@/lib/utils";

interface SuccessAlertProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    description: string;
    warningMessage?: string;
    primaryButton: {
        label: string;
        onClick: () => void;
    };
    secondaryButton?: {
        label: string;
        onClick: () => void;
    };
    className?: string;
}

const SuccessAlert: FC<SuccessAlertProps> = ({
    isOpen,
    onClose,
    title,
    description,
    warningMessage,
    primaryButton,
    secondaryButton,
    className,
}) => {
    return (
        <PopupModal isOpen={isOpen} onClose={onClose} className={cn("max-w-[480px]", className)}>
            <div className="relative flex flex-col items-center w-full p-6 md:p-8 gap-6 bg- overflow-y-auto max-h-[90vh]">
                {/* Close Icon */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-[#006747] hover:opacity-70 transition-opacity"
                >
                    <XIcon size={24} />
                </button>

                {/* Success Icon */}
                <div className="mt-4">
                    <Icon_Checked size={100} />
                </div>

                {/* Text Content */}
                <div className="flex flex-col gap-3 items-center">
                    <TypographyComponent className="font-semibold text-center text-[28px] md:text-[32px] leading-tight text-[#006747]">
                        {title}
                    </TypographyComponent>

                    <TypographyComponent className="text-center text-base md:text-lg text-slate-600 max-w-[340px]">
                        {description}
                    </TypographyComponent>
                </div>

                {/* Optional Warning Message */}
                <AnimatePresence>
                    {warningMessage && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="flex items-start gap-3 p-4 bg-[#FFF9E6] border border-[#FFD666]/30 rounded-[14px] w-full"
                        >
                            <AlertTriangle className="size-5 text-[#B88E2F] shrink-0 mt-0.5" />
                            <TypographyComponent className="text-sm text-[#7A5C29] leading-tight">
                                {warningMessage}
                            </TypographyComponent>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Action Buttons */}
                <div className="flex flex-col gap-3 w-full mt-2">
                    <Button
                        onClick={primaryButton.onClick}
                        className="w-full h-14 text-base font-medium bg-[#006747] hover:bg-[#00553A] text-white rounded-[14px] transition-all"
                    >
                        {primaryButton.label}
                    </Button>

                    {secondaryButton && (
                        <Button
                            onClick={secondaryButton.onClick}
                            variant="outline"
                            className="w-full h-14 text-base font-medium border-[#006747] text-[#006747] hover:bg-[#006747]/5 rounded-[14px] transition-all"
                        >
                            {secondaryButton.label}
                        </Button>
                    )}
                </div>
            </div>
        </PopupModal>
    );
};

export default SuccessAlert;