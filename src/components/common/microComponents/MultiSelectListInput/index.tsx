import * as React from "react"
import { cn } from "@/lib/utils"

export interface MultiSelectListInputProps {
    label?: string
    error?: string
    options: { label: string; value: string }[]
    value?: string[]
    onValueChange?: (value: string[]) => void
    className?: string
    singleSelect?: boolean
}

const MultiSelectListInput: React.FC<MultiSelectListInputProps> = ({
    label,
    error,
    options,
    value = [],
    onValueChange,
    className,
    singleSelect = false,
}) => {
    const toggleOption = (optionValue: string) => {
        if (!onValueChange) return;
        if (value.includes(optionValue)) {
            onValueChange(value.filter((v) => v !== optionValue));
        } else {
            if (singleSelect) {
                onValueChange([optionValue]);
            } else {
                onValueChange([...value, optionValue]);
            }
        }
    };

    return (
        <div className={cn("w-full flex flex-col", className)}>
            {/* Make the label optional */}
            {label && (
                <label className="text-[14px] font-medium text-primary ml-0.5 mb-2">
                    {label}
                </label>
            )}

            {/* TikTok-style pill multi-select container */}
            <div className="flex flex-wrap gap-2.5">
                {options.map((option) => {
                    const isSelected = value.includes(option.value);
                    return (
                        <button
                            key={option.value}
                            type="button"
                            onClick={() => toggleOption(option.value)}
                            className={cn(
                                "px-4 py-1.5 rounded-[20px] text-xs font-medium transition-all duration-300 border outline-none",
                                isSelected
                                    ? "bg-[#006747] text-white border-[#006747] shadow-sm transform scale-[1.02]"
                                    : "bg-[#f4f7f6] text-gray-700 border-[#DDDDDD] hover:border-[#006747]/40 hover:bg-[#006747]/5"
                            )}
                        >
                            {option.label}
                        </button>
                    );
                })}
            </div>

            {error && <p className="text-red-500 text-[11px] sm:text-xs ml-2 mt-1 animate-in fade-in slide-in-from-top-1 duration-300">{error}</p>}
        </div>
    )
}

export { MultiSelectListInput }
