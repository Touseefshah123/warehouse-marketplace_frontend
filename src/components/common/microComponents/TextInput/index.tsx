import * as React from "react"
import { cn } from "@/lib/utils"

export interface TextInputProps extends React.ComponentProps<"input"> {
    label?: string
    error?: string
    suffix?: React.ReactNode
}

const TextInput = React.forwardRef<HTMLInputElement, TextInputProps>(
    ({ className, type, label, error, suffix, ...props }, ref) => {
        return (
            <div className="w-full flex flex-col">
                {label && (
                    <label className="text-[14px] font-medium text-primary ml-0.5 mb-2">
                        {label}
                    </label>
                )}
                <div className="relative">
                    <input
                        ref={ref}
                        type={type}
                        data-slot="input"
                        className={cn(
                            "flex h-9 w-full rounded-md border border-[#DDDDDD] bg-[#f4f7f6] px-4 pl-3 py-2 text-base md:text-sm transition-all placeholder:text-muted-foreground outline-none",
                            "focus:border-primary/20 focus:ring-[3px] focus:ring-primary/10",
                            "disabled:cursor-not-allowed disabled:opacity-50",
                            suffix && "pr-10",
                            className
                        )}
                        {...props}
                    />
                    {suffix && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center">
                            {suffix}
                        </div>
                    )}
                </div>
                {error && <p className="text-red-500 text-[11px] sm:text-xs ml-2 mt-1 animate-in fade-in slide-in-from-top-1 duration-300">{error}</p>}
            </div>
        )
    }
)

TextInput.displayName = "TextInput"

export { TextInput }