import React, { InputHTMLAttributes, ReactNode } from 'react';

// Extending InputHTMLAttributes makes 'checked' and 'onChange' optional by default,
// allowing for both controlled and uncontrolled (defaultChecked) usage.
interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'label'> {
    label: ReactNode; // Changed from string to ReactNode
    className?: string;
}

const Checkbox = ({
    label,
    className = "",
    id = "checkbox-id",
    ...props
}: CheckboxProps) => {
    return (
        <label
            htmlFor={id}
            className={`flex items-start gap-3 cursor-pointer group select-none ${className}`}
        >
            <div className="relative flex items-center justify-center mt-0.5">
                <input
                    type="checkbox"
                    id={id}
                    className="peer sr-only"
                    {...props} // Spreads checked, onChange, defaultChecked, etc.
                />

                {/* Custom Checkbox Box */}
                <div className="w-5 h-5 bg-slate-50 border border-slate-300 rounded-sm peer-checked:bg-[#0a6847] peer-checked:border-[#0a6847] transition-all group-hover:border-[#0a6847]/50" />

                {/* Checkmark Icon */}
                <div className="absolute text-white scale-0 peer-checked:scale-100 transition-transform pointer-events-none">
                    <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>
            </div>

            {/* Label Text - Now handles Strings and JSX */}
            {label && (
                <div className="text-slate-700 text-sm leading-tight mt-0.5">
                    {label}
                </div>
            )}
        </label>
    );
};

export default Checkbox;