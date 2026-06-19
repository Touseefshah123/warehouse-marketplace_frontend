import apiClient from "@/api/apiClient";
import { handleApiError } from "@/api/api-error";

export interface UpdateWarehouseBusinessInfoPayload {
    legalName: string;
    type: string;
    country: string;
    registrationNumber: string;
    vatNumber: string;
    registeredAddress: string;
}

export interface WarehouseBusinessInfoResponse {
    businessId: string;
    sellerId: string; // The backend returns sellerId per the Swagger doc
    legalName: string;
    type: string;
    country: string;
    registrationNumber: string;
    vatNumber: string;
    registeredAddress: string;
    updatedAt: string;
    onbaordingType: string;
    onboardingStep: number;
    isProfileComplete: boolean;
}

export const updateWarehouseBusinessInfoApi = async (
    payload: UpdateWarehouseBusinessInfoPayload
): Promise<WarehouseBusinessInfoResponse> => {
    try {
        const response = await apiClient.post(
            "/seller/business-info",
            payload
        );

        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to update warehouse business information");
    }
};

export interface UpdateWarehouseOperationsPayload {
    operatorType: string;
    numberOfYearsInOperation: number;
    numberOfFacilities: number;
}

export interface WarehouseOperationsResponse {
    sellerId: string;
    operatorType: string;
    numberOfYearsInOperation: number;
    numberOfFacilities: number;
    updatedAt: string;
    onbaordingType: string;
    onboardingStep: number;
    isProfileComplete: boolean;
}

export const updateWarehouseOperationsApi = async (
    payload: UpdateWarehouseOperationsPayload
): Promise<WarehouseOperationsResponse> => {
    try {
        const response = await apiClient.put(
            "/seller/operations",
            payload
        );
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to update warehouse operations information");
    }
};

export interface UpdateWarehouseOperationCapabilitiesPayload {
    storageTypes: string[];
    services: string[];
}

export interface WarehouseOperationCapabilitiesResponse {
    sellerId: string;
    operatorType: string;
    numberOfYearsInOperation: number;
    numberOfFacilities: number;
    storageTypes: string[];
    services: string[];
    onbaordingType: string;
    onboardingStep: number;
    isProfileComplete: boolean;
}

export const updateWarehouseOperationCapabilitiesApi = async (
    payload: UpdateWarehouseOperationCapabilitiesPayload
): Promise<WarehouseOperationCapabilitiesResponse> => {
    try {
        const response = await apiClient.put(
            "/seller/operation_capabilities",
            payload
        );
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to update warehouse operation capabilities");
    }
};

export interface InviteSellerTeamMembersPayload {
    skipped: boolean;
    emails: string[];
}

export interface InviteSellerTeamMembersResponse {
    sellerId: string;
    businessId: string;
    invitedCount: number;
    members: Array<{
        id: string;
        userId: string;
        email: string;
    }>;
    onboardingType: string;
    onboardingStep: number;
    isProfileComplete: boolean;
}

export const inviteSellerTeamMembersApi = async (
    payload: InviteSellerTeamMembersPayload
): Promise<InviteSellerTeamMembersResponse> => {
    try {
        const response = await apiClient.post(
            "/seller/invite-team-members",
            payload
        );
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to invite seller team members");
    }
};

export const verifySellerApi = async (
    payload: FormData
): Promise<unknown> => {
    try {
        const response = await apiClient.put(
            "/seller/verify",
            payload,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );
        return response.data;
    } catch (error) {
        return handleApiError(error, "Failed to verify seller");
    }
};
