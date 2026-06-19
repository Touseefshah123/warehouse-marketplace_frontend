import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import StyledDivider from "@/components/common/StyledDivider";
import { acceptBookingContractRequestApi, declineBookingContractRequestApi } from "@/api/seller(warehouse)/dashboard.api";
import type { ApiError } from "@/api/api-error";
import { toast } from "sonner";
import EmptyState from "@/components/use-case/global/EmptyState";
import { formatDate } from "@/lib/helpers/format";

// ─── Column widths (tables.md Rule 9) ──────────────────────────────────────────

const columnWidths = {
  customer: "w-48",
  location: "w-40",
  type: "w-32",
  pallets: "w-32",
  date: "w-32",
  actions: "w-40",
};

type BookingRequestsData = {
  id: string;
  customerName: string;
  location: string;
  storageType: string;
  numberOfPallets: number;
  startDate: string;
  endDate: string;
  status: string;
  createdAt: string;
}

interface Table_BookingRequestsProps {
  bookingRequestsData: BookingRequestsData[];
  isLoading: boolean;
  error: ApiError | null;
  refetch: () => void;
  page: number;
  setPage: (page: number) => void;
}

const TableSkeleton = () => {
  return (
    <tbody className="text-sm text-slate-600">
      {Array.from({ length: 5 }).map((_, index) => (
        <tr key={index} className="border-b border-slate-50">
          <td className="py-2.5">
            <div className="h-4 w-32 bg-slate-200 rounded animate-pulse" />
          </td>
          <td className="py-2.5 text-center">
            <div className="h-4 w-24 bg-slate-200 rounded animate-pulse mx-auto" />
          </td>
          <td className="py-2.5 text-center">
            <div className="h-4 w-16 bg-slate-200 rounded animate-pulse mx-auto" />
          </td>
          <td className="py-2.5 text-center">
            <div className="h-4 w-16 bg-slate-200 rounded animate-pulse mx-auto" />
          </td>
          <td className="py-2.5 text-center">
            <div className="h-4 w-20 bg-slate-200 rounded animate-pulse mx-auto" />
          </td>
          <td className="py-2.5 text-center">
            <div className="h-4 w-20 bg-slate-200 rounded animate-pulse mx-auto" />
          </td>
          <td className="py-2.5 text-center">
            <div className="flex items-center justify-center gap-2">
              <div className="h-7 w-16 bg-slate-200 rounded animate-pulse" />
              <div className="h-7 w-16 bg-slate-200 rounded animate-pulse" />
            </div>
          </td>
        </tr>
      ))}
    </tbody>
  );
};

const Table_BookingRequests = ({
  bookingRequestsData,
  isLoading,
  error,
  refetch,
  page,
  setPage
}: Table_BookingRequestsProps) => {

  const handleAccept = async (id: string) => {
    // handle accept
    try {
      const response = await acceptBookingContractRequestApi({ bookingId: id });
      toast.success(response.message);
      refetch();
    } catch (error) {
      toast.error((error as ApiError).message || "Failed to accept booking request");
    }
  }

  const handleDecline = async (id: string) => {
    // handle decline
    try {
      const response = await declineBookingContractRequestApi({ bookingId: id });
      toast.success(response.message);
      refetch();
    } catch (error) {
      toast.error((error as ApiError).message || "Failed to decline booking request");
    }
  }

  return (
    <div className="w-full overflow-hidden">
      {/* Header with Title and Pagination */}
      <div className="flex justify-between items-center pb-4">
        <h2 className="text-xl font-bold text-slate-900">Booking Requests</h2>
        <div className="flex items-center gap-4 text-[#0a6847]">
          <Calendar
            size={20}
            className="cursor-pointer hover:opacity-70 transition-opacity"
          />
          <div className="flex items-center gap-3">
            <ChevronLeft
              size={20}
              className={`cursor-pointer hover:opacity-70 transition-opacity ${page === 1 ? "opacity-50 pointer-events-none" : ""}`}
              onClick={() => setPage(page > 1 ? page - 1 : 1)}
            />
            <span className="text-sm font-medium tabular-nums">{page}</span>
            <ChevronRight
              size={20}
              className="cursor-pointer hover:opacity-70 transition-opacity"
              onClick={() => setPage(page + 1)}
            />
          </div>
        </div>
      </div>
      <StyledDivider />

      {/* Table Content */}
      <div className="overflow-x-auto mt-4">
        <table className="w-full text-left border-collapse min-w-[760px]">
          <thead>
            <tr className="text-[#0a6847] text-sm font-medium border-b text-center border-slate-100">
              <th className={`pb-4 pt-2 pl-2 text-start ${columnWidths.customer}`}>Customer name</th>
              <th className={`pb-4 pt-2 ${columnWidths.location}`}>Location</th>
              <th className={`pb-4 pt-2 ${columnWidths.type}`}>Type</th>
              <th className={`pb-4 pt-2 ${columnWidths.pallets}`}>Pallets Requested</th>
              <th className={`pb-4 pt-2 ${columnWidths.date}`}>Start Date</th>
              <th className={`pb-4 pt-2 ${columnWidths.date}`}>End Date</th>
              <th className={`pb-4 pt-2 ${columnWidths.actions}`}>Actions</th>
            </tr>
          </thead>
          {isLoading && <TableSkeleton />}
          {/* {error && <tr><td colSpan={7} className="py-5 text-center text-red-800 opacity-70">Error loading data</td></tr>} */}

          <tbody className="text-sm text-slate-600">
            {error && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">
                  <EmptyState
                    title="Error fetching bookings"
                    description={error?.message}
                    ctaLabel="Try Again"
                    onCtaClick={() => refetch()}
                  />
                </td>
              </tr>
            )}
            {(bookingRequestsData?.length === 0 && !isLoading && !error) &&
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-sm text-slate-400">
                  <EmptyState
                    title="No booking requests yet"
                    description="You don't have any booking requests yet."
                    ctaLabel="Try Again"
                    onCtaClick={() => refetch()}
                  />
                </td>
              </tr>}

            {bookingRequestsData?.map((request, index) => (
              <tr
                key={index}
                className="border-b text-center border-slate-50 hover:bg-slate-100 transition-colors"
              >
                <td className="py-2.5 pl-2 text-start">
                  <span className="block max-w-[11rem] truncate" title={request.customerName}>
                    {request.customerName || "—"}
                  </span>
                </td>
                <td className="py-2.5">
                  <span className="block max-w-[9rem] truncate mx-auto" title={request.location}>
                    {request.location || "—"}
                  </span>
                </td>
                <td className="py-2.5">
                  <span className="block max-w-[7rem] truncate mx-auto" title={request.storageType}>
                    {request.storageType || "—"}
                  </span>
                </td>
                <td className="py-2.5">{request.numberOfPallets}</td>
                <td className="py-2.5 whitespace-nowrap">{formatDate(request.startDate)}</td>
                <td className="py-2.5 whitespace-nowrap">{formatDate(request.endDate)}</td>
                <td className="py-2.5 place-items-center">
                  {/* Action Buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleAccept(request.id)}
                      className="px-4 py-1.5 bg-[#0a6847] text-white rounded cursor-pointer font-bold text-xs hover:bg-[#085a35] transition-colors">
                      Accept
                    </button>
                    <button
                      onClick={() => handleDecline(request.id)}
                      className="px-4 py-1.5 bg-[#dc2626] text-white rounded cursor-pointer font-bold text-xs hover:bg-[#b91c1c] transition-colors">
                      Decline
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table_BookingRequests;
