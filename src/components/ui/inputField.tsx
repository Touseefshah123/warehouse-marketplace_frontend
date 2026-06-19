"use client";

import TypographyComponent from "@/components/common/TypographyComponent";

interface Props {
  label: string;
  placeholder: string;
  value: string;
  width: string;
  onChange: (val: string) => void;
}

const InputField = ({ label, placeholder, value, width, onChange }: Props) => {
  return (
    <div className="flex flex-col gap-2" style={{ width }}>
      <TypographyComponent className="text-[14px] font-medium leading-[20px] text-[#006747]">
        {label}
      </TypographyComponent>

      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 px-3 rounded-md
                   bg-[#F4F7F6]
                   border border-[#DDDDDD]
                   text-[#1A2B23]
                   outline-none"
      />
    </div>
  );
};

export default InputField;
