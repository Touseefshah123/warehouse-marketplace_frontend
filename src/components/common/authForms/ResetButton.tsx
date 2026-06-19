"use client";

import { Button } from "@/components/ui/button";

interface ResetButtonProps {
  text?: string;
  onClick?: () => void;
  disabled?: boolean;
}

const ResetButton = ({ text, onClick, disabled = false }: ResetButtonProps) => {
  return (
    <Button
      onClick={onClick}
      className="
        w-full
        h-10
        rounded-[10px]
        px-6
        bg-[#006747]
        text-white
        text-[14px]
        font-medium
      disabled:opacity-100   
      cursor-pointer

      "
    >
      {text}
    </Button>
  );
};

export default ResetButton;
