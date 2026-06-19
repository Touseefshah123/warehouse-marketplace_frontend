export const LEGAL_STATUS_OPTIONS = [
    { value: "IQAMA_HOLDER", label: "Iqama Holder" },
    { value: "SAUDI_CITIZEN", label: "Saudi Citizen" },
    { value: "BUSINESS_VISA", label: "Business Visa" },
];

export const STORAGE_TYPE_OPTIONS = [
    { value: "DRY", label: "Dry/Ambient (25 – 45°C) ", tempRange: { min: 25, max: 45 } },
    { value: "AC", label: "Air Conditioned (15 – 25°C)", tempRange: { min: 15, max: 25 } },
    { value: "COOL", label: "Cool (2 – 8°C)", tempRange: { min: 2, max: 8 } },
    { value: "FROZEN", label: "Frozen (-20 – -10°C)", tempRange: { min: -20, max: -10 } },
    // { value: "MIXED", label: "Mixed" },
];

export const INVENTORY_CATEGORY_OPTIONS = [
    { value: "Electronics", label: "Electronics" },
    { value: "FMCG", label: "FMCG" },
    { value: "Pharmaceuticals", label: "Pharmaceuticals" },
    { value: "Frozen food", label: "Frozen Food" },
    { value: "General Merchandise", label: "General Merchandise" },
    { value: "Automotive", label: "Automotive" },
    { value: "Other", label: "Other" },
];

export const HANDLING_STATUS_OPTIONS = [
    { value: "DISPATCHED", label: "Dispatched" },
    { value: "IN_TRANSIT", label: "In Transit" },
    { value: "RECEIVED", label: "Received" },
    { value: "PENDING", label: "Pending" },
];

export const STORAGE_VOLUME_OPTIONS = [
    { value: "1-10", label: "1 – 10 pallets" },
    { value: "11-50", label: "11 – 50 pallets" },
    { value: "51-100", label: "51 – 100 pallets" },
    { value: "101-500", label: "101 – 500 pallets" },
    { value: "500+", label: "500+ pallets" },
];

export const CITY_OPTIONS = [
    { value: "riyadh", label: "Riyadh" },
    { value: "jeddah", label: "Jeddah" },
    { value: "dammam", label: "Dammam" },
    { value: "madinah", label: "Madinah" },
    { value: "makkah", label: "Makkah" },
    { value: "doha", label: "Doha" },
];

export const BUSINESS_TYPE_OPTIONS = [
    { value: "retailer", label: "Retailer" },
    { value: "wholesaler", label: "Wholesaler" },
    { value: "distributor", label: "Distributor" },
    { value: "manufacturer", label: "Manufacturer" },
    { value: "ecommerce", label: "E-Commerce" },
    { value: "other", label: "Other" },
];

export const COUNTRY_OPTIONS = [
    { value: "saudi_arabia", label: "Saudi Arabia" },
    { value: "uae", label: "United Arab Emirates" },
    { value: "bahrain", label: "Bahrain" },
    { value: "kuwait", label: "Kuwait" },
    { value: "oman", label: "Oman" },
    { value: "qatar", label: "Qatar" },
];

// ─── Valdaton Rules ────────────────────────────────────────────────────────────────── 

export const VALIDATION_RULES = {
    individual: {
        step1: {},
        step2: {},
        step3: {},
    },
    business: {
        step1: {},
        step2: {},
        step3: {},
        step4: {},
        step5: {},
    },
    warehouse: {
        step1: {},
        step2: {},
        step3: {},
        step4: {},
        step5: {},
        step6: {},
    }
};
