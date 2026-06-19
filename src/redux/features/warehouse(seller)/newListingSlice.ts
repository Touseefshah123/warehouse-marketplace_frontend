import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// ─── Step Interfaces ───────────────────────────────────────────────────────────

interface Step1 {
    // warehouseLocation: string;
    name: string;
    streetAddress: string;
    city: string;
    postCode: string;
    country: string;
    description: string;
    aboutThisFacility: string;
}

interface Step2 {
    storageType: string;
    minimumTemperature: string;
    maximumTemperature: string;
    palletUnit: string;
    palletType: string;
    maxPalletHeight: string;
    allowedGeneralGoods: boolean;
    allowedHazardousMaterial: boolean;
}

interface Step3 {
    totalPaletteCapacity: string;
    availablePaletteCapacity: string;
    minimumBookingQuantity: string;
    minimumDurationInNumberOfDays: string;
    availabilityStartDate: string;
    availabilityEndDate: string;
}

interface Step4 {
    pricePerPalletePerMonth: string;
    minimumVolumeDiscount: string;
    volumeDiscountsPercentage: string;
    minimumVolume: string;
    maximumDurationDiscount: string;
    longTermDiscountsPercentage: string;
    minimumDuration: string;
}

interface Step5 {
    inboundHandlingFee: string;
    outboundHandlingFee: string;
    transportType: string;
    transportCoverageArea: string;
    transportPricing: string;
    transportFee: string;
}

interface Step6 {
    images: {
        id: string;
        imageUrl: string;
    }[];
}

interface Step7 {
    // TODO: define step 7 fields
}

// ─── Composite Types ───────────────────────────────────────────────────────────

type StepKey = "step1" | "step2" | "step3" | "step4" | "step5" | "step6" | "step7";

type StepDataMap = {
    step1: Step1;
    step2: Step2;
    step3: Step3;
    step4: Step4;
    step5: Step5;
    step6: Step6;
    step7: Step7;
};

// Enforces that the payload targets exactly one step at a time,
// and only carries fields that belong to that step.
type UpdateStepDataPayload = {
    [K in StepKey]: {
        step: K;
        data: Partial<StepDataMap[K]>;
    };
}[StepKey];

interface FormData extends StepDataMap { }

interface NewListingState {
    listingId: string;
    currentStep: number;
    stepsCompleted: number[];
    formData: FormData;
}

// ─── Initial State ─────────────────────────────────────────────────────────────

const initialState: NewListingState = {
    listingId: "",
    currentStep: 1,
    stepsCompleted: [],
    formData: {
        step1: {
            // warehouseLocation: "",
            name: "",
            streetAddress: "",
            city: "",
            postCode: "",
            country: "",
            description: "",
            aboutThisFacility: "",
        },
        step2: {
            storageType: "",
            minimumTemperature: "",
            maximumTemperature: "",
            palletUnit: "",
            palletType: "",
            maxPalletHeight: "",
            allowedGeneralGoods: false,
            allowedHazardousMaterial: false,
        },
        step3: {
            totalPaletteCapacity: "",
            availablePaletteCapacity: "",
            minimumBookingQuantity: "",
            minimumDurationInNumberOfDays: "",
            availabilityStartDate: "",
            availabilityEndDate: "",
        },
        step4: {
            pricePerPalletePerMonth: "",
            minimumVolumeDiscount: "",
            volumeDiscountsPercentage: "",
            minimumVolume: "",
            maximumDurationDiscount: "",
            longTermDiscountsPercentage: "",
            minimumDuration: "",
        },
        step5: {
            inboundHandlingFee: "",
            outboundHandlingFee: "",
            transportType: "",
            transportCoverageArea: "",
            transportPricing: "",
            transportFee: "",
        },
        step6: {
            images: [],
        },
        step7: {},
    },
};

// ─── Slice ─────────────────────────────────────────────────────────────────────

const newListingSlice = createSlice({
    name: "newListing",
    initialState,
    reducers: {
        setListingId: (state, action: PayloadAction<string>) => {
            state.listingId = action.payload;
        },

        setCurrentStep: (state, action: PayloadAction<number>) => {
            state.currentStep = action.payload;
        },

        markStepCompleted: (state, action: PayloadAction<number>) => {
            if (!state.stepsCompleted.includes(action.payload)) {
                state.stepsCompleted.push(action.payload);
            }
        },

        // Merges partial data into the targeted step — other steps are untouched.
        // Usage: dispatch(updateStepData({ step: "step2", data: { storageType: "cold" } }))
        updateStepData: (state, action: PayloadAction<UpdateStepDataPayload>) => {
            const { step, data } = action.payload;
            (state.formData[step] as Record<string, unknown>) = {
                ...state.formData[step],
                ...data,
            };
        },

        resetListing: () => initialState,
    },
});

export const {
    setListingId,
    setCurrentStep,
    markStepCompleted,
    updateStepData,
    resetListing,
} = newListingSlice.actions;

export type { NewListingState, FormData, StepKey, UpdateStepDataPayload };
export default newListingSlice.reducer;