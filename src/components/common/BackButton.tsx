"use client";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

interface BackButtonProps {
    href?: string;
    onClick?: () => void;
}

const BackButton = ({ href, onClick }: BackButtonProps) => {
    const className =
        "text-[#0a6847] hover:bg-[#0a6847]/10 p-2 rounded-lg transition-colors flex items-center justify-center";

    if (href) {
        return (
            <Link href={href} className={className}>
                <ArrowLeft size={24} />
            </Link>
        );
    }

    return (
        <button onClick={onClick} className={className}>
            <ArrowLeft size={24} />
        </button>
    );
};

export default BackButton;
