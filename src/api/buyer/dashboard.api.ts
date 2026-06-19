import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";

export type BookingStatus =
  | "PENDING"
  | "PAID"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED"
  | "REJECTED";
export type DisplayStatus = "ACTIVE" | "INACTIVE" | "PENDING";

export interface BuyerDashboard {
  id: string;
  buyerId: string;
  listingId: string;
  storageType: string;
  numberOfPallets: number;
  startDate: string;
  endDate: string;
  status: BookingStatus;
  displayStatus: DisplayStatus; // ← was missing
  createdAt: string;
  warehouseLocation: string;
  warehouseName: string;
  monthlyCost: number;
}

export interface BuyerDashboardMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  activeWarehouses: number;
  palletsInStorage: number;
  activeBookings: number;
  pendingApproval: number;
  currentMonthCost: number;
}

export interface BookingDashboardResponse {
  data: BuyerDashboard[];
  meta: BuyerDashboardMeta; // ← was BuyerDashboardMeta[] (wrong)
}

export interface BookingDashboardPayload {
  page: number;
  limit: number;
  status?: BookingStatus;
  startDate?: string;
  endDate?: string;
}

interface ChartItem {
  label: string;
  pallets: number;
  percentage?: number;
}

export interface InventoryOverview {
  bookings: {
    id: string;
    warehouse: string;
    location: string;
    storageType: string;
    pallets: number;
    startDate: string;
    endDate: string;
    status: string;
  }[];
  inventoryByLocation: ChartItem[];
  inventoryByStorageType: ChartItem[];
}

export const fetchBookingDashboard = async (
  payload: BookingDashboardPayload,
): Promise<BookingDashboardResponse> => {
  try {
    const { data } = await apiClient.get<BookingDashboardResponse>(
      "/booking/buyer_booking_dashboard",
      { params: payload },
    );
    return data;
  } catch (error) {
    return handleApiError(error, "Failed to load dashboard data");
  }
};

export const fetchInventoryOverview = async (): Promise<InventoryOverview> => {
  try {
    const { data } = await apiClient.get<InventoryOverview>(
      "/inventory/business/overview",
    );
    return data;
  } catch (error) {
    return handleApiError(error, "Failed to load dashboard data");
  }
};
