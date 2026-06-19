import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { ApiError } from "@/api/api-error";
import {
    fetchBookingDashboard,
    fetchInventoryOverview,
} from "@/api/buyer/dashboard.api";
import type {
    BookingDashboardPayload,
    BookingDashboardResponse,
    InventoryOverview,
} from "@/api/buyer/dashboard.api";

// ─── Query keys (api-integration.md Rule 3) ────────────────────────────────────

export const buyerDashboardKeys = {
    all: ["buyer-dashboard"] as const,
    bookingLists: () => [...buyerDashboardKeys.all, "bookings"] as const,
    bookingList: (params: Partial<BookingDashboardPayload>) =>
        [...buyerDashboardKeys.bookingLists(), params] as const,
    inventoryOverview: () =>
        [...buyerDashboardKeys.all, "inventory-overview"] as const,
};

// ─── Reads ─────────────────────────────────────────────────────────────────────

export const useBuyerDashboard = (
    params: Partial<BookingDashboardPayload> = {},
) =>
    useQuery<BookingDashboardResponse, ApiError>({
        queryKey: buyerDashboardKeys.bookingList(params),
        // Defaults applied at the boundary, preserving the legacy hook's behavior.
        queryFn: () =>
            fetchBookingDashboard({
                page: params.page ?? 1,
                limit: params.limit ?? 10,
                ...(params.status && { status: params.status }),
                ...(params.startDate && { startDate: params.startDate }),
                ...(params.endDate && { endDate: params.endDate }),
            }),
        placeholderData: keepPreviousData,
    });

export const useBuyerInventoryOverview = () =>
    useQuery<InventoryOverview, ApiError>({
        queryKey: buyerDashboardKeys.inventoryOverview(),
        queryFn: () => fetchInventoryOverview(),
    });
