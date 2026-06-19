import * as React from "react"
import { cn } from "@/lib/utils"
import SelectComponent from "@/components/common/SelectComponent"

export interface SelectInputProps {
    label?: string
    error?: string
    placeholder: string
    options: { label: string; value: string }[]
    value?: string
    onValueChange?: (value: string) => void
    className?: string
    disabled?: boolean
}

const SelectInput: React.FC<SelectInputProps> = ({
    className,
    label,
    error,
    options,
    placeholder,
    value,
    onValueChange,
    disabled,
}) => {
    return (
        <div className="w-full flex flex-col">
            {label && (
                <label className="text-[14px] font-medium text-primary ml-0.5 mb-2">
                    {label}
                </label>
            )}
            <SelectComponent
                placeholder={placeholder}
                options={options}
                value={value}
                onValueChange={onValueChange}
                disabled={disabled}
                className={cn(
                    "flex h-9 w-full rounded-md border border-[#DDDDDD] bg-[#f4f7f6] px-4 pl-3 py-2 text-base md:text-sm transition-all focus:border-primary/20 focus:ring-[3px] focus:ring-primary/10 outline-none",
                    className
                )}
            />
            {error && <p className="text-red-500 text-[11px] sm:text-xs ml-2 mt-1">{error}</p>}
        </div>
    )
}

export { SelectInput }