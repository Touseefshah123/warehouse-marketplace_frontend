"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AdminDateRangePicker } from "../shared/AdminDatePicker";
import { AdminFilterDropdown } from "../shared/AdminFilter";
import { AdminPaginationArrows } from "../shared/AdminPagination";
import { AdminTableFilter } from "../shared/AdminTabeFilter";
import { useAdminVerifications } from "@/hooks/admin/verification";
import type { AdminVerificationParams, VerificationStatus, VerificationStatusParam, VerificationUser } from "@/api/admin/verification.api";
import TableSkeleton from "@/components/common/TableSkeleton";
import { EmptyState } from "@/components/use-case/global/EmptyState";
import { VERIFICATION_STATUS_LABEL } from "./shared/VerificationStatusBadge";
import { formatDate } from "@/lib/helpers/format";

const LIMIT = 8;
const COLUMNS = 5;

const TABLE_COLUMNS: { label: string; width: string }[] = [
  { label: "Name / Email", width: "w-64" },
  { label: "Role", width: "w-28" },
  { label: "Submitted Date", width: "w-36" },
  { label: "Status", width: "w-28" },
  { label: "", width: "w-16" },
];

const TABS = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Verified", value: "verified" },
  { label: "Rejected", value: "not-verified" },
];

const TAB_STATUS_MAP: Record<string, VerificationStatusParam | undefined> = {
  all: undefined,
  pending: "PENDING",
  verified: "VERIFIED",
  "not-verified": "NOT_VERIFIED",
};

const ROLE_LABEL: Record<string, string> = {
  BUYER: "Buyer",
  SELLER: "Seller",
  ADMIN: "Admin",
};

const statusStyle: Record<VerificationStatus, string> = {
  Verified: "text-[#006747]",
  Pending: "text-amber-500",
  "Not Verified": "text-red-500",
  Rejected: "text-red-500",
};

export const AdminVerificationTable = () => {
  const router = useRouter();
  const [tab, setTab] = useState("all");
  const [userType, setUserType] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(1);

  const { data, isFetching, isError, error, refetch } = useAdminVerifications({
    page,
    limit: LIMIT,
    status: TAB_STATUS_MAP[tab],
    userType: userType || undefined,
    startDate: fromDate || undefined,
    endDate: toDate || undefined,
  } as AdminVerificationParams);

  const users = data?.data.users ?? [];
  const totalPages = data ? Math.max(1, Math.ceil(data.meta.total / LIMIT)) : 1;
  const hasFilters = Boolean(userType || fromDate || toDate);

  const clearDates = () => {
    setFromDate("");
    setToDate("");
    setPage(1);
  };

  const clearAllFilters = () => {
    setUserType("");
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
        {/* Filters row */}
        <div className="flex items-center gap-2 flex-wrap min-w-0">
          <AdminTableFilter
            tabs={TABS}
            active={tab}
            onChange={(v) => {
              setTab(v);
              setPage(1);
            }}
          />
          <AdminFilterDropdown
            placeholder="User Type"
            option={[
              { label: "Individual", value: "INDIVIDUAL" },
              { label: "Business", value: "BUSINESS" },
              { label: "Seller", value: "SELLER" },
              { label: "Team Member", value: "TEAM_MEMBER" },
            ]}
            value={userType}
            onChange={(v) => {
              setUserType(v);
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
        {/* Date + pagination row */}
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
        <table className="w-full min-w-[700px]">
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
                      title="Couldn't load verifications"
                      description={
                        error?.message ??
                        "Something went wrong while loading verifications."
                      }
                      ctaLabel="Retry"
                      onCtaClick={() => refetch()}
                    />
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={COLUMNS}>
                    <EmptyState
                      title="No verifications found"
                      description={
                        hasFilters
                          ? "No verifications match the current filters."
                          : "There are no verifications to display yet."
                      }
                      ctaLabel={hasFilters ? "Clear Filters" : undefined}
                      onCtaClick={hasFilters ? clearAllFilters : undefined}
                    />
                  </td>
                </tr>
              ) : (
                users.map((row: VerificationUser) => (
                  <tr
                    key={row.id}
                    onClick={() =>
                      router.push(`/admin/verifications/${row.id}`)
                    }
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
                      {ROLE_LABEL[row.role] ?? row.role}
                    </td>
                    <td className="px-2 py-[14px] text-[14px] leading-[20px] text-[#1A2B23]">
                      {formatDate(row.submittedAt)}
                    </td>
                    <td
                      className={`px-2 py-[14px] text-[14px] leading-[20px] font-medium ${statusStyle[row.status]}`}
                    >
                      {VERIFICATION_STATUS_LABEL[row.status]}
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
