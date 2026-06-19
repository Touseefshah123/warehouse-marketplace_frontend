"use client";
import StyledDivider from "@/components/common/StyledDivider";
import { Calendar, ChevronLeft, ChevronRight, X } from "lucide-react";
import { BuyerDashboard, BuyerDashboardMeta } from "@/api/buyer/dashboard.api";
import { useRef, useState, useEffect } from "react";
import StatusBadge, {
  StatusConfigMap,
} from "@/components/common/badges/StatusBadge";
import EmptyState from "@/components/use-case/global/EmptyState";
import { formatDate } from "@/lib/helpers/format";

const ACTIVE_BOOKING_STATUS_CONFIG: StatusConfigMap = {
  ACTIVE: { className: "bg-green-100 text-green-700", label: "Active" },
  ENDING_SOON: {
    className: "bg-orange-100 text-orange-700",
    label: "Ending Soon",
  },
  INACTIVE: { className: "bg-slate-100 text-slate-500", label: "Inactive" },
};

const columnWidths = {
  warehouse: "w-56",
  storageType: "w-28",
  pallets: "w-24",
  bookingPeriod: "w-52",
  status: "w-28",
};

const TH = ({
  children,
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) => (
  <th
    className={`px-4 py-3 text-left text-sm font-semibold text-[#0a6847] whitespace-nowrap ${className}`}
  >
    {children}
  </th>
);

const TD = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <td className={`px-4 py-4 text-sm text-slate-700 ${className}`}>
    {children}
  </td>
);

const TableSkeleton = ({ rows }: { rows: number }) => (
  <tbody className="divide-y divide-slate-100">
    {Array.from({ length: rows }).map((_, i) => (
      <tr key={i}>
        <td className="px-4 py-4">
          <div className="h-4 bg-slate-200 rounded animate-pulse w-40" />
          <div className="h-3 bg-slate-100 rounded animate-pulse w-28 mt-1.5" />
        </td>
        <td className="px-4 py-4">
          <div className="h-4 bg-slate-200 rounded animate-pulse w-16" />
        </td>
        <td className="px-4 py-4">
          <div className="h-4 bg-slate-200 rounded animate-pulse w-12" />
        </td>
        <td className="px-4 py-4">
          <div className="h-4 bg-slate-200 rounded animate-pulse w-44" />
        </td>
        <td className="px-4 py-4">
          <div className="h-6 bg-slate-200 rounded-full animate-pulse w-20" />
        </td>
      </tr>
    ))}
  </tbody>
);

interface TableActiveBookingsProps {
  bookings: BuyerDashboard[];
  meta: BuyerDashboardMeta | null;
  loading: boolean;
  page: number;
  startDate: string;
  endDate: string;
  onPageChange: (p: number) => void;
  onStartDateChange: (d: string) => void;
  onEndDateChange: (d: string) => void;
}

