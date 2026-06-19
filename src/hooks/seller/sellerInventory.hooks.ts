import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { ApiError } from "@/api/api-error";
import {
    getSellerInventoriesApi,
    getSellerInventoryDetailsApi,
} from "@/api/seller(warehouse)/inventory.api";
import type {
    GetSellerInventoryParams,
    SellerInventoryResponse,
    SellerInventoryDetailResponse,
} from "@/api/seller(warehouse)/inventory.api";

// ─── Query keys ───────────────────────────────────────────────────────────────

export const sellerInventoryKeys = {
    all: ["seller-inventories"] as const,
    lists: () => [...sellerInventoryKeys.all, "list"] as const,
    list: (params: GetSellerInventoryParams) =>
        [...sellerInventoryKeys.lists(), params] as const,
    details: () => [...sellerInventoryKeys.all, "detail"] as const,
    detail: (id: string) => [...sellerInventoryKeys.details(), id] as const,
};

// ─── Reads ────────────────────────────────────────────────────────────────────

export const useSellerInventories = (params: GetSellerInventoryParams = {}) =>
    useQuery<SellerInventoryResponse, ApiError>({
        queryKey: sellerInventoryKeys.list(params),
        queryFn: () => getSellerInventoriesApi(params),
        placeholderData: keepPreviousData,
    });

export const useSellerInventoryDetail = (id: string) =>
    useQuery<SellerInventoryDetailResponse, ApiError>({
        queryKey: sellerInventoryKeys.detail(id),
        queryFn: () => getSellerInventoryDetailsApi(id),
        enabled: Boolean(id),
    });
