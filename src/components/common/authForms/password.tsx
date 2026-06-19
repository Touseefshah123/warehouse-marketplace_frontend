"use client";

import TypographyComponent from "@/components/common/TypographyComponent";
import Image from "next/image";

import ImageComponent from "../ImageComponent";
import { Eye, EyeOff } from "lucide-react";

interface Props {
  label: string;
  placeholder: string;
  value: string;
  width?: string; // optional width
  maxWidth?: string;
  visible: boolean;
  onToggle: () => void;
  onChange: (val: string) => void;
}

const PasswordField = ({
  label,
  placeholder,
  value,
  width,
  visible,
  onToggle,
  onChange,
}: Props) => {
  return (
    <div className="flex flex-col gap-2" style={{ width }}>
      <TypographyComponent className="text-[14px] font-medium leading-[20px] text-[#006747]">
        {label}
      </TypographyComponent>

      <div
        className="flex items-center h-9 px-3 rounded-md
                   bg-[#F4F7F6]
                   border border-[#DDDDDD]"
      >
        <input
          type={visible ? "text" : "password"}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 bg-transparent outline-none
                     text-[#1A2B23] text-[14px] "
        />

        <button onClick={onToggle} className="text-primary">
          <Eye size={16} />
        </button>
      </div>
    </div>
  );
};

export default PasswordField;
