"use client";
import StyledDivider from "@/components/common/StyledDivider";
import TypographyComponent from "@/components/common/TypographyComponent";
import EmptyState from "@/components/use-case/global/EmptyState";
import { useInvoiceHistory } from "@/hooks/buyer/buyerFinance.hooks";
import { formatDate } from "@/lib/helpers/format";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

type Props = { invoiceId: string }; // ← renamed from bookingId to invoiceId

type Status = "PAID" | "PENDING" | "OVERDUE";

const STATUS_CONFIG: Record<Status, { label: string; className: string }> = {
  PAID: { label: "Paid", className: "bg-[#006747] text-[#F4F7F6]" },
  PENDING: { label: "Pending", className: "bg-[#F4A528] text-white" },
  OVERDUE: { label: "Overdue", className: "bg-red-500 text-white" },
};

const StatusBadge = ({ status }: { status: string }) => {
  const config = STATUS_CONFIG[status as Status] ?? {
    label: status,
    className: "bg-gray-400 text-white",
  };
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${config.className}`}
    >
      {config.label}
    </span>
  );
};

const fmtSAR = (amount: number) => `SAR ${amount.toLocaleString("en-SA")}`;

const COLUMNS = ["Period", "Amount", "Status"];

const InvoiceHistory = ({ invoiceId }: Props) => {
  const [page, setPage] = useState(1);
  const { data, isLoading, error } = useInvoiceHistory(invoiceId, page);
  const invoices = data?.invoices ?? [];
  const totalPages = data?.limit ? Math.ceil(data.total / data.limit) : 1;

  return (
    <div className="bg-white rounded-xl p-3 flex flex-col gap-3 shadow-[0px_1px_3px_0px_#0000001A]">
      <div>
        <div className="flex items-center justify-between">
          <TypographyComponent className="font-bold text-[#1A2B23]">
            Invoice History
          </TypographyComponent>
          <div className="flex items-center gap-2 text-[#006747]">
            <ChevronLeft
              size={18}
              className={
                page <= 1 ? "opacity-30 cursor-not-allowed" : "cursor-pointer"
              }
              onClick={() => page > 1 && setPage(page - 1)}
            />
            <span className="text-sm text-slate-500">
              {page} / {totalPages}
            </span>
            <ChevronRight
              size={18}
              className={
                page >= totalPages
                  ? "opacity-30 cursor-not-allowed"
                  : "cursor-pointer"
              }
              onClick={() => page < totalPages && setPage(page + 1)}
            />
          </div>
        </div>
        <StyledDivider />
      </div>

      {isLoading && (
        <div className="flex flex-col gap-2 py-2 min-w-[400px]">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex gap-2">
              {Array.from({ length: 3 }).map((__, j) => (
                <div key={j} className="flex-1 h-8 bg-slate-100 rounded animate-pulse" />
              ))}
            </div>
          ))}
        </div>
      )}
      {error && (
        <EmptyState
          variant="error-empty"
          title="Couldn't load invoice history"
          description={error.message ?? "Something went wrong while fetching invoices."}
        />
      )}

      {!isLoading && !error && (
        <div className="flex flex-col overflow-x-auto">
          <div className="flex border-b border-gray-200 min-w-[400px]">
            {COLUMNS.map((col) => (
              <div
                key={col}
                className="flex-1 h-10 flex items-center px-2 text-sm font-medium leading-5 text-[#006747]"
              >
                {col}
              </div>
            ))}
          </div>

          {invoices.length === 0 ? (
            <EmptyState
              title="No invoices yet"
              description="Paid invoices for this booking will appear here."
            />
          ) : (
            <div className="min-w-[400px]">
              {invoices.map((row, i) => (
                <div
                  key={i}
                  className="flex border-b border-gray-100 last:border-0 hover:bg-[#F4F7F6] transition-colors"
                >
                  <span className="flex-1 px-2 py-3 text-sm font-normal text-[#1A2B23]">
                    {formatDate(row.paidAt)}
                  </span>
                  <span className="flex-1 px-2 py-3 text-sm font-normal text-[#1A2B23]">
                    {fmtSAR(row.amount)}
                  </span>
                  <span className="flex-1 px-2 py-3">
                    <StatusBadge status={row.status} />
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default InvoiceHistory;
