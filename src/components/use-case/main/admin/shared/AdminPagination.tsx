"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { AdminPaginationArrowsProps } from "../types";

export function AdminPaginationArrows({
  page,
  totalPages,
  onChange,
}: AdminPaginationArrowsProps) {
  return (
    <div className="flex items-center gap-2 text-[#006747]">
      <ChevronLeft
        size={20}
        onClick={() => page > 1 && onChange(page - 1)}
        className={`transition-opacity ${
          page === 1
            ? "opacity-30 pointer-events-none"
            : "cursor-pointer hover:opacity-70"
        }`}
      />
      <span className="text-sm font-medium tabular-nums">
        {page} / {totalPages}
      </span>
      <ChevronRight
        size={20}
        onClick={() => page < totalPages && onChange(page + 1)}
        className={`transition-opacity ${
          page >= totalPages
            ? "opacity-30 pointer-events-none"
            : "cursor-pointer hover:opacity-70"
        }`}
      />
    </div>
  );
}
