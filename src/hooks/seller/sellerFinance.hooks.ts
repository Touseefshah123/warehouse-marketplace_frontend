import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { ApiError } from "@/api/api-error";
import {
    getSellerFinanceListApi,
    getSellerFinanceRecordDetailApi,
} from "@/api/seller(warehouse)/finance.api";
import type {
    GetSellerFinanceListResponse,
    GetSellerFinanceRecordDetailResponse,
} from "@/api/seller(warehouse)/finance.api";

export interface GetSellerFinanceListParams {
    page?: number;
    limit?: number;
    status?: string;
    startDate?: string;
    endDate?: string;
}

// ─── Query keys ───────────────────────────────────────────────────────────────

export const sellerFinanceKeys = {
    all: ["seller-finance"] as const,
    lists: () => [...sellerFinanceKeys.all, "list"] as const,
    list: (params: GetSellerFinanceListParams = {}) =>
        [...sellerFinanceKeys.lists(), params] as const,
    details: () => [...sellerFinanceKeys.all, "detail"] as const,
    detail: (periodStart: string) =>
        [...sellerFinanceKeys.details(), periodStart] as const,
};

// ─── Reads ────────────────────────────────────────────────────────────────────

export const useSellerFinanceList = (params: GetSellerFinanceListParams = {}) =>
    useQuery<GetSellerFinanceListResponse, ApiError>({
        queryKey: sellerFinanceKeys.list(params),
        queryFn: () => getSellerFinanceListApi(params),
        placeholderData: keepPreviousData,
    });

export const useSellerFinanceRecordDetail = (periodStart: string) =>
    useQuery<GetSellerFinanceRecordDetailResponse, ApiError>({
        queryKey: sellerFinanceKeys.detail(periodStart),
        queryFn: () => getSellerFinanceRecordDetailApi(periodStart),
        enabled: Boolean(periodStart),
    });