const Table_ActiveBookings = ({
  bookings,
  meta,
  loading,
  page,
  startDate,
  endDate,
  onPageChange,
  onStartDateChange,
  onEndDateChange,
}: TableActiveBookingsProps) => {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const datePickerRef = useRef<HTMLDivElement>(null);
  const totalPages = meta?.totalPages ?? 1;
  const isLastPage = page >= totalPages;
  const hasDateFilter = Boolean(startDate || endDate);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (datePickerRef.current && !datePickerRef.current.contains(e.target as Node)) {
        setShowDatePicker(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const clearFilters = () => {
    onStartDateChange("");
    onEndDateChange("");
    onPageChange(1);
  };

  const visibleBookings = bookings.filter(
    (row) => row.displayStatus !== "PENDING",
  );

  return (
    <div className="rounded-2xl border border-slate-200 shadow-sm overflow-hidden bg-white">
      <div className="px-6 py-5">
        <div className="flex flex-row items-center justify-between mb-2.5">
          <h3 className="text-xl font-bold text-gray-900">Active Bookings</h3>
          <div className="flex items-center gap-3 text-[#0a6847]">
            {/* Date range filter */}
            <div ref={datePickerRef} className="relative">
              <button
                onClick={() => setShowDatePicker((v) => !v)}
                title="Filter by booking period"
                className={`relative p-1 rounded transition-colors ${showDatePicker ? "text-[#0a6847]" : "hover:opacity-70"}`}
              >
                <Calendar size={18} />
                {hasDateFilter && (
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#0a6847] rounded-full" />
                )}
              </button>

              {showDatePicker && (
                <div className="absolute right-0 top-8 z-20 bg-white border border-slate-200 rounded-xl shadow-lg p-4 w-64 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-700">Filter by Booking Period</span>
                    {hasDateFilter && (
                      <button
                        onClick={clearFilters}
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
                        value={startDate}
                        onChange={(e) => { onStartDateChange(e.target.value); onPageChange(1); }}
                        className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0a6847]/30 focus:border-[#0a6847] w-full"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-medium text-slate-500">To</label>
                      <input
                        type="date"
                        value={endDate}
                        min={startDate || undefined}
                        onChange={(e) => { onEndDateChange(e.target.value); onPageChange(1); }}
                        className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0a6847]/30 focus:border-[#0a6847] w-full"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Pagination */}
            <ChevronLeft
              size={20}
              className={`transition-opacity ${page === 1 ? "opacity-30 pointer-events-none" : "cursor-pointer hover:opacity-70"}`}
              onClick={() => onPageChange(page - 1)}
            />
            <span className="text-sm font-medium tabular-nums">
              {page} / {totalPages || 1}
            </span>
            <ChevronRight
              size={20}
              className={`transition-opacity ${isLastPage ? "opacity-30 pointer-events-none" : "cursor-pointer hover:opacity-70"}`}
              onClick={() => onPageChange(page + 1)}
            />
          </div>
        </div>
        <StyledDivider />
      </div>

      <div className="overflow-x-auto px-6 pb-6">
        <table className="w-full min-w-[600px]">
          <thead className="border-b border-slate-100 bg-white">
            <tr>
              <TH className={columnWidths.warehouse}>Warehouse</TH>
              <TH className={columnWidths.storageType}>Type</TH>
              <TH className={columnWidths.pallets}>Pallets</TH>
              <TH className={columnWidths.bookingPeriod}>Booking Period</TH>
              <TH className={columnWidths.status}>Status</TH>
            </tr>
          </thead>
          {loading && <TableSkeleton rows={5} />}
          {!loading && (
            <tbody className="divide-y divide-slate-100">
              {visibleBookings.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10">
                    <EmptyState
                      variant={hasDateFilter ? "search-empty" : "no-bookings"}
                      title={
                        hasDateFilter
                          ? "No bookings for this period"
                          : "No active bookings"
                      }
                      description={
                        hasDateFilter
                          ? "Try adjusting the date filter or clear it."
                          : "Your active storage contracts will appear here."
                      }
                      ctaLabel={hasDateFilter ? "Clear Filters" : undefined}
                      onCtaClick={hasDateFilter ? clearFilters : undefined}
                    />
                  </td>
                </tr>
              ) : (
                visibleBookings.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <TD className={columnWidths.warehouse}>
                      <span
                        title={row.warehouseName || row.warehouseLocation}
                        className="block font-medium text-slate-800 truncate max-w-[13rem]"
                      >
                        {row.warehouseName || "—"}
                      </span>
                      <span
                        title={row.warehouseLocation}
                        className="block text-xs text-slate-400 truncate max-w-[13rem] mt-0.5"
                      >
                        {row.warehouseLocation}
                      </span>
                    </TD>
                    <TD className={columnWidths.storageType}>
                      {row.storageType || "—"}
                    </TD>
                    <TD className={columnWidths.pallets}>
                      {row.numberOfPallets ?? "—"}
                    </TD>
                    <TD
                      className={`${columnWidths.bookingPeriod} whitespace-nowrap`}
                    >
                      {formatDate(row.startDate)}
                      <span className="text-slate-400 mx-1.5">→</span>
                      {formatDate(row.endDate)}
                    </TD>
                    <TD className={columnWidths.status}>
                      <StatusBadge
                        status={row.displayStatus}
                        config={ACTIVE_BOOKING_STATUS_CONFIG}
                      />
                    </TD>
                  </tr>
                ))
              )}
            </tbody>
          )}
        </table>
      </div>
    </div>
  );
};

export default Table_ActiveBookings;
