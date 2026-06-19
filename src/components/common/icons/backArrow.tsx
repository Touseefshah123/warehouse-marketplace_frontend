// components/ui/BackArrow.tsx
"use client";

import React from "react";
import { ArrowLeft } from "lucide-react";

interface BackArrowProps {
  onClick?: () => void;
  className?: string;
}

const BackArrow = ({ onClick, className }: BackArrowProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`cursor-pointer p-2 ${className ?? ""}`}
    >
      <ArrowLeft size={16} strokeWidth={2} color="#006747" />
    </button>
  );
};

export default BackArrow;
