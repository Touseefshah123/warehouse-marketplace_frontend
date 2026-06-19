import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import type { ApiError } from "@/api/api-error";
import {
    downloadInventoryReportApi,
    fetchInventoryApi,
    fetchInventoryByIdApi,
    fetchInventoryMovementsApi,
} from "@/api/buyer/inventory.api";
import type {
    FetchInventoryParams,
    FetchInventoryResponse,
    FetchMovementsParams,
    InventoryDetail,
    InventoryMovementsResponse,
} from "@/api/buyer/inventory.api";

// ─── Query key factory (api-integration.md Rule 3) ────────────────────────────

export const buyerInventoryKeys = {
    all: ["buyer-inventory"] as const,
    lists: () => [...buyerInventoryKeys.all, "list"] as const,
    list: (params: FetchInventoryParams) => [...buyerInventoryKeys.lists(), params] as const,
    details: () => [...buyerInventoryKeys.all, "detail"] as const,
    detail: (id: string) => [...buyerInventoryKeys.details(), id] as const,
    movements: () => [...buyerInventoryKeys.all, "movements"] as const,
    movement: (bookingId: string, params: FetchMovementsParams) =>
        [...buyerInventoryKeys.movements(), bookingId, params] as const,
};

// ─── Reads ────────────────────────────────────────────────────────────────────

export const useInventory = (params: FetchInventoryParams = {}) =>
    useQuery<FetchInventoryResponse, ApiError>({
        queryKey: buyerInventoryKeys.list(params),
        queryFn: () => fetchInventoryApi(params),
        placeholderData: keepPreviousData,
    });

export const useInventoryDetail = (id: string) =>
    useQuery<InventoryDetail, ApiError>({
        queryKey: buyerInventoryKeys.detail(id),
        queryFn: () => fetchInventoryByIdApi(id),
        enabled: Boolean(id),
    });

export const useInventoryMovements = (
    bookingId: string,
    params: FetchMovementsParams = {},
) =>
    useQuery<InventoryMovementsResponse, ApiError>({
        queryKey: buyerInventoryKeys.movement(bookingId, params),
        queryFn: () => fetchInventoryMovementsApi(bookingId, params),
        enabled: Boolean(bookingId),
        placeholderData: keepPreviousData,
    });

// ─── Writes ───────────────────────────────────────────────────────────────────

export const useDownloadInventoryReport = () =>
    useMutation<Blob, ApiError, string>({
        mutationFn: (bookingId) => downloadInventoryReportApi(bookingId),
        onError: (error) => {
            toast.error(error.message ?? "Failed to download inventory report");
        },
    });
