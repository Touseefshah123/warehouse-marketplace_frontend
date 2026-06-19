"use client";
import type { AdminTableFilterProps } from "../types";

export function AdminTableFilter({
  tabs,
  active,
  onChange,
}: AdminTableFilterProps) {
  return (
    <div className="flex items-center bg-[#F4F7F6] border border-[#DDDDDD] rounded-md p-1 gap-[6px] h-[36px] overflow-hidden flex-wrap">
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={`
            h-[28px] px-3 text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0
            ${
              active === tab.value
                ? "bg-[#006747] text-white"
                : "text-[#1A2B23] hover:text-[#006747]"
            }
          `}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
