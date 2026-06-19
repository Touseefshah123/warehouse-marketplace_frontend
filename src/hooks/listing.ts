import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { ApiError } from "@/api/api-error";
import {
  getSellerListingsApi,
  getSingleListingDetailsApi,
} from "@/api/seller(warehouse)/listing.api";
import type {
  GetSellerListingsParams,
  SellerListingDetail,
  SellerListingsResponse,
} from "@/api/seller(warehouse)/listing.api";

// ─── Query keys (api-integration.md Rule 3) ────────────────────────────────────

export const listingKeys = {
  all: ["seller-listings"] as const,
  lists: () => [...listingKeys.all, "list"] as const,
  list: (params: GetSellerListingsParams) =>
    [...listingKeys.lists(), params] as const,
  details: () => [...listingKeys.all, "detail"] as const,
  detail: (id: string) => [...listingKeys.details(), id] as const,
};

// ─── Reads ─────────────────────────────────────────────────────────────────────

export const useSellerListings = (params: GetSellerListingsParams = {}) =>
  useQuery<SellerListingsResponse, ApiError>({
    queryKey: listingKeys.list(params),
    queryFn: () => getSellerListingsApi(params),
    placeholderData: keepPreviousData,
  });

export const useSellerListing = (id: string) =>
  useQuery<SellerListingDetail, ApiError>({
    queryKey: listingKeys.detail(id),
    queryFn: () => getSingleListingDetailsApi(id),
    enabled: Boolean(id),
  });
