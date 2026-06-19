"use client";

import TypographyComponent from "@/components/common/TypographyComponent";

interface InputProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
  maxWidth?: string; // optional max-width
  className?: string;
}

const Input = ({
  label,
  placeholder,
  value,
  onChange,
  maxWidth,
  className,
}: InputProps) => {
  return (
    <div
      className={`flex flex-col gap-2 w-full ${className || ""}`}
      style={{ maxWidth: maxWidth || "100%" }} // parent-controlled max width
    >
      <TypographyComponent className="text-[14px] font-medium leading-5 text-[#006747]">
        {label}
      </TypographyComponent>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 px-3 rounded-md w-full bg-[#F4F7F6] border border-[#DDDDDD] text-[#1A2B23] outline-none"
      />
    </div>
  );
};

export default Input;
