import apiClient from "../apiClient";
import { handleApiError } from "@/api/api-error";


interface Stats {
    publishedListingsCount: number;
    thisMonthEarnings: number;
    activeContracts: number;
    totalCapacity: number;
    occupiedCapacity: number;
    availableCapacity: number;
    occupationRate: number;
    capacityByStorageType: {
        dryAmbient: {
            total: number;
            occupied: number;
            available: number;
        };
        airConditioned: {
            total: number;
            occupied: number;
            available: number;
        };
        cool: {
            total: number;
            occupied: number;
            available: number;
        };
        frozen: {
            total: number;
            occupied: number;
            available: number;
        };
    }
}
interface Bookings {
    id: string;
    customerName: string;
    location: string;
    storageType: string;
    numberOfPallets: number;
    startDate: string;
    endDate: string;
    status: string;
    createdAt: string;
}
export interface BookingRequestsForSellerApiResponse {
    stats: Stats;
    bookings: Bookings[];
}
export interface BookingRequestsForSellerApiParams {
    page?: number;
    limit?: number;
    status?: string;
    storageType?: string;
}

export const getBookingRequestsForSellerApi = async (
    params: BookingRequestsForSellerApiParams = {},
): Promise<BookingRequestsForSellerApiResponse> => {
    try {
        const response = await apiClient.get("/booking/seller_dashboard_requests", {
            params: {
                page: params.page ?? 1,
                limit: params.limit ?? 10,
                ...(params.status && { status: params.status }),
                ...(params.storageType && { storageType: params.storageType }),
            },
        });
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to get listings");
    }
};

export interface AcceptBookingContractRequestParams {
    bookingId: string;
}
export interface AcceptBookingContractRequestResponse {
    message: string;
    bookingId: string;
}

export const acceptBookingContractRequestApi = async (
    params: AcceptBookingContractRequestParams,
): Promise<AcceptBookingContractRequestResponse> => {
    try {
        const response = await apiClient.post<AcceptBookingContractRequestResponse>(
            `/booking/seller/requestContract/${params.bookingId}/accept`,
        );
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to get listings");
    }
};


export interface DeclineBookingContractRequestParams {
    bookingId: string;
}

export interface DeclineBookingContractRequestResponse {
    message: string;
    bookingId: string;
}

export const declineBookingContractRequestApi = async (
    params: DeclineBookingContractRequestParams,
): Promise<DeclineBookingContractRequestResponse> => {
    try {
        const response = await apiClient.post<DeclineBookingContractRequestResponse>(
            `/booking/seller/requestsContract/${params.bookingId}/decline`,
        );
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to get listings");
    }
};