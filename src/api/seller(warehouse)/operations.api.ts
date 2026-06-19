import apiClient from "../apiClient";
import { handleApiError } from "@/api/api-error";
import type {
  GetHandlingRequestsParams,
  HandlingRequestData,
  PaginatedHandlingRequestsResponse,
} from "@/api/buyer/operations.api";

export type { GetHandlingRequestsParams, HandlingRequestData, PaginatedHandlingRequestsResponse };

export interface SellerHandlingRequestsStats {
  inboundQueue: number;
  outboundQueue: number;
  total: number;
  totalInbound: number;
  totalOutbound: number;
}

export const getSellerHandlingRequestsApi = async (
  params?: GetHandlingRequestsParams,
): Promise<PaginatedHandlingRequestsResponse> => {
  try {
    const response = await apiClient.get<PaginatedHandlingRequestsResponse>(
      "/operations/seller/handling-requests",
      { params },
    );
    return response.data;
  } catch (error) {
    return handleApiError(error, "Failed to fetch handling requests");
  }
};

export const getSellerHandlingRequestsStatsApi = async (): Promise<SellerHandlingRequestsStats> => {
  try {
    const response = await apiClient.get<SellerHandlingRequestsStats>("/operations/seller/handling-requests/stats");
    return response.data;
  } catch (error) {
    return handleApiError(error, "Failed to fetch handling requests stats");
  }
}
  
// /operations/seller/handling-requests/stats
// Get seller handling request stats


// Returns seller-wide aggregate counts for the handling requests dashboard. These counts are not affected by pagination or table filters — they always reflect the full operational state of the seller. Intended to be fetched once on mount and invalidated after status-changing mutations.

// Parameters
// Try it out
// No parameters

// Responses
// Code	Description	Links
// 200	
// Media type

// application/json
// Controls Accept header.
// Example Value
// Schema
// {
//   "inboundQueue": 3,
//   "outboundQueue": 2,
//   "total": 20,
//   "totalInbound": 12,
//   "totalOutbound": 8
// }

export const acceptHandlingRequestApi = async (
  id: string,
): Promise<HandlingRequestData> => {
  try {
    const response = await apiClient.patch<HandlingRequestData>(
      `/operations/seller/handling-requests/${id}/accept`,
    );
    return response.data;
  } catch (error) {
    return handleApiError(error, "Failed to accept handling request");
  }
};

export const rejectHandlingRequestApi = async (
  id: string,
  reason: string,
): Promise<HandlingRequestData> => {
  try {
    const response = await apiClient.patch<HandlingRequestData>(
      `/operations/seller/handling-requests/${id}/reject`,
      { reason },
    );
    return response.data;
  } catch (error) {
    return handleApiError(error, "Failed to reject handling request");
  }
};

export const markHandlingRequestInProgressApi = async (
  id: string,
): Promise<HandlingRequestData> => {
  try {
    const response = await apiClient.patch<HandlingRequestData>(
      `/operations/seller/handling-requests/${id}/in-progress`,
    );
    return response.data;
  } catch (error) {
    return handleApiError(error, "Failed to mark handling request as in progress");
  }
};

export const completeHandlingRequestApi = async (
  id: string,
): Promise<HandlingRequestData> => {
  try {
    const response = await apiClient.patch<HandlingRequestData>(
      `/operations/seller/handling-requests/${id}/complete`,
    );
    return response.data;
  } catch (error) {
    return handleApiError(error, "Failed to complete handling request");
  }
};

export const markHandlingRequestReadyApi = async (
  id: string,
): Promise<HandlingRequestData> => {
  try {
    const response = await apiClient.patch<HandlingRequestData>(
      `/operations/seller/handling-requests/${id}/ready`,
    );
    return response.data;
  } catch (error) {
    return handleApiError(error, "Failed to mark handling request as ready");
  }
};
