"use client";

import { useRouter } from "next/navigation";
import { FC } from "react";
import { XIcon } from "lucide-react";

import TypographyComponent from "@/components/common/TypographyComponent";
import { Button } from "@/components/ui/button";
import { Icon_Checked } from "@/lib/imports/assets";

interface SuccessNewListingProps {
    dashboardUrl?: string;
    listingUrl?: string;
    onClose?: () => void;
}

const Success_NewListing: FC<SuccessNewListingProps> = ({
    dashboardUrl = "/business/dashboard",
    listingUrl = "/business/listings",
    onClose
}) => {
    const router = useRouter();

    const handleGoToDashboard = () => {
        router.push(dashboardUrl);
    };

    const handleViewListing = () => {
        router.push(listingUrl);
    };

    return (
        <div className="flex items-center justify-center w-full min-h-[400px]">
            <div className="relative flex flex-col items-center w-full max-w-[480px] border border-slate-100 p-12 gap-6 bg-white shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] rounded-[40px]">
                {/* Close Icon */}
                <button
                    onClick={onClose}
                    className="absolute top-8 right-8 text-[#006747] hover:opacity-70 transition-opacity"
                >
                    <XIcon size={24} />
                </button>

                {/* Success Icon */}
                <div className="mt-4">
                    <Icon_Checked size={120} />
                </div>

                {/* Text Content */}
                <div className="flex flex-col gap-3 items-center">
                    <TypographyComponent className="font-semibold text-center text-[32px] leading-tight text-[#006747]">
                        Listing Published
                    </TypographyComponent>

                    <TypographyComponent className="text-center text-lg text-slate-600 max-w-[340px]">
                        Your listing is now live and available for booking.
                    </TypographyComponent>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-4 w-full mt-4">
                    <Button
                        onClick={handleViewListing}
                        className="w-full h-14 text-base font-medium bg-[#006747] hover:bg-[#00553A] text-white rounded-[14px] transition-all"
                    >
                        View Public Listing
                    </Button>
                    <Button
                        onClick={handleGoToDashboard}
                        variant="outline"
                        className="w-full h-14 text-base font-medium border-[#006747] text-[#006747] hover:bg-[#006747]/5 rounded-[14px] transition-all"
                    >
                        Go to Dashboard
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default Success_NewListing;