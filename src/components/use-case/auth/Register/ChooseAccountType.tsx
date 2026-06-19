"use client";

import { FlxLogo, Icon_BusinessShop, Icon_Warehouse, TickIcon, Icon_Individual } from '@/lib/imports/assets';
import Link from 'next/link';

const ChooseAccountType = () => {
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 gap-4 place-items-center mx-auto'>
            <SignUpHighlights />
            <SelectAccountTypeCard />
        </div>
    )
}

export default ChooseAccountType


const SignUpHighlights = () => {
    const highlights = [
        "Verified Warehouses",
        "Monthly Billing",
        "Insured & Compliant",
        "GCC-ready"
    ];

    return (
        <div className="max-w-xl p-8 font-sans">
            {/* Back Arrow */}
            <button className="mb-8 text-primary hover:bg-primary/10 p-2 rounded-sm">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
            </button>

            {/* Hero Section */}
            <div className="space-y-4 mb-10">
                <h1 className="text-5xl font-bold text-primary leading-tight">
                    Flexible Warehouse Space.
                </h1>
                <h2 className="text-2xl font-semibold text-primary">
                    When You Need It. Where You Need It.
                </h2>
                <p className="text-slate-700 leading-relaxed max-w-md">
                    Book verified warehouse space on-demand — no long-term contracts, no complex negotiations.
                </p>
            </div>

            {/* Highlights List */}
            <ul className="space-y-4">
                {highlights.map((text, index) => (
                    <li key={index} className="flex items-center gap-3 text-slate-800 text-sm text-lg">
                        <TickIcon />
                        {text}
                    </li>
                ))}
            </ul>
        </div>
    );
};

const SelectAccountTypeCard = () => {
    const accountTypes = [
        {
            id: 'individual',
            label: 'Indivisual',
            icon: (
                <Icon_Individual />
            ),
            href: '/register/indivisual'
        },
        {
            id: 'business',
            label: 'Business',
            icon: (
                <Icon_BusinessShop />

            ),
            href: '/register/business'
        },
        {
            id: 'warehouse',
            label: 'Warehouse',
            icon: (
                <Icon_Warehouse />
            ),
            href: '/register/warehouse'
        }
    ];

    return (
        <div className="w-full md:w-[588px] gap-6 rounded-[24px] p-[24px] bg-white shadow-[0px_4px_6px_-4px_rgba(0,0,0,0.1),0px_10px_15px_-3px_rgba(0,0,0,0.1)] border border-slate-200 flex flex-col items-center justify-between font-sans">
            {/* Header / Logo Section */}
            <div className="text-center content-center space-y-4">
                <div className='flex items-center justify-center'>
                    <FlxLogo />
                </div>
                <h2 className="text-xl font-semibold text-[#0a6847]">Choose Account Type</h2>
            </div>

            {/* Account Type Selection Grid */}
            <div className="grid md:grid-cols-3 gap-[24px] w-full px-4 mb-2">
                {accountTypes.map((type) => (
                    <Link
                        key={type.id}
                        href={type.href}
                        className="flex-1 flex flex-col items-center justify-center gap-4 p-6 border border-[#0a6847] rounded-xl transition-all hover:bg-[#f4f9f7] group"
                    >
                        <div className="mb-2 ">
                            {type.icon}
                        </div>
                        <span className="text-[#0a6847] font-semibold text-lg">{type.label}</span>
                    </Link>
                ))}
            </div>

            {/* Footer Section */}
            <div className="w-full pt-6 text-sm border-t border-slate-200 flex flex-col md:flex-row gap-4 items-center justify-between px-4">
                <span className="text-[#0a6847] font-medium">Already have an account?</span>
                <Link href="/login" className="bg-[#0a6847] text-white px-6 py-3 rounded-xl hover:bg-[#08563a] transition-colors">
                    Login to your account
                </Link>
            </div>
        </div>
    );
};
