"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AdminTableFilter } from "../shared/AdminTabeFilter";
import { AdminDateRangePicker } from "../shared/AdminDatePicker";
import { AdminFilterDropdown } from "../shared/AdminFilter";
import { AdminPaginationArrows } from "../shared/AdminPagination";
import { useAdminCustomer } from "@/hooks/admin/customer";
import type {
  Customer,
  CustomerType,
  CustomerVerification,
  CustomerStatus,
  CustomerStatusParam,
} from "@/api/admin/customer.api";
import TableSkeleton from "@/components/common/TableSkeleton";
import { EmptyState } from "@/components/use-case/global/EmptyState";

const LIMIT = 8;
const COLUMNS = 7;

// single source of truth for column sizing (tables.md Rule 9)
const TABLE_COLUMNS: { label: string; width: string }[] = [
  { label: "Name / Email", width: "w-64" },
  { label: "Type", width: "w-28" },
  { label: "Active Bookings", width: "w-32" },
  { label: "Active Shipments", width: "w-32" },
  { label: "Verification", width: "w-28" },
  { label: "Status", width: "w-28" },
  { label: "", width: "w-16" },
];

const TAB_TYPE_MAP: Record<string, CustomerType | undefined> = {
  all: undefined,
  individual: "INDIVIDUAL",
  business: "BUSINESS",
};

const TYPE_LABEL: Record<CustomerType, string> = {
  INDIVIDUAL: "Individual",
  BUSINESS: "Business",
};

const verificationStyle: Record<CustomerVerification, string> = {
  Verified: "text-[#006747]",
  Pending: "text-amber-500",
  Rejected: "text-red-500",
};
const statusStyle: Record<CustomerStatus, string> = {
  Active: "text-[#006747]",
  Inactive: "text-gray-400",
};

interface CustomerAdminTableProps {
  initialTab?: "all" | "individual" | "business";
}

