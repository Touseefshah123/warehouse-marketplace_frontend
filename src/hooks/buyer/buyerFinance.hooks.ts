import { keepPreviousData, useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import type { ApiError } from "@/api/api-error";
import {
    fetchBuyerFinanceApi,
    fetchInvoiceDetailApi,
    fetchInvoiceHistoryApi,
    downloadStatementApi,
} from "@/api/buyer/finance.api";
import type {
    FetchFinanceParams,
    FetchFinanceResponse,
    InvoiceDetail,
    FetchInvoiceHistoryResponse,
} from "@/api/buyer/finance.api";

// ─── Query key factory ────────────────────────────────────────────────────────

export const buyerFinanceKeys = {
    all: ["buyer-finance"] as const,
    lists: () => [...buyerFinanceKeys.all, "list"] as const,
    list: (params: FetchFinanceParams) => [...buyerFinanceKeys.lists(), params] as const,
    details: () => [...buyerFinanceKeys.all, "detail"] as const,
    detail: (id: string) => [...buyerFinanceKeys.details(), id] as const,
    histories: () => [...buyerFinanceKeys.all, "history"] as const,
    history: (id: string, page: number) => [...buyerFinanceKeys.histories(), id, page] as const,
};

// ─── Reads ────────────────────────────────────────────────────────────────────

export const useBuyerFinance = (params: FetchFinanceParams = {}) =>
    useQuery<FetchFinanceResponse, ApiError>({
        queryKey: buyerFinanceKeys.list(params),
        queryFn: () => fetchBuyerFinanceApi(params),
        placeholderData: keepPreviousData,
    });

export const useInvoiceDetail = (invoiceId: string) =>
    useQuery<InvoiceDetail, ApiError>({
        queryKey: buyerFinanceKeys.detail(invoiceId),
        queryFn: () => fetchInvoiceDetailApi(invoiceId),
        enabled: Boolean(invoiceId),
    });

export const useInvoiceHistory = (invoiceId: string, page = 1) =>
    useQuery<FetchInvoiceHistoryResponse, ApiError>({
        queryKey: buyerFinanceKeys.history(invoiceId, page),
        queryFn: () => fetchInvoiceHistoryApi(invoiceId, page),
        enabled: Boolean(invoiceId),
        placeholderData: keepPreviousData,
    });

// ─── Writes ───────────────────────────────────────────────────────────────────

export const useDownloadStatement = () =>
    useMutation<Blob, ApiError, void>({
        mutationFn: () => downloadStatementApi(),
        onError: (error) => {
            toast.error(error.message ?? "Failed to download statement");
        },
    });
