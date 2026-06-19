// /api/seller(warehouse)/api.listing.ts

import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";
export type OperationStatus = boolean;

// ─── Published Listing Types ───────────────────────────────────────

export interface CostDetails {
  storagePallets: number;
  ratePerPallet: number;
  monthlyCost: number;
  durationMonths: number;
  subtotal: number;
  volumeDiscountPercentage: number;
  minimumVolumeForDiscount: number;
  longTermDiscountPercentage: number;
  minimumDurationForDiscount: number; // in days
}

export interface ListingImage {
  id: string;
  imageUrl: string;
}

export interface PublishedListing {
  id: string;
  location: string;
  name: string;
  streetAddress: string;
  city: string;
  country: string;
  description: string;
  aboutFacility: string;
  storageType: string;
  totalPaletteCapacity: number;
  remainingPaletteCapacity: number;
  palletUnit: string;
  palletType: string;
  maxPalletHeight: number;
  maximumTemperature: number;
  pricePerPalletePerMonth: number;
  minimumBookingQuantity: number;
  minimumDurationInNumberOfDays: number;
  allowedGeneralGoods: boolean;
  allowedHazardousMaterial: boolean;
  volumeDiscounts: number;
  minimumVolume: number;
  longTermDiscounts: number;
  minimumDuration: number;
  inboundHandlingFee: number;
  inboundHandling: OperationStatus;
  outboundHandling: OperationStatus;
  outboundHandlingFee: number;
  transport: OperationStatus;
  transportType: string;
  transportCoverageArea: string;
  transportPricing: number;
  transportFee: number;
  basePrice: number;
  availabilityStartDate: string;
  availabilityEndDate: string;
  status: string;
  costDetails: CostDetails;
  images: ListingImage[];
}

export interface ListingSearchParams {
  startDate?: string;
  endDate?: string;
  requestedPallets?: number;
}