export const CustomerAdminTable = ({
  initialTab = "all",
}: CustomerAdminTableProps) => {
  const router = useRouter();
  const [tab, setTab] = useState<string>(initialTab);
  const [verification, setVerification] = useState("");
  const [status, setStatus] = useState<CustomerStatusParam | "">("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(1);

  const { data, isFetching, isError, error, refetch } = useAdminCustomer({
    page,
    limit: LIMIT,
    type: TAB_TYPE_MAP[tab],
    // backend maps verified=true → "Verified", verified=false → "Pending"
    verified:
      verification === "verified"
        ? "true"
        : verification === "pending"
          ? "false"
          : undefined,
    startDate: fromDate || undefined,
    endDate: toDate || undefined,
    status: status || undefined,
  });

  const customers = data?.data.customers ?? [];

  const totalPages = data ? Math.max(1, Math.ceil(data.meta.total / LIMIT)) : 1;
  const hasFilters = Boolean(verification || status || fromDate || toDate);

  const clearDates = () => {
    setFromDate("");
    setToDate("");
    setPage(1);
  };

  const clearAllFilters = () => {
    setVerification("");
    setStatus("");
    setFromDate("");
    setToDate("");
    setPage(1);
  };

  return (
    <div
      className="bg-white rounded-xl"
      style={{ boxShadow: "0px 1px 3px 0px #0000001A" }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-3 py-3">
        <div className="flex items-center gap-2 flex-wrap min-w-0">
          <AdminTableFilter
            tabs={[
              { label: "All", value: "all" },
              { label: "Individual", value: "individual" },
              { label: "Business", value: "business" },
            ]}
            active={tab}
            onChange={(v) => {
              setTab(v);
              setPage(1);
            }}
          />
          <AdminFilterDropdown
            placeholder="Verification"
            option={[
              { label: "Verified", value: "verified" },
              { label: "Pending", value: "pending" },
            ]}
            value={verification}
            onChange={(v) => {
              setVerification(v);
              setPage(1);
            }}
          />
          <AdminFilterDropdown
            placeholder="Status"
            option={[
              { label: "Active", value: "ACTIVE" },
              { label: "Inactive", value: "INACTIVE" },
            ]}
            value={status}
            onChange={(v) => {
              setStatus(v as CustomerStatusParam | "");
              setPage(1);
            }}
          />
          {hasFilters && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="text-[13px] font-medium text-[#006747] hover:underline px-1"
            >
              Clear all
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
          <AdminDateRangePicker
            fromDate={fromDate}
            toDate={toDate}
            onFromChange={(v) => {
              setFromDate(v);
              setPage(1);
            }}
            onToChange={(v) => {
              setToDate(v);
              setPage(1);
            }}
            onClear={clearDates}
          />
          <AdminPaginationArrows
            page={page}
            totalPages={totalPages}
            onChange={setPage}
          />
        </div>
      </div>
      <div className="relative overflow-x-auto rounded-b-xl">
        <table className="w-full min-w-[860px]">
          <thead>
            <tr className="border-b border-[#DDDDDD] bg-white h-[40px]">
              {TABLE_COLUMNS.map((col, i) => (
                <th
                  key={col.label || i}
                  className={`text-left px-2 text-[14px] font-medium leading-[20px] text-[#006747] ${col.width}`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          {isFetching ? (
            <TableSkeleton columns={COLUMNS} rows={LIMIT} />
          ) : (
            <tbody className="divide-y divide-[#DDDDDD]">
              {isError ? (
                <tr>
                  <td colSpan={COLUMNS}>
                    <EmptyState
                      variant="error-empty"
                      title="Couldn't load customers"
                      description={
                        error?.message ??
                        "Something went wrong while loading customers."
                      }
                      ctaLabel="Retry"
                      onCtaClick={() => refetch()}
                    />
                  </td>
                </tr>
              ) : customers.length === 0 ? (
                <tr>
                  <td colSpan={COLUMNS}>
                    <EmptyState
                      title="No customers found"
                      description={
                        hasFilters
                          ? "No customers match the current filters."
                          : "There are no customers to display yet."
                      }
                      ctaLabel={hasFilters ? "Clear Filters" : undefined}
                      onCtaClick={hasFilters ? clearAllFilters : undefined}
                    />
                  </td>
                </tr>
              ) : (
                customers.map((row: Customer) => (
                  <tr
                    key={row.id}
                    onClick={() => router.push(`/admin/customers/${row.id}`)}
                    className="h-[56px] hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <td className="px-2 py-[14px] max-w-[220px]">
                      <p
                        className="text-[14px] font-medium leading-[20px] text-[#1A2B23] truncate"
                        title={row.name}
                      >
                        {row.name}
                      </p>
                      <p
                        className="text-xs text-gray-400 truncate"
                        title={row.email}
                      >
                        {row.email}
                      </p>
                    </td>
                    <td className="px-2 py-[14px] text-[14px] leading-[20px] text-[#1A2B23]">
                      {TYPE_LABEL[row.type] ?? row.type}
                    </td>
                    <td className="px-2 py-[14px] text-[14px] leading-[20px] text-[#1A2B23]">
                      {row.activeBookings}
                    </td>
                    <td className="px-2 py-[14px] text-[14px] leading-[20px] text-[#1A2B23]">
                      {row.activeShipments}
                    </td>
                    <td
                      className={`px-2 py-[14px] text-[14px] leading-[20px] font-medium ${verificationStyle[row.verification]}`}
                    >
                      {row.verification}
                    </td>
                    <td
                      className={`px-2 py-[14px] text-[14px] leading-[20px] font-medium ${statusStyle[row.status]}`}
                    >
                      {row.status}
                    </td>
                    <td className="px-2 py-[14px] text-right">
                      <img
                        src="/admin/arrow.svg"
                        alt=""
                        width={40}
                        height={48}
                        className="ml-auto"
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          )}
        </table>
      </div>

      {data && !isError && (
        <div className="flex items-center justify-between px-3 py-2.5 border-t border-[#EEEEEE] text-[13px] text-gray-500">
          <span>
            {data.meta.total === 0
              ? "Showing 0 of 0"
              : `Showing ${(page - 1) * LIMIT + 1}–${Math.min(
                  page * LIMIT,
                  data.meta.total,
                )} of ${data.meta.total}`}
          </span>
          <span>
            Page {page} of {totalPages}
          </span>
        </div>
      )}
    </div>
  );
};
