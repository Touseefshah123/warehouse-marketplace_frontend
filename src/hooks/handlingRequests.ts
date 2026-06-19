import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import type { ApiError } from "@/api/api-error";
import {
  acceptHandlingRequestApi,
  completeHandlingRequestApi,
  getSellerHandlingRequestsApi,
  getSellerHandlingRequestsStatsApi,
  markHandlingRequestInProgressApi,
  markHandlingRequestReadyApi,
  rejectHandlingRequestApi,
} from "@/api/seller(warehouse)/operations.api";
import type {
  GetHandlingRequestsParams,
  HandlingRequestData,
  PaginatedHandlingRequestsResponse,
  SellerHandlingRequestsStats,
} from "@/api/seller(warehouse)/operations.api";
import {
  completeHandlingRequestApi as completeBuyerHandlingRequestApi,
  getHandlingRequestDetailsApi,
  getHandlingRequestsApi as getBuyerHandlingRequestsApi,
} from "@/api/buyer/operations.api";
import type {
  GetHandlingRequestsParams as BuyerGetHandlingRequestsParams,
  PaginatedHandlingRequestsResponse as BuyerPaginatedHandlingRequestsResponse,
} from "@/api/buyer/operations.api";

// ─── Query keys (api-integration.md Rule 3) ────────────────────────────────────

export const buyerHandlingRequestKeys = {
  all: ["buyer-handling-requests"] as const,
  lists: () => [...buyerHandlingRequestKeys.all, "list"] as const,
  list: (params: BuyerGetHandlingRequestsParams) =>
    [...buyerHandlingRequestKeys.lists(), params] as const,
  details: () => [...buyerHandlingRequestKeys.all, "detail"] as const,
  detail: (id: string) => [...buyerHandlingRequestKeys.details(), id] as const,
};

export const handlingRequestKeys = {
  all: ["seller-handling-requests"] as const,
  stats: () => [...handlingRequestKeys.all, "stats"] as const,
  lists: () => [...handlingRequestKeys.all, "list"] as const,
  list: (params: GetHandlingRequestsParams) =>
    [...handlingRequestKeys.lists(), params] as const,
};

// ─── Buyer reads ─────────────────────────────────────────────────────────────

export const useBuyerHandlingRequests = (
  params: BuyerGetHandlingRequestsParams = {},
) =>
  useQuery<BuyerPaginatedHandlingRequestsResponse, ApiError>({
    queryKey: buyerHandlingRequestKeys.list(params),
    queryFn: () => getBuyerHandlingRequestsApi(params),
    placeholderData: keepPreviousData,
  });

export const useBuyerHandlingRequest = (id: string) =>
  useQuery<HandlingRequestData, ApiError>({
    queryKey: buyerHandlingRequestKeys.detail(id),
    queryFn: () => getHandlingRequestDetailsApi(id),
    enabled: Boolean(id),
  });

// ─── Buyer writes ────────────────────────────────────────────────────────────

export const useCompleteBuyerHandlingRequest = () => {
  const queryClient = useQueryClient();
  return useMutation<HandlingRequestData, ApiError, string>({
    mutationFn: (id) => completeBuyerHandlingRequestApi(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: buyerHandlingRequestKeys.lists() });
      queryClient.invalidateQueries({ queryKey: buyerHandlingRequestKeys.detail(id) });
      toast.success("Goods marked as collected");
    },
    onError: (error) => {
      toast.error(error.message ?? "Failed to mark goods as collected");
    },
  });
};

// ─── Seller reads ─────────────────────────────────────────────────────────────

export const useSellerHandlingRequests = (
  params: GetHandlingRequestsParams = {},
) =>
  useQuery<PaginatedHandlingRequestsResponse, ApiError>({
    queryKey: handlingRequestKeys.list(params),
    queryFn: () => getSellerHandlingRequestsApi(params),
    placeholderData: keepPreviousData,
  });

export const useSellerHandlingRequestsStats = () =>
  useQuery<SellerHandlingRequestsStats, ApiError>({
    queryKey: handlingRequestKeys.stats(),
    queryFn: () => getSellerHandlingRequestsStatsApi(),
  });

// ─── Writes ──────────────────────────────────────────────────────────────────

/**
 * Shared mutation wrapper: invalidates the request lists on success and surfaces
 * a toast on either outcome, so each action hook stays a one-liner instead of
 * repeating the onSuccess/onError boilerplate (api-integration.md Rule 5).
 */
const useHandlingRequestMutation = <TVars>(
  mutationFn: (vars: TVars) => Promise<HandlingRequestData>,
  messages: { success: string; error: string },
) => {
  const queryClient = useQueryClient();
  return useMutation<HandlingRequestData, ApiError, TVars>({
    mutationFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: handlingRequestKeys.lists() });
      queryClient.invalidateQueries({ queryKey: handlingRequestKeys.stats() });
      toast.success(messages.success);
    },
    onError: (error) => {
      toast.error(error.message ?? messages.error);
    },
  });
};

export const useAcceptHandlingRequest = () =>
  useHandlingRequestMutation((id: string) => acceptHandlingRequestApi(id), {
    success: "Handling request accepted",
    error: "Failed to accept handling request",
  });

export const useRejectHandlingRequest = () =>
  useHandlingRequestMutation(
    ({ id, reason }: { id: string; reason: string }) =>
      rejectHandlingRequestApi(id, reason),
    {
      success: "Handling request rejected",
      error: "Failed to reject handling request",
    },
  );

export const useMarkHandlingRequestInProgress = () =>
  useHandlingRequestMutation(
    (id: string) => markHandlingRequestInProgressApi(id),
    {
      success: "Handling request updated",
      error: "Failed to update handling request",
    },
  );

export const useMarkHandlingRequestReady = () =>
  useHandlingRequestMutation((id: string) => markHandlingRequestReadyApi(id), {
    success: "Marked as ready for pickup",
    error: "Failed to mark handling request as ready",
  });

export const useCompleteHandlingRequest = () =>
  useHandlingRequestMutation((id: string) => completeHandlingRequestApi(id), {
    success: "Handling request completed",
    error: "Failed to complete handling request",
  });