interface ListingListResponse {
  data: PublishedListing[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  startDate?: string;
  endDate?: string;
  requestedPallets?: number | null;
}

export const getPublishedListingByIdApi = async (
  id: string,
  params?: { startDate?: string; endDate?: string; requestedPallets?: number },
): Promise<PublishedListing> => {
  try {
    const response = await apiClient.get<ListingListResponse>(
      `/listings/publishedListingById`,
      {
        params: { listingId: id, ...params },
      },
    );
    // API returns a list wrapper — extract the first item
    const listing = response.data.data?.[0];

    if (!listing) throw new Error("Listing not found");
    return listing;
  } catch (error) {
      return handleApiError(error, "Failed to fetch listing");
  }
};

// ─── Request ───────────────────────────────────────────────────────────────

export interface CreateListingPayload {
  // location: string;
  name: string;
  streetAddress: string;
  city: string;
  postcode: number;
  country: string;
  description: string;
  aboutFacility: string;
}

/**
 * Reference to a (draft) listing returned by the create/step-update endpoints.
 * Only `id` is consumed today; the endpoints return the full draft.
 * TODO: type the remaining draft fields once the backend contract is finalized.
 */
export interface ListingDraftRef {
  id: string;
  [key: string]: unknown;
}

/** Draft listing detail (GET /listings/draft/:id). */
export interface DraftListingResponse {
  id: string;
  media: { images: { id: string; imageUrl: string }[] };
  // TODO: the draft carries the full listing; extend as the contract is confirmed.
  [key: string]: unknown;
}

// ─── API ──────────────────────────────────────────────────────────

// Step 1: Location Selection
export const createListingApi = async (
  payload: CreateListingPayload,
): Promise<ListingDraftRef> => {
  try {
    const response = await apiClient.post("/listings/createList", payload, {
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
    });
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to create listing");
  }
};

// ─── Step 2: Storage Details ──────────────────────────────────────

export interface AddStorageDetailsPayload {
  storageType: string;
  palletUnit: string;
  palletType: string;
  maxPalletHeight: number;
  maximumTemperature: number;
  allowedGeneralGoods: boolean;
  allowedHazardousMaterial: boolean;
}

export const addStorageDetailsApi = async (
  id: string,
  payload: AddStorageDetailsPayload,
): Promise<ListingDraftRef> => {
  try {
    const response = await apiClient.put(
      `/listings/${id}/storage-details`,
      payload,
    );
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to add storage details");
  }
};

// ─── Step 3: Capacity & Availability ──────────────────────────────

export interface AddCapacityPayload {
  totalPaletteCapacity: number;
  availablePaletteCapacity: number;
  minimumBookingQuantity: number;
  minimumDurationInNumberOfDays: number;
  availabilityStartDate: string; // "YYYY-MM-DD"
  availabilityEndDate: string; // "YYYY-MM-DD"
}

export const addCapacityApi = async (
  id: string,
  payload: AddCapacityPayload,
): Promise<ListingDraftRef> => {
  try {
    const response = await apiClient.put(`/listings/${id}/capacity`, payload);
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to add capacity details");
  }
};

// ─── Step 4 & 5: [Pricing] & [Operations & SLAs] ──────────────────────────────

export interface AddPricingPayload {
  pricePerPalletePerMonth?: number;
  minimumVolumeDiscount?: number;
  volumeDiscountsPercentage?: number;
  minimumVolume?: number;
  maximumDurationDiscount?: number;
  longTermDiscountsPercentage?: number;
  minimumDuration?: number;
  // inboundHandlingFee?: number;
  // outboundHandlingFee?: number;
  // transportType?: string;
  // transportCoverageArea?: string;
  // transportPricing?: number;
  // transportFee?: number;
}

export const addPricingApi = async (
  id: string,
  payload: AddPricingPayload,
): Promise<ListingDraftRef> => {
  try {
    const response = await apiClient.put(`/listings/${id}/pricing`, payload);
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to add pricing details");
  }
};

// ─── Step 5: Operations & SLAs ──────────────────────────────

export interface AddOperationsPayload {
  inboundHandlingFee?: number;
  outboundHandlingFee?: number;
  transportType?: string;
  transportCoverageArea?: string;
  transportPricing?: number;
  transportFee?: number;
}

export const addOperationsApi = async (
  id: string,
  payload: AddOperationsPayload,
): Promise<ListingDraftRef> => {
  try {
    const response = await apiClient.put(`/listings/${id}/operations`, payload);
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to add operations details");
  }
};

// ─── Step 6: Images ───────────────────────────────────────────────

export interface UploadListingImagesResponse {
  listingId: string;
  uploadedCount: number;
  images: {
    id: string;
    imageUrl: string;
  }[];
}

export const uploadListingImagesApi = async (
  id: string,
  images: File[],
): Promise<UploadListingImagesResponse> => {
  try {
    const formData = new FormData();
    images.forEach((file) => formData.append("images", file));

    const response = await apiClient.post(`/listings/${id}/images`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to upload images");
  }
};

export const deleteListingImageApi = async (
  listingId: string,
  imageId: string,
): Promise<unknown> => {
  try {
    const response = await apiClient.delete(`/listings/${listingId}/images`, {
      params: { imageId },
    });
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to delete image");
  }
};

// ─── Step 7: Publish ──────────────────────────────────────────────

export interface PublishListingResponse {
  id: string;
  sellerId: string;
  location: string;
  description: string;
  aboutFacility: string;
  isPublished: boolean;
  storageType: string;
  palletUnit: string;
  palletType: string;
  maxPalletHeight: number;
  totalPaletteCapacity: number;
  availablePaletteCapacity: number;
  minimumBookingQuantity: number;
  minimumDurationInNumberOfDays: number;
  availabilityStartDate: string;
  availabilityEndDate: string;
  pricePerPalletePerMonth: number;
  basePrice: number;
  minimumVolume: number;
  createdAt: string;
  images: {
    id: string;
    imageUrl: string;
  }[];
}

export const publishListingApi = async (id: string): Promise<PublishListingResponse> => {
  try {
    const response = await apiClient.put(`/listings/${id}/publish`);
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to publish listing");
  }
};

// ─── Get details of draft listing ──────────────────────────────────────────────

export const getDraftListingApi = async (id: string): Promise<DraftListingResponse> => {
  try {
    const response = await apiClient.get(`/listings/draft/${id}`);
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to get listing details");
  }
};

// ─── Get Seller Listings ───────────────────────────────────────────────────────

export type SellerListingStatus = "ACTIVE" | "INACTIVE";
export type SellerListingStorageType = "COLD" | "DRY";

export interface SellerListingItem {
  listingId: string;
  warehouseLocation: string;
  storageType: string;
  pallets: string;
  availableCapacity: number;
  basePrice: number;
  status: SellerListingStatus;
}

export interface SellerListingsMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  activeListings: number;
  draftListings: number;
  fullyBookedListings: number;
  totalAvailableCapacity: number;
}

export interface SellerListingsResponse {
  data: SellerListingItem[];
  meta: SellerListingsMeta;
}

export interface GetSellerListingsParams {
  page?: number;
  limit?: number;
  status?: SellerListingStatus;
  storageType?: SellerListingStorageType;
}

export const getSellerListingsApi = async (
  params: GetSellerListingsParams = {},
): Promise<SellerListingsResponse> => {
  try {
    const response = await apiClient.get("/listings/SellerListings", {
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

// ─── Get Single Seller Listing Detail ────────────────────────────────────────

export interface SellerListingDetail {
  id: string;
  images: { id: string; imageUrl: string }[];
  metaData: {
    name: string;
    description: string;
    aboutFacility: string;
  };
  location: {
    lat: number;
    lng: number;
    name: string;
    address: {
      line1: string | null;
      line2: string | null;
      city: string | null;
      state: string | null;
      country: string | null;
      zipCode: string | null;
    };
    nearby: {
      cityCenter: string | null;
      airportDistance: string | null;
      highwayAccess: string | null;
    };
  };
  specs: {
    storage: {
      storageType: string;
      status: string;
      palletUnit: string;
      palletType: string;
      maxPalletHeight: number;
      minimumTemperature: number;
      maximumTemperature: number;
      allowedGeneralGoods: boolean;
      allowedHazardousMaterial: boolean;
    };
    capacity: {
      totalPalletCapacity: number;
      availablePalletCapacity: number;
      occupiedPalletCapacity: number;
      minimumBookingQuantity: number;
      minimumDurationInNumberOfDays: number;
      availabilityStartDate: string;
      availabilityEndDate: string;
    };
    pricing: {
      pricePerPalletPerMonth: number;
      basePrice: number;
      inboundHandlingFee: number;
      outboundHandlingFee: number;
      discounts: {
        volumeDiscountPercentage: number | null;
        minimumVolume: number | null;
        longTermDiscountPercentage: number | null;
        minimumDuration: number | null;
      };
    };
    transport: {
      transportType: string | null;
      transportCoverageArea: string | null;
      transportFee: number | null;
      transportPricing: string | null;
    };
  };
  stats: {
    totalBookings: number;
    activeBookings: number;
    occupiedPallets: number;
    remainingPallets: number;
    utilizationPercentage: number;
  };
  flags: {
    isPublished: boolean;
    isDraft: boolean;
    isAvailable: boolean;
    isFullyBooked: boolean;
    isVerified: boolean;
  };
  createdAt: string;
  updatedAt: string;
}

export const getSingleListingDetailsApi = async (
  id: string,
): Promise<SellerListingDetail> => {
  try {
    const response = await apiClient.get<SellerListingDetail>(
      `/listings/SellerListings/${id}`,
    );
    return response.data;
  } catch (error) {
      return handleApiError(error, "Failed to get listing details");
  }
};
