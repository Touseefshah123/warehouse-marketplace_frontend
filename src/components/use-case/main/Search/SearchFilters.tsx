"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";

interface SearchFiltersProps {
  initialParams: { [key: string]: string | string[] | undefined };
}

export default function SearchFilters({ initialParams }: SearchFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showAdvanced, setShowAdvanced] = useState(false);

  const [filters, setFilters] = useState({
    storageType: (initialParams.storageType as string) || "",
    capacity: (initialParams.capacity as string) || "",
    duration: (initialParams.duration as string) || "",
    location: (initialParams.location as string) || "",
  });

  const storageTypes = ["Cold Storage", "Dry Storage", "Hazmat", "Open Yard"];
  const capacities = [
    "< 1000 sqm",
    "1000-5000 sqm",
    "5000-10000 sqm",
    "> 10000 sqm",
  ];
  const durations = ["Daily", "Weekly", "Monthly", "Yearly"];

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);

    // Build query string
    const params = new URLSearchParams();
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });

    router.push(`/search?${params.toString()}`, { scroll: false });
  };

  const clearFilters = () => {
    setFilters({
      storageType: "",
      capacity: "",
      duration: "",
      location: "",
    });
    router.push("/search", { scroll: false });
  };

  const hasActiveFilters = Object.values(filters).some((v) => v);

  return (
    <div className="space-y-4">
      {/* Main Search Bar */}
      <div className="flex gap-3 items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search by location, city, or region..."
            value={filters.location}
            onChange={(e) => handleFilterChange("location", e.target.value)}
            className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-[#0a6847] focus:outline-none focus:ring-2 focus:ring-[#0a6847]/20 transition-all"
          />
        </div>

        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
            showAdvanced || hasActiveFilters ?
              "bg-[#0a6847] text-white"
            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
          }`}
        >
          <SlidersHorizontal className="w-5 h-5" />
          <span className="hidden sm:inline">Filters</span>
          {hasActiveFilters && (
            <span className="bg-white text-[#0a6847] text-xs font-bold px-2 py-0.5 rounded-full">
              {Object.values(filters).filter(Boolean).length}
            </span>
          )}
        </button>

        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="p-3 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-all"
            title="Clear all filters"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-xl border-2 border-slate-200 animate-slide-down">
          {/* Storage Type */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Storage Type
            </label>
            <select
              value={filters.storageType}
              onChange={(e) =>
                handleFilterChange("storageType", e.target.value)
              }
              className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-[#0a6847] focus:outline-none focus:ring-2 focus:ring-[#0a6847]/20 transition-all bg-white"
            >
              <option value="">All Types</option>
              {storageTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* Capacity */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Capacity
            </label>
            <select
              value={filters.capacity}
              onChange={(e) => handleFilterChange("capacity", e.target.value)}
              className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-[#0a6847] focus:outline-none focus:ring-2 focus:ring-[#0a6847]/20 transition-all bg-white"
            >
              <option value="">Any Size</option>
              {capacities.map((cap) => (
                <option key={cap} value={cap}>
                  {cap}
                </option>
              ))}
            </select>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Duration
            </label>
            <select
              value={filters.duration}
              onChange={(e) => handleFilterChange("duration", e.target.value)}
              className="w-full px-4 py-2 border-2 border-slate-200 rounded-lg focus:border-[#0a6847] focus:outline-none focus:ring-2 focus:ring-[#0a6847]/20 transition-all bg-white"
            >
              <option value="">Any Duration</option>
              {durations.map((dur) => (
                <option key={dur} value={dur}>
                  {dur}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-down {
          animation: slide-down 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
