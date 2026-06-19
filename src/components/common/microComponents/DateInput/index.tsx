import * as React from "react"
import { cn } from "@/lib/utils"
import { Calendar } from "lucide-react"

export interface DateInputProps extends Omit<React.ComponentProps<"input">, "type"> {
    label?: string
    error?: string
}

const DateInput = React.forwardRef<HTMLInputElement, DateInputProps>(
    ({ className, label, error, ...props }, ref) => {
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
                        type="date"
                        data-slot="input"
                        className={cn(
                            "flex h-9 w-full rounded-md border border-[#DDDDDD] bg-[#f4f7f6] px-4 pl-3 py-2 text-base md:text-sm transition-all outline-none",
                            "text-muted-foreground [&:not([value=''])]:text-foreground",
                            "focus:border-primary/20 focus:ring-[3px] focus:ring-primary/10",
                            "disabled:cursor-not-allowed disabled:opacity-50",
                            // hide the native browser calendar icon — we render our own
                            "[&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:cursor-pointer",
                            "pr-10",
                            className
                        )}
                        {...props}
                    />
                    {/* calendar icon — purely decorative, click bubbles to the native picker via the invisible indicator above */}
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                    </div>
                </div>
                {error && (
                    <p className="text-red-500 text-[11px] sm:text-xs ml-2 mt-1 animate-in fade-in slide-in-from-top-1 duration-300">
                        {error}
                    </p>
                )}
            </div>
        )
    }
)

DateInput.displayName = "DateInput"

export { DateInput }