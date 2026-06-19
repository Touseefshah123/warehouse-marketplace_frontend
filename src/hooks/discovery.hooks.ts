import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { ApiError } from "@/api/api-error";
import { getPublishedListingsApi } from "@/api/discovery/search.api";
import type {
    GetPublishedListingsParams,
    GetPublishedListingsResponse,
} from "@/api/discovery/search.api";
import { getPublishedListingByIdApi } from "@/api/seller(warehouse)/listing.api";
import type { PublishedListing } from "@/api/seller(warehouse)/listing.api";

// ─── Query keys ───────────────────────────────────────────────────────────────

export const discoveryKeys = {
    all: ["discovery"] as const,
    lists: () => [...discoveryKeys.all, "list"] as const,
    list: (params: GetPublishedListingsParams) =>
        [...discoveryKeys.lists(), params] as const,
    details: () => [...discoveryKeys.all, "detail"] as const,
    detail: (id: string) => [...discoveryKeys.details(), id] as const,
};

// ─── Reads ────────────────────────────────────────────────────────────────────

export const usePublishedListings = (params: GetPublishedListingsParams = {}) =>
    useQuery<GetPublishedListingsResponse, ApiError>({
        queryKey: discoveryKeys.list(params),
        queryFn: () => getPublishedListingsApi(params),
        placeholderData: keepPreviousData,
    });

export const usePublishedListing = (id: string) =>
    useQuery<PublishedListing, ApiError>({
        queryKey: discoveryKeys.detail(id),
        queryFn: () => getPublishedListingByIdApi(id),
        enabled: Boolean(id),
    });
