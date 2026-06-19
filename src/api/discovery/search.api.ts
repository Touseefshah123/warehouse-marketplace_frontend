import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";
import { PublishedListing } from "@/api/seller(warehouse)/listing.api";

// ─── Published Listings Types ───────────────────────────────────────

export interface GetPublishedListingsParams {
    startDate?: string;
    endDate?: string;
    pallets?: number;
    page?: number;
    limit?: number;
    location?: string;
    storageType?: "COLD" | "DRY" | "FROZEN";
    capacity?: number;
}

export interface GetPublishedListingsResponse {
    data: PublishedListing[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    startDate?: string;
    endDate?: string;
    requestedPallets?: number;
}

// export class PaginationDto {
//   @ApiProperty({ example: 1 })
//   page: number;

//   @ApiProperty({ example: 10 })
//   limit: number;

//   @ApiProperty({ example: 100 })
//   total: number;

//   @ApiProperty({ example: 10 })
//   totalPages: number;

//   @ApiProperty({ example: true })
//   hasNextPage: boolean;

//   @ApiProperty({ example: false })
//   hasPrevPage: boolean;
// }


// export class MapLocationDto {
//   @ApiProperty({ example: '6f884f86-a992-44da-b471-597b3c5deb72' })
//   id: string;

//   @ApiProperty({ example: 'Riyadh Cold Storage Hub' })
//   name: string;

//   @ApiProperty({ example: 24.7136 })
//   lat: number | undefined;

//   @ApiProperty({ example: 46.6753 })
//   lng: number | undefined;

//   @ApiProperty({ example: '120 SAR/pallet' })
//   price: string;

//   @ApiPropertyOptional({ example: 'COLD', nullable: true })
//   storageType: string | null;
// }

// export class MapCenterDto {
//   @ApiProperty({ example: 24.7136 })
//   lat: number | undefined;

//   @ApiProperty({ example: 46.6753 })
//   lng: number | undefined;
// }

// export class MapsDataDto {
//   @ApiProperty({ type: [MapLocationDto] })
//   locations: MapLocationDto[];

//   @ApiProperty({ type: MapCenterDto })
//   center: MapCenterDto;

//   @ApiProperty({ example: 10 })
//   zoom: number;
// }

interface MapData {
    locations: {
        id: string;
        name: string;
        lat: number | undefined;
        lng: number | undefined;
        price: string;
        storageType: string | null;
    }[];
    center: {
        lat: number | undefined;
        lng: number | undefined;
    }
    zoom: number;
}

interface Pagination {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
}

export interface GetPublishedListingsResponse_New {
    data: PublishedListing[];
    mapsData: MapData;
    pagination: Pagination;
}

// ─── API ────────────────────────────────────────────────────────────

export const getPublishedListingsApi = async (
    params: GetPublishedListingsParams = {}
): Promise<GetPublishedListingsResponse> => {
    try {
        const response = await apiClient.get<GetPublishedListingsResponse>(
            "/listings/publishedListings",
            {
                params: {
                    page: params.page ?? 1,
                    limit: params.limit ?? 15,
                    ...(params.startDate && { startDate: params.startDate }),
                    ...(params.endDate && { endDate: params.endDate }),
                    ...(params.pallets && { pallets: params.pallets }),
                    ...(params.location && { location: params.location }),
                    ...(params.storageType && { storageType: params.storageType }),
                    ...(params.capacity && { capacity: params.capacity }),
                },
            }
        );
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to fetch published listings");
    }
};

export const getPublishedListingsApi2_New = async (
    params: GetPublishedListingsParams = {}
): Promise<GetPublishedListingsResponse_New> => {
    try {
        const response = await apiClient.get<GetPublishedListingsResponse_New>(
            "/listings/publishedListings",
            {
                params: {
                    page: params.page ?? 1,
                    limit: params.limit ?? 15,
                    ...(params.startDate && { startDate: params.startDate }),
                    ...(params.endDate && { endDate: params.endDate }),
                    ...(params.pallets && { pallets: params.pallets }),
                    ...(params.location && { location: params.location }),
                    ...(params.storageType && { storageType: params.storageType }),
                    ...(params.capacity && { capacity: params.capacity }),
                },
            }
        );
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to fetch published listings");
    }
};