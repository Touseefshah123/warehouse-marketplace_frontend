import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { ApiError } from "@/api/api-error";
import { getBookingRequestsForSellerApi } from "@/api/seller(warehouse)/dashboard.api";
import type {
    BookingRequestsForSellerApiParams,
    BookingRequestsForSellerApiResponse,
} from "@/api/seller(warehouse)/dashboard.api";

// ─── Query keys ───────────────────────────────────────────────────────────────

export const sellerDashboardKeys = {
    all: ["seller-dashboard"] as const,
    bookingRequests: () => [...sellerDashboardKeys.all, "booking-requests"] as const,
    bookingRequestList: (params: BookingRequestsForSellerApiParams) =>
        [...sellerDashboardKeys.bookingRequests(), params] as const,
};

// ─── Reads ────────────────────────────────────────────────────────────────────

export const useSellerBookingRequests = (
    params: BookingRequestsForSellerApiParams = {},
) =>
    useQuery<BookingRequestsForSellerApiResponse, ApiError>({
        queryKey: sellerDashboardKeys.bookingRequestList(params),
        queryFn: () => getBookingRequestsForSellerApi(params),
        placeholderData: keepPreviousData,
    });
