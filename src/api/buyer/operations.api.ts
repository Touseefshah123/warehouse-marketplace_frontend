import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";

export type HandlingRequestType = "INBOUND" | "OUTBOUND";

export interface OutboundHandlingPayload {
  bookingId: string;
  numberOfPallets: number;
  batchNumber?: string;
  readyByDate: string;
  expectedTime: string;
}

export interface InboundHandlingPayload {
  bookingId: string;
  numberOfPallets: number;
  estimatedWeightKg: number;
  estimatedVolumeM3: number;
  batchNumber?: string;
  isFragile: boolean;
  isHazardous: boolean;
  liftgateRequired: boolean;
  arrivalDate: string;
  expectedTime: string;
}

export type HandlingRequestPayload =
  | OutboundHandlingPayload
  | InboundHandlingPayload;

export interface WarehouseInfo {
  id: string;
  name: string;
  location: string;
  streetAddress: string;
  city: string;
  postcode: string;
  country: string;
}

export interface HandlingRequestData {
  id: string;
  referenceId: string;
  bookingId: string;
  bookingReferenceId?: string;
  warehouse?: WarehouseInfo;
  inventoryMetaId: string;
  customerName: string;
  type: HandlingRequestType;
  status: HandlingRequestStatus;
  numberOfPallets: number;
  estimatedWeightKg?: number;
  estimatedVolumeM3?: number;
  isFragile?: boolean;
  isHazardous?: boolean;
  liftgateRequired?: boolean;
  temperatureRequirement?: string;
  specialInstructions?: string;
  arrivalOrReadyDate?: string;
  expectedTime?: string;
  approvedAt?: string;
  approvedBy?: string;
  rejectionReason?: string;
  rejectedAt?: string;
  rejectedBy?: string;
  readyAt?: string;
  readyBy?: string;
  completedAt?: string;
  completedBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface HandlingRequestResponse {
  handlingRequest: HandlingRequestData;
  inventoryMetaId: string;
}

export type HandlingRequestStatus =
  | "PENDING"
  | "ACCEPTED"
  | "READY"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "REJECTED"
  | "CANCELLED";

export interface GetHandlingRequestsParams {
  status?: HandlingRequestStatus;
  type?: HandlingRequestType;
  bookingId?: string;
  referenceId?: string;
  fromDate?: string;
  toDate?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedHandlingRequestsResponse {
  data: HandlingRequestData[];
  total: number;
  page: number;
  limit: number;
}

export const getHandlingRequestsApi = async (
  params?: GetHandlingRequestsParams,
): Promise<PaginatedHandlingRequestsResponse> => {
  try {
    const response = await apiClient.get<PaginatedHandlingRequestsResponse>(
      "/operations/handling-requests",
      { params },
    );
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to fetch handling requests");
  }
};

export const getHandlingRequestDetailsApi = async (
  id: string,
): Promise<HandlingRequestData> => {
  try {
    const response = await apiClient.get<HandlingRequestData>(
      `/operations/handling-requests/${id}`,
    );
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to fetch handling request");
  }
};

export const completeHandlingRequestApi = async (
  id: string,
): Promise<HandlingRequestData> => {
  try {
    const response = await apiClient.patch<HandlingRequestData>(
      `/operations/handling-requests/${id}/complete`,
    );
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to complete handling request");
  }
};

export const createHandlingRequestApi = async (
  type: HandlingRequestType,
  payload: HandlingRequestPayload,
): Promise<HandlingRequestResponse> => {
  try {
    const response = await apiClient.post<HandlingRequestResponse>(
      `/operations/handling-requests/${type}`,
      payload,
    );
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to create handling request");
  }
};
