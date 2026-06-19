import * as React from "react"
import { cn } from "@/lib/utils"

export interface TextAreaInputProps extends React.ComponentProps<"textarea"> {
    label?: string
    error?: string
    rows?: number
}

const TextAreaInput = React.forwardRef<HTMLTextAreaElement, TextAreaInputProps>(
    ({ className, label, error, rows, ...props }, ref) => {
        return (
            <div className="w-full flex flex-col">
                {label && (
                    <label className="text-[14px] font-medium text-primary ml-0.5 mb-2">
                        {label}
                    </label>
                )}
                <div className="relative">
                    <textarea
                        ref={ref}
                        data-slot="input"
                        rows={rows}
                        className={cn(
                            "flex w-full rounded-md border border-[#DDDDDD] bg-[#f4f7f6] px-4 pl-3 py-2 text-base md:text-sm transition-all placeholder:text-muted-foreground outline-none",
                            "focus:border-primary/20 focus:ring-[3px] focus:ring-primary/10",
                            "disabled:cursor-not-allowed disabled:opacity-50",
                            className
                        )}
                        {...props}
                    />
                </div>
                {error && <p className="text-red-500 text-[11px] sm:text-xs ml-2 mt-1 animate-in fade-in slide-in-from-top-1 duration-300">{error}</p>}
            </div>
        )
    }
)

TextAreaInput.displayName = "TextAreaInput"

export { TextAreaInput }