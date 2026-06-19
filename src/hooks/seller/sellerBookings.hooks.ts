import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { ApiError } from "@/api/api-error";
import {
    getSellerBookingBillingOverviewApi,
    getSellerBookingContractActivityTimelineApi,
    getSellerBookingContractsApi,
    getSellerBookingContractDetailsApi,
} from "@/api/seller(warehouse)/booking.api";
import type {
    FetchSellerBookingContractsParams,
    FetchSellerBookingContractsResponse,
    SellerBookingBillingOverviewResponse,
    SellerBookingContractActivityTimelineResponse,
    SellerBookingContractDetailResponse,
} from "@/api/seller(warehouse)/booking.api";

// ─── Query keys ───────────────────────────────────────────────────────────────

export const sellerBookingKeys = {
    all: ["seller-bookings"] as const,
    lists: () => [...sellerBookingKeys.all, "list"] as const,
    list: (params: FetchSellerBookingContractsParams) =>
        [...sellerBookingKeys.lists(), params] as const,
    details: () => [...sellerBookingKeys.all, "detail"] as const,
    detail: (id: string) => [...sellerBookingKeys.details(), id] as const,
    timelines: () => [...sellerBookingKeys.all, "timeline"] as const,
    timeline: (id: string) => [...sellerBookingKeys.timelines(), id] as const,
    billingOverviews: () => [...sellerBookingKeys.all, "billing-overview"] as const,
    billingOverview: (id: string) =>
        [...sellerBookingKeys.billingOverviews(), id] as const,
};

// ─── Reads ────────────────────────────────────────────────────────────────────

export const useSellerBookings = (params: FetchSellerBookingContractsParams = {}) =>
    useQuery<FetchSellerBookingContractsResponse, ApiError>({
        queryKey: sellerBookingKeys.list(params),
        queryFn: () => getSellerBookingContractsApi(params),
        placeholderData: keepPreviousData,
    });

export const useSellerBookingDetail = (id: string) =>
    useQuery<SellerBookingContractDetailResponse, ApiError>({
        queryKey: sellerBookingKeys.detail(id),
        queryFn: () => getSellerBookingContractDetailsApi(id),
        enabled: Boolean(id),
    });

export const useSellerBookingTimeline = (id: string) =>
    useQuery<SellerBookingContractActivityTimelineResponse[], ApiError>({
        queryKey: sellerBookingKeys.timeline(id),
        queryFn: () => getSellerBookingContractActivityTimelineApi(id),
        enabled: Boolean(id),
    });

export const useSellerBookingBillingOverview = (id: string) =>
    useQuery<SellerBookingBillingOverviewResponse, ApiError>({
        queryKey: sellerBookingKeys.billingOverview(id),
        queryFn: () => getSellerBookingBillingOverviewApi(id),
        enabled: Boolean(id),
    });
