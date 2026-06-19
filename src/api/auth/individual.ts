import apiClient from "../apiClient";

export type IndividualSignupPayload = {
    fName: string;
    lName: string;
    email: string;
    password: string;
    termsAccepted: boolean;
    type: string;
    verifiedById: string | null;
    isVerified: boolean;
};

export type BuyerPreferencesPayload = {
    preferredStorageType: string;
    preferredSearchRange: number;
    preferredCity: string;
}

export const registerIndividual = async (
    data: IndividualSignupPayload
) => {
    const response = await apiClient.post(
        "/auth/signup/INDIVIDUAL",
        data
    );

    return response.data;
};

export const setBuyerPreferences = async (
    payload: BuyerPreferencesPayload
) => {
    const response = await apiClient.post(
        "/buyer/buyer_preferences",
        payload
    );

    return response.data;
}

export const verifyIndividual = async (
    payload: FormData
) => {
    const response = await apiClient.post(
        "/buyer/verify",
        payload,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
}