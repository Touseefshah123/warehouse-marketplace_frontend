import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";

export type BillingFrequency = "DAILY" | "WEEKLY" | "MONTHLY" | "FULL";

// ─── Request ────────────────────────────────────────────────────────────────
export type BookingStatus = "UPCOMING" | "ACTIVE" | "COMPLETED" | "CANCELLED" | "IN_PROGRESS";

export type BookingDisplayStatus = "ACTIVE" | "INACTIVE" | "ENDING_SOON";

export interface BuyerBookingItem {
  id: string;
  referenceId: string;
  buyerId: string;
  listingId: string;
  storageType: string;
  numberOfPallets: number;
  startDate: string;
  endDate: string;
  status: BookingStatus;
  displayStatus: BookingDisplayStatus;
  createdAt: string;

  // extra fields returned by backend
  warehouseLocation: string;
  warehouseName: string;
  monthlyCost: number;
}

export interface BuyerBookingMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;

  activeWarehouses: number;
  palletsInStorage: number;
  activeBookings: number;
  pendingApproval: number;
  endingSoon: number;
  totalMonthlySpend: number;
}

export interface FetchBuyerBookingsResponse {
  data: BuyerBookingItem[];
  meta: BuyerBookingMeta;
}
export interface FetchBuyerBookingsParams {
  page?: number;
  limit?: number;
  status?: BookingStatus;
  startDate?: string;
  endDate?: string;
}
export interface CreateBookingPayload {
  listingId: string;
  storageType: string;
  numberOfPallets: number;
  startDate: string; // "YYYY-MM-DD"
  endDate: string; // "YYYY-MM-DD"
  billingFrequency: BillingFrequency;
  inventoryPreferences: string[];
  isFragile: boolean;
  isTemperatureSensitive: boolean;
  agreedToWarehouseRules: boolean;
  agreedToCancellationPolicy: boolean;
}

export interface BookingInventoryRecord {
  handlingType: "INBOUND" | "OUTBOUND";
  expectedDate: string;
  inventoryCategory: string;
  skuReferenceNumber: string;
  quantity: number;
  batchNumber: string;
  expiryDate: string;
  specialHandling: string;
  handlingStatus: string;
  referenceNumber: string;
}

export interface PriceBreakdown {
  ratePerPallet: number;
  monthlyCost: number;
  durationMonths: number;
  handlingFees: number;
  subtotal: number;
  dueNow: number;
}

export interface CreateBookingResponse {
  id: string;
  buyerId: string;
  listingId: string;
  storageType: string;
  numberOfPallets: number;
  startDate: string;
  endDate: string;
  inventoryCategory: string;
  skuReferenceNumber: string;
  isFragile: boolean;
  isTemperatureSensitive: boolean;
  agreedToWarehouseRules: boolean;
  agreedToCancellationPolicy: boolean;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
  createdAt: string;
  updatedAt: string;
  inventories: BookingInventoryRecord[];
  priceBreakdown: PriceBreakdown;
}

export interface ConfirmPaymentPayload {
  cardholderName: string;
  cardNumber: string;
  expiryDate: string;
  billingName: string;
  billingAddress: string;
  country: string;
  city: string;
  postalCode: string;
  amount: number;
  currency: string;
}

export interface ConfirmPaymentResponse {
  id: string;
  bookingId: string;
  status: string;
  amount: number;
  currency: string;
  paidAt: string;
}
export interface BuyerBookingDetail {
  id: string;
  warehouseLocation: string;
  warehouseName: string;
  warehouseImages: string[];
  storageType: string;
  status: BookingStatus;
  startDate: string;
  endDate: string;
  capacity: number;
  currentlyUsed: number;
  allocated: number;
  availableWithinBooking: number;
  minimumDuration: number;
  activatedOn: string;
  inboundReceived: string;
  invoiceGenerated: boolean;
  billingFrequency: BillingFrequency;
  paymentMethod: string;
  autoRenewal: boolean;
  monthlyCost: number;
  createdAt: string;
  updatedAt: string;
}
export const confirmPaymentApi = async (
  bookingId: string,
  payload: ConfirmPaymentPayload,
): Promise<ConfirmPaymentResponse> => {
  try {
    const response = await apiClient.post<ConfirmPaymentResponse>(
      `/booking/${bookingId}/pay`,
      payload,
    );
    return response.data;
  } catch (error) {
      return handleApiError(error, "Payment failed");
  }
};

// ─── API ────────────────────────────────────────────────────────────────────
export const fetchBuyerBookingsApi = async (
  params?: FetchBuyerBookingsParams,
): Promise<FetchBuyerBookingsResponse> => {
  try {
    const response = await apiClient.get<FetchBuyerBookingsResponse>(
      "/booking/buyer_booking",
      { params },
    );

    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to fetch bookings");
  }
};
export const createBookingApi = async (
  payload: CreateBookingPayload,
): Promise<CreateBookingResponse> => {
  try {
    const response = await apiClient.post<CreateBookingResponse>(
      "/booking",
      payload,
    );
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to create booking");
  }
};
export const fetchBuyerBookingDetailApi = async (
  id: string,
): Promise<BuyerBookingDetail> => {
  try {
    const { data } = await apiClient.get<BuyerBookingDetail>(
      `/booking/buyer_booking_detail/${id}`,
    );
    return data;
  } catch (error) {
      return handleApiError(error, "Failed to fetch booking detail");
  }
};

export interface BookingTimelineEvent {
  date: string;
  event: string;
}

export const fetchBookingActivityTimelineApi = async (
  bookingId: string,
): Promise<BookingTimelineEvent[]> => {
  try {
    const { data } = await apiClient.get<BookingTimelineEvent[]>(
      `/booking/buyer/contracts/${bookingId}/activity-timeline`,
    );
    return data;
  } catch (error) {
      return handleApiError(error, "Failed to fetch activity timeline");
  }
};
export const downloadBookingContractApi = async (
  bookingId: string,
): Promise<Blob> => {
  try {
    const response = await apiClient.get(
      `/booking/buyer/contracts/${bookingId}/download`,
      { responseType: "blob" },
    );
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to download contract");
  }
};
