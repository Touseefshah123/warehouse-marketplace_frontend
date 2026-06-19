import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";

export interface WatchlistStats {
  savedListings: number;
  priceDrops: number;
  newAvailabilityAlerts: number;
}

export interface WatchlistItem {
  id: string;
  userId: string;
  listingId: string;
  warehouse: string;
  location: string;
  storageType: string;
  availableCapacity: number;
  pricePerMonth: number;
  isAvailable: boolean;
  savedAt: string;
}

export interface FetchWatchlistResponse {
  stats: WatchlistStats;
  data: WatchlistItem[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface FetchWatchlistParams {
  page?: number;
  limit?: number;
  startDate?: string;
  endDate?: string;
}

export const fetchWatchlistApi = async (
  params?: FetchWatchlistParams,
): Promise<FetchWatchlistResponse> => {
  try {
    const { data } = await apiClient.get<FetchWatchlistResponse>(
      "/listings/watchList",
      { params },
    );
    return data;
  } catch (error) {
      return handleApiError(error, "Failed to fetch watchlist");
  }
};
