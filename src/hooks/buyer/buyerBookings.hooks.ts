import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { ApiError } from "@/api/api-error";
import {
    fetchBookingActivityTimelineApi,
    fetchBuyerBookingDetailApi,
    fetchBuyerBookingsApi,
} from "@/api/buyer/booking.api";
import type {
    BookingTimelineEvent,
    BuyerBookingDetail,
    FetchBuyerBookingsParams,
    FetchBuyerBookingsResponse,
} from "@/api/buyer/booking.api";

// ─── Query keys (api-integration.md Rule 3) ────────────────────────────────────

export const buyerBookingKeys = {
    all: ["buyer-bookings"] as const,
    lists: () => [...buyerBookingKeys.all, "list"] as const,
    list: (params: FetchBuyerBookingsParams) =>
        [...buyerBookingKeys.lists(), params] as const,
    details: () => [...buyerBookingKeys.all, "detail"] as const,
    detail: (id: string) => [...buyerBookingKeys.details(), id] as const,
    timelines: () => [...buyerBookingKeys.all, "timeline"] as const,
    timeline: (id: string) => [...buyerBookingKeys.timelines(), id] as const,
};

// ─── Reads ─────────────────────────────────────────────────────────────────────

export const useBuyerBookings = (params: FetchBuyerBookingsParams = {}) =>
    useQuery<FetchBuyerBookingsResponse, ApiError>({
        queryKey: buyerBookingKeys.list(params),
        // Preserve the legacy hook's page size default.
        queryFn: () => fetchBuyerBookingsApi({ limit: 10, ...params }),
        placeholderData: keepPreviousData,
    });

export const useBuyerBookingDetail = (id: string) =>
    useQuery<BuyerBookingDetail, ApiError>({
        queryKey: buyerBookingKeys.detail(id),
        queryFn: () => fetchBuyerBookingDetailApi(id),
        enabled: Boolean(id),
    });

export const useBuyerBookingTimeline = (id: string) =>
    useQuery<BookingTimelineEvent[], ApiError>({
        queryKey: buyerBookingKeys.timeline(id),
        queryFn: () => fetchBookingActivityTimelineApi(id),
        enabled: Boolean(id),
    });
