"use client";

import Image from "next/image";
import { useRef, useEffect, useState } from "react";
import { X } from "lucide-react";
import type { AdminDateRangePickerProps } from "../types";

export function AdminDateRangePicker({
  fromDate,
  toDate,
  onFromChange,
  onToChange,
  onClear,
}: AdminDateRangePickerProps) {
  const [showPicker, setShowPicker] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);
  const hasFilter = Boolean(fromDate || toDate);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node))
        setShowPicker(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={pickerRef} className="relative">
      <button
        onClick={() => setShowPicker((v) => !v)}
        className="relative p-1 rounded hover:opacity-70 transition-colors text-[#006747]"
        title="Filter by date range"
      >
        <Image
          src="/admin/calendar-days (1).png"
          alt="calendar"
          width={18}
          height={18}
        />
        {hasFilter && (
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#006747] rounded-full" />
        )}
      </button>

      {showPicker && (
        <div className="absolute right-0 top-8 z-50 bg-white border border-slate-200 rounded-xl shadow-lg p-4 w-64 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">
              Filter by period
            </span>
            {hasFilter && (
              <button
                onClick={() => {
                  onClear();
                  setShowPicker(false);
                }}
                className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={12} /> Clear
              </button>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-500">From</label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => onFromChange(e.target.value)}
                className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#006747]/30 focus:border-[#006747] w-full cursor-pointer"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-slate-500">To</label>
              <input
                type="date"
                value={toDate}
                min={fromDate || undefined}
                onChange={(e) => onToChange(e.target.value)}
                className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#006747]/30 focus:border-[#006747] w-full cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
