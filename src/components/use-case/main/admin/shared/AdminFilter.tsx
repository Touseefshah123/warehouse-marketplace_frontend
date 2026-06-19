import { ChevronDown } from "lucide-react";
import type { AdminFilterDropdownProps } from "../types";

export function AdminFilterDropdown({
  placeholder,
  option,
  value,
  onChange,
}: AdminFilterDropdownProps) {
  return (
    <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="
          appearance-none cursor-pointer
          h-[36px] w-[180px]
          pl-3 pr-8
          rounded-md
          border border-[#DDDDDD]
          bg-[#F4F7F6]
          text-sm text-[#1A2B23]
          focus:outline-none
          focus:ring-1
          focus:ring-[#006747]
          focus:border-[#006747]
        "
        >
          <option value="">{placeholder}</option>
          {option.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        {/* chevron icon */}
        <ChevronDown
          size={14}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1A2B23] pointer-events-none"
        />
    </div>
  );
}
