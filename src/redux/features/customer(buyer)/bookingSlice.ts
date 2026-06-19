import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@/redux/store";
import { PublishedListing } from "@/api/seller(warehouse)/listing.api";
import { BillingFrequency } from "@/api/buyer/booking.api";

// ---- Types ----

export interface Step1Data {
    storageType: string;
    numberOfPallets: number | null;
    startDate: string | null;   // ISO string — dates don't serialize well in Redux
    endDate: string | null;
    billingFrequency: BillingFrequency | null;
}

export interface Step2Data {
    inventoryPreferences: string[];
    isFragile: boolean;
    isTemperatureSensitive: boolean;
}

export interface Step3Data {
    inboundHandling: boolean;
    outboundHandling: boolean;
    expectedInboundDate: string | null;
    expectedOutboundDate: string | null;
}

export interface Step4Data {
    agreedToWarehouseRules: boolean;
    agreedToCancellationPolicy: boolean;
}

// Step 5 — billing address only; NEVER store card number/CVV in Redux
export interface Step5Data {
    billingName: string;
    billingAddress: string;
    country: string;
    city: string;
    postalCode: string;
}

export interface BookingFormData {
    step1: Partial<Step1Data>;
    step2: Partial<Step2Data>;
    step3: Partial<Step3Data>;
    step4: Partial<Step4Data>;
}

export interface SearchParams {
    startDate: string | null;
    endDate: string | null;
    requestedPallets: number | null;
}

export interface BookingState {
    bookingType: string | null;
    currentStep: number;
    completedSteps: number[];
    bookingId: string | null;           // populated after POST /booking
    dueNow: number | null;              // from booking API priceBreakdown.dueNow
    listingId: string | null;           // set when user clicks "Book Now"
    listingData: PublishedListing | null; // fetched from publishedListingById
    listingLoading: boolean;
    searchParams: SearchParams;         // from list API — used to pre-fill Step 1
    formData: BookingFormData;
    bookingCreated: boolean;            // true after API success in Step 4
}

// ---- Initial state ----

const initialBookingData: BookingFormData = {
    step1: {},
    step2: {},
    step3: {},
    step4: { agreedToWarehouseRules: false, agreedToCancellationPolicy: false },
};

const initialState: BookingState = {
    bookingType: null,
    currentStep: 1,
    completedSteps: [],
    bookingId: null,
    dueNow: null,
    listingId: null,
    listingData: null,
    listingLoading: false,
    searchParams: { startDate: null, endDate: null, requestedPallets: null },
    formData: initialBookingData,
    bookingCreated: false,
};

// ---- Slice ----

const bookingSlice = createSlice({
    name: "booking",
    initialState,
    reducers: {
        setStep: (state, action: PayloadAction<number>) => {
            state.currentStep = action.payload;
        },
        completeStep: (state, action: PayloadAction<number>) => {
            if (!state.completedSteps.includes(action.payload)) {
                state.completedSteps.push(action.payload);
            }
        },
        updateStepData: <K extends keyof BookingFormData>(
            state: BookingState,
            action: PayloadAction<{ step: K; data: Partial<BookingFormData[K]> }>
        ) => {
            const { step, data } = action.payload;
            state.formData[step] = { ...state.formData[step], ...data };
        },
        setBookingId: (state, action: PayloadAction<string>) => {
            state.bookingId = action.payload;
        },
        setDueNow: (state, action: PayloadAction<number>) => {
            state.dueNow = action.payload;
        },
        setListingId: (state, action: PayloadAction<string>) => {
            state.listingId = action.payload;
        },
        setListingData: (state, action: PayloadAction<PublishedListing>) => {
            state.listingData = action.payload;
            state.listingLoading = false;
        },
        setListingLoading: (state, action: PayloadAction<boolean>) => {
            state.listingLoading = action.payload;
        },
        setSearchParams: (state, action: PayloadAction<Partial<SearchParams>>) => {
            state.searchParams = { ...state.searchParams, ...action.payload };
        },
        setBookingCreated: (state, action: PayloadAction<boolean>) => {
            state.bookingCreated = action.payload;
        },
        resetBooking: () => initialState,
    },
});

export const {
    setStep,
    completeStep,
    updateStepData,
    setBookingId,
    setDueNow,
    setListingId,
    setListingData,
    setListingLoading,
    setSearchParams,
    setBookingCreated,
    resetBooking,
} = bookingSlice.actions;

// Selectors
export const selectCurrentStep = (state: RootState) => state.booking.currentStep;
export const selectStepData = <K extends keyof BookingFormData>(
    step: K
) => (state: RootState) => state.booking.formData[step];
export const selectBookingId = (state: RootState) => state.booking.bookingId;
export const selectDueNow = (state: RootState) => state.booking.dueNow;
export const selectListingId = (state: RootState) => state.booking.listingId;
export const selectListingData = (state: RootState) => state.booking.listingData;
export const selectListingLoading = (state: RootState) => state.booking.listingLoading;
export const selectSearchParams = (state: RootState) => state.booking.searchParams;
export const selectIsStepComplete = (step: number) => (state: RootState) =>
    state.booking.completedSteps.includes(step);
export const selectBookingCreated = (state: RootState) => state.booking.bookingCreated;

export default bookingSlice.reducer;