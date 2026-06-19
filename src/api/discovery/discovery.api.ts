// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

export interface ToggleWatchlistRequest {
    listingId: string;
}

export interface WatchlistEntry {
    id: string;
    userId: string;
    listingId: string;
    warehouse: string;
    location: string;
    storageType: string;
    availableCapacity: number;
    pricePerMonth: number;
    savedAt: string;
}

import apiClient from "../apiClient";
import { handleApiError } from "@/api/api-error";

export const toggleWatchlistApi = async (
    data: ToggleWatchlistRequest
): Promise<WatchlistEntry> => {
    try {
        const response = await apiClient.post<WatchlistEntry>(
            "/listings/watchList",
            data
        );
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to update watchlist");
    }
};