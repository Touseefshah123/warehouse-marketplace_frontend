"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Clock, Info, Sparkles } from "lucide-react";
import StyledDivider from "@/components/common/StyledDivider";
import { TextInput, SelectInput, Checkbox } from "@/lib/imports/components";
import { TextAreaInput } from "@/components/common/microComponents/TextAreaInput";

interface FormState {
    pickupType: string;
    pickupLocation: string;
    destinationType: string;
    destinationLocation: string;
    preferredPickupDate: string;
    deliveryPriority: string;
    inventoryType: string;
    palletCount: string;
    estimatedWeight: string;
    estimatedVolume: string;
    skuReference: string;
    expiryDate: string;
    temperatureRequirement: string;
    isFragile: boolean;
    isHazardous: boolean;
    isLiftgateRequired: boolean;
    specialInstructions: string;
    inventorySelection: string;
    preferredVehicleType: string;
    bidAcceptanceMethod: string;
    maxBudget: string;
}

const INITIAL_FORM: FormState = {
    pickupType: "Business Address",
    pickupLocation: "123 Street Name, Area, City, Zip Code",
    destinationType: "Warehouse",
    destinationLocation: "Riyadh North Facility (Industrial Zone, Riyadh)",
    preferredPickupDate: "2026-05-31",
    deliveryPriority: "Standard",
    inventoryType: "",
    palletCount: "",
    estimatedWeight: "",
    estimatedVolume: "",
    skuReference: "",
    expiryDate: "2030-05-31",
    temperatureRequirement: "",
    isFragile: false,
    isHazardous: false,
    isLiftgateRequired: false,
    specialInstructions: "",
    inventorySelection: "",
    preferredVehicleType: "",
    bidAcceptanceMethod: "",
    maxBudget: "",
};

const INITIAL_ERRORS: Record<keyof FormState, string> = {
    pickupType: "",
    pickupLocation: "",
    destinationType: "",
    destinationLocation: "",
    preferredPickupDate: "",
    deliveryPriority: "",
    inventoryType: "",
    palletCount: "",
    estimatedWeight: "",
    estimatedVolume: "",
    skuReference: "",
    expiryDate: "",
    temperatureRequirement: "",
    isFragile: "",
    isHazardous: "",
    isLiftgateRequired: "",
    specialInstructions: "",
    inventorySelection: "",
    preferredVehicleType: "",
    bidAcceptanceMethod: "",
    maxBudget: "",
};

type ShipmentType = "Inbound" | "Outbound";

const VALIDATION_RULES: Record<
    keyof FormState,
    { test: (v: any) => boolean; message: string; appliesTo?: "Inbound" | "Outbound" | "Both" }[]
> = {
    pickupType: [{ test: (v) => !!v, message: "Required field", appliesTo: "Both" }],
    pickupLocation: [{ test: (v) => !!v, message: "Required field", appliesTo: "Both" }],
    destinationType: [{ test: (v) => !!v, message: "Required field", appliesTo: "Both" }],
    destinationLocation: [{ test: (v) => !!v, message: "Required field", appliesTo: "Both" }],
    preferredPickupDate: [
        { test: (v) => !!v, message: "Required field", appliesTo: "Both" },
        {
            test: (v) => {
                if (!v) return true;
                const selected = new Date(v + "T00:00:00");
                const today = new Date(new Date().setHours(0, 0, 0, 0));
                return selected >= today;
            },
            message: "Pickup date must not be in the past.",
            appliesTo: "Both"
        }
    ],
    deliveryPriority: [{ test: (v) => !!v, message: "Required field", appliesTo: "Both" }],
    preferredVehicleType: [{ test: (v) => !!v, message: "Required field", appliesTo: "Both" }],
    bidAcceptanceMethod: [{ test: (v) => !!v, message: "Required field", appliesTo: "Both" }],
    maxBudget: [
        {
            test: (v) => {
                if (!v) return true;
                return !isNaN(Number(v)) && Number(v) > 0;
            },
            message: "Max budget must be a positive number.",
            appliesTo: "Both"
        }
    ],
    inventoryType: [{ test: (v) => !!v, message: "Required field", appliesTo: "Inbound" }],
    palletCount: [
        { test: (v) => !!v, message: "Required field", appliesTo: "Inbound" },
        { test: (v) => !isNaN(Number(v)) && Number(v) > 0 && Number.isInteger(Number(v)), message: "Must be a positive integer.", appliesTo: "Inbound" }
    ],
    estimatedWeight: [
        { test: (v) => !!v, message: "Required field", appliesTo: "Inbound" },
        { test: (v) => !isNaN(Number(v)) && Number(v) > 0, message: "Must be a positive number.", appliesTo: "Inbound" }
    ],
    estimatedVolume: [
        { test: (v) => !!v, message: "Required field", appliesTo: "Inbound" },
        { test: (v) => !isNaN(Number(v)) && Number(v) > 0, message: "Must be a positive number.", appliesTo: "Inbound" }
    ],
    expiryDate: [
        {
            test: (v) => {
                if (!v) return true;
                const selected = new Date(v + "T00:00:00");
                const today = new Date(new Date().setHours(0, 0, 0, 0));
                return selected > today;
            },
            message: "Expiry date must be in the future.",
            appliesTo: "Inbound"
        }
    ],
    temperatureRequirement: [{ test: (v) => !!v, message: "Required field", appliesTo: "Inbound" }],
    inventorySelection: [{ test: (v) => !!v, message: "Required field", appliesTo: "Outbound" }],
    skuReference: [],
    specialInstructions: [],
    isFragile: [],
    isHazardous: [],
    isLiftgateRequired: [],
};

export default function ShipmentRequestView() {
    const router = useRouter();
    const [shipmentType, setShipmentType] = useState<ShipmentType>("Inbound");
    const [form, setForm] = useState<FormState>(INITIAL_FORM);
    const [errors, setErrors] = useState<Record<keyof FormState, string>>(INITIAL_ERRORS);

    const validateField = (field: keyof FormState, value: any, currentType: ShipmentType): string => {
        const rules = VALIDATION_RULES[field];
        if (!rules) return "";

        for (const rule of rules) {
            if (rule.appliesTo === "Both" || rule.appliesTo === currentType) {
                if (!rule.test(value)) {
                    return rule.message;
                }
            }
        }
        return "";
    };

    const validateAll = (): boolean => {
        const newErrors = { ...INITIAL_ERRORS };
        let isValid = true;
        (Object.keys(form) as Array<keyof FormState>).forEach((key) => {
            const err = validateField(key, form[key], shipmentType);
            if (err) {
                newErrors[key] = err;
                isValid = false;
            }
        });
        setErrors(newErrors);
        return isValid;
    };

    const handleTypeChange = (type: ShipmentType) => {
        setShipmentType(type);
        setErrors(INITIAL_ERRORS);
        if (type === "Inbound") {
            setForm((prev) => ({
                ...prev,
                pickupType: "Business Address",
                pickupLocation: "123 Street Name, Area, City, Zip Code",
                destinationType: "Warehouse",
                destinationLocation: "Riyadh North Facility (Industrial Zone, Riyadh)",
            }));
        } else {
            setForm((prev) => ({
                ...prev,
                pickupType: "Warehouse",
                pickupLocation: "Riyadh North Facility (Industrial Zone, Riyadh)",
                destinationType: "Business Address",
                destinationLocation: "123 Street Name, Area, City, Zip Code",
            }));
        }
    };

    const handleChange = (field: keyof FormState, value: any) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        const err = validateField(field, value, shipmentType);
        setErrors((prev) => ({ ...prev, [field]: err }));
    };

    const handleSubmit = (e: React.FormEvent, isDraft: boolean) => {
        e.preventDefault();
        if (!isDraft) {
            if (!validateAll()) return;
        }
        router.push("/customer/operations");
    };

    return (
        <div className="flex flex-col gap-6 w-full max-w-[1400px] mx-auto text-slate-800 bg-amber-100">
            {/* Top Header Section */}
            <div className="flex items-start gap-4">
                <Link
                    href="/customer/operations"
                    className="mt-1 flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-[#0a6847] transition-all cursor-pointer"
                >
                    <ArrowLeft size={18} />
                </Link>
                <div className="flex flex-col">
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">New Shipment Request</h1>
                    <p className="text-gray-500 text-sm md:text-base mt-1">
                        Create inbound or outbound shipment requests and receive transport bids from verified transport providers.
                    </p>
                </div>
            </div>

            {/* Main Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-2">
                {/* Left Side: Form Container */}
                <div className="lg:col-span-8 bg-white border border-slate-200 shadow-sm rounded-2xl p-6 md:p-8 space-y-8">
                    {/* Shipment Type Selector */}
                    <div className="space-y-3">
                        <span className="text-sm font-semibold text-[#0a6847] block">Shipment Type</span>
                        <div className="flex w-full bg-[#f1f5f9] rounded-xl p-1.5 transition-all">
                            <button
                                type="button"
                                onClick={() => handleTypeChange("Inbound")}
                                className={`flex-1 py-3 text-center text-sm font-semibold rounded-lg transition-all duration-200 ${shipmentType === "Inbound"
                                    ? "bg-[#0a6847] text-white shadow-sm"
                                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                                    }`}
                            >
                                Inbound
                            </button>
                            <button
                                type="button"
                                onClick={() => handleTypeChange("Outbound")}
                                className={`flex-1 py-3 text-center text-sm font-semibold rounded-lg transition-all duration-200 ${shipmentType === "Outbound"
                                    ? "bg-[#0a6847] text-white shadow-sm"
                                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                                    }`}
                            >
                                Outbound
                            </button>
                        </div>
                        <p className="text-xs text-slate-400 italic mt-1 font-normal transition-all">
                            {shipmentType === "Inbound"
                                ? "Send inventory into warehouse storage from a supplier, customer location, or another warehouse."
                                : "Dispatch inventory from warehouse storage to a customer, retail location, or another warehouse."}
                        </p>
                    </div>

                    <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-8">
                        {/* Section 1: Pickup & Destination */}
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <h3 className="text-xl font-bold text-gray-900">Pickup & Destination</h3>
                                <StyledDivider />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
                                <SelectInput
                                    label="Pickup Type"
                                    value={form.pickupType}
                                    onValueChange={(val) => handleChange("pickupType", val)}
                                    error={errors.pickupType}
                                    placeholder="Select Pickup Type"
                                    options={shipmentType === "Inbound" ? [
                                        { label: "Business Address", value: "Business Address" },
                                        { label: "Warehouse", value: "Warehouse" },
                                        { label: "Seaport / Airport", value: "Port" },
                                    ] : [
                                        { label: "Warehouse", value: "Warehouse" },
                                        { label: "Business Address", value: "Business Address" },
                                    ]}
                                />
                                <SelectInput
                                    label="Pickup Location"
                                    value={form.pickupLocation}
                                    onValueChange={(val) => handleChange("pickupLocation", val)}
                                    error={errors.pickupLocation}
                                    placeholder="Select Pickup Location"
                                    options={shipmentType === "Inbound" ? [
                                        { label: "123 Street Name, Area, City, Zip Code", value: "123 Street Name, Area, City, Zip Code" },
                                        { label: "456 Supplier Road, Industrial Park, Dammam", value: "456 Supplier Road, Industrial Park, Dammam" },
                                        { label: "789 Port Terminal, Jeddah Port", value: "789 Port Terminal, Jeddah Port" },
                                    ] : [
                                        { label: "Riyadh North Facility (Industrial Zone, Riyadh)", value: "Riyadh North Facility (Industrial Zone, Riyadh)" },
                                        { label: "Jeddah South Hub, Industrial District", value: "Jeddah South Hub, Industrial District" },
                                        { label: "Dammam Central Logistics Depot", value: "Dammam Central Logistics Depot" },
                                    ]}
                                />
                                <SelectInput
                                    label="Destination Type"
                                    value={form.destinationType}
                                    onValueChange={(val) => handleChange("destinationType", val)}
                                    error={errors.destinationType}
                                    placeholder="Select Destination Type"
                                    options={shipmentType === "Inbound" ? [
                                        { label: "Warehouse", value: "Warehouse" },
                                        { label: "Business Address", value: "Business Address" },
                                    ] : [
                                        { label: "Business Address", value: "Business Address" },
                                        { label: "Warehouse", value: "Warehouse" },
                                        { label: "Seaport / Airport", value: "Port" },
                                    ]}
                                />
                                <SelectInput
                                    label="Destination Location"
                                    value={form.destinationLocation}
                                    onValueChange={(val) => handleChange("destinationLocation", val)}
                                    error={errors.destinationLocation}
                                    placeholder="Select Destination Location"
                                    options={shipmentType === "Inbound" ? [
                                        { label: "Riyadh North Facility (Industrial Zone, Riyadh)", value: "Riyadh North Facility (Industrial Zone, Riyadh)" },
                                        { label: "Jeddah South Hub, Industrial District", value: "Jeddah South Hub, Industrial District" },
                                        { label: "Dammam Central Logistics Depot", value: "Dammam Central Logistics Depot" },
                                    ] : [
                                        { label: "123 Street Name, Area, City, Zip Code", value: "123 Street Name, Area, City, Zip Code" },
                                        { label: "456 Supplier Road, Industrial Park, Dammam", value: "456 Supplier Road, Industrial Park, Dammam" },
                                        { label: "789 Port Terminal, Jeddah Port", value: "789 Port Terminal, Jeddah Port" },
                                    ]}
                                />
                                <TextInput
                                    label="Preferred Pickup Date"
                                    type="date"
                                    value={form.preferredPickupDate}
                                    onChange={(e) => handleChange("preferredPickupDate", e.target.value)}
                                    error={errors.preferredPickupDate}
                                />
                                <SelectInput
                                    label="Delivery Priority"
                                    value={form.deliveryPriority}
                                    onValueChange={(val) => handleChange("deliveryPriority", val)}
                                    error={errors.deliveryPriority}
                                    placeholder="Select Delivery Priority"
                                    options={[
                                        { label: "Standard", value: "Standard" },
                                        { label: "Express (Urgent)", value: "Express" },
                                        { label: "Economy", value: "Economy" },
                                    ]}
                                />
                            </div>
                        </div>

                        {/* Section 2: Inventory Details */}
                        <div className="space-y-4 animate-fadeIn">
                            <div className="space-y-1">
                                <h3 className="text-xl font-bold text-gray-900">Inventory Details</h3>
                                <StyledDivider />
                            </div>

                            {shipmentType === "Inbound" ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
                                    <SelectInput
                                        label="Inventory Type"
                                        value={form.inventoryType}
                                        onValueChange={(val) => handleChange("inventoryType", val)}
                                        error={errors.inventoryType}
                                        placeholder="Select Inventory Type"
                                        options={[
                                            { label: "Standard Pallets", value: "Standard Pallets" },
                                            { label: "Euro Pallets", value: "Euro Pallets" },
                                            { label: "Cold Storage Crates", value: "Cold Storage Crates" },
                                            { label: "Loose Boxes", value: "Loose Boxes" },
                                        ]}
                                    />
                                    <TextInput
                                        label="Number of Pallets"
                                        type="number"
                                        placeholder="Enter Number of Pallets"
                                        value={form.palletCount}
                                        onChange={(e) => handleChange("palletCount", e.target.value)}
                                        error={errors.palletCount}
                                    />
                                    <TextInput
                                        label="Estimated Weight (kg)"
                                        type="number"
                                        placeholder="Enter Estimated Weight"
                                        value={form.estimatedWeight}
                                        onChange={(e) => handleChange("estimatedWeight", e.target.value)}
                                        error={errors.estimatedWeight}
                                    />
                                    <TextInput
                                        label="Estimated Volume (m³)"
                                        type="number"
                                        placeholder="Enter Estimated Volume"
                                        value={form.estimatedVolume}
                                        onChange={(e) => handleChange("estimatedVolume", e.target.value)}
                                        error={errors.estimatedVolume}
                                    />
                                    <TextInput
                                        label="Batch / SKU Reference (Optional)"
                                        type="text"
                                        placeholder="Enter Batch / SKU Reference"
                                        value={form.skuReference}
                                        onChange={(e) => handleChange("skuReference", e.target.value)}
                                        error={errors.skuReference}
                                    />
                                    <TextInput
                                        label="Expiry Date (Optional)"
                                        type="date"
                                        value={form.expiryDate}
                                        onChange={(e) => handleChange("expiryDate", e.target.value)}
                                        error={errors.expiryDate}
                                    />
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 gap-6 relative">
                                    <SelectInput
                                        label="Inventory Selection"
                                        value={form.inventorySelection}
                                        onValueChange={(val) => handleChange("inventorySelection", val)}
                                        error={errors.inventorySelection}
                                        placeholder="Select Inventory"
                                        options={[
                                            { label: "Riyadh Batch A-12 (200 Pallets - Frozen Foods)", value: "Riyadh Batch A-12 (200 Pallets - Frozen Foods)" },
                                            { label: "Riyadh Batch B-09 (45 Pallets - Electronics)", value: "Riyadh Batch B-09 (45 Pallets - Electronics)" },
                                            { label: "Riyadh Batch C-44 (110 Pallets - Pharmaceuticals)", value: "Riyadh Batch C-44 (110 Pallets - Pharmaceuticals)" },
                                        ]}
                                    />
                                </div>
                            )}
                        </div>

                        {/* Section 3: Handling & Compliance (ONLY for Inbound) */}
                        {shipmentType === "Inbound" && (
                            <div className="space-y-4 animate-slideDown">
                                <div className="space-y-1">
                                    <h3 className="text-xl font-bold text-gray-900">Handling & Compliance</h3>
                                    <StyledDivider />
                                </div>

                                <div className="space-y-6">
                                    <div className="relative">
                                        <SelectInput
                                            label="Temperature Requirement"
                                            value={form.temperatureRequirement}
                                            onValueChange={(val) => handleChange("temperatureRequirement", val)}
                                            error={errors.temperatureRequirement}
                                            placeholder="Select Temperature"
                                            options={[
                                                { label: "Ambient (15°C to 25°C)", value: "Ambient (15°C to 25°C)" },
                                                { label: "Chilled (2°C to 8°C)", value: "Chilled (2°C to 8°C)" },
                                                { label: "Frozen (-18°C or below)", value: "Frozen (-18°C or below)" },
                                                { label: "Deep Freeze (-25°C)", value: "Deep Freeze (-25°C)" },
                                            ]}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-1">
                                        <Checkbox
                                            label="Fragile"
                                            checked={form.isFragile}
                                            onChange={(e) => handleChange("isFragile", e.target.checked)}
                                        />
                                        <Checkbox
                                            label="Hazardous Materials"
                                            checked={form.isHazardous}
                                            onChange={(e) => handleChange("isHazardous", e.target.checked)}
                                        />
                                        <Checkbox
                                            label="Liftgate Required"
                                            checked={form.isLiftgateRequired}
                                            onChange={(e) => handleChange("isLiftgateRequired", e.target.checked)}
                                        />
                                    </div>

                                    <div className="flex flex-col gap-2">
                                        <label className="text-[14px] font-medium text-primary ml-0.5 mb-2">Special Instructions</label>
                                        <TextAreaInput
                                            rows={4}
                                            placeholder="Type here..."
                                            value={form.specialInstructions}
                                            onChange={(e) => handleChange("specialInstructions", e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Section 4: Transport Preferences */}
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <h3 className="text-xl font-bold text-gray-900">Transport Preferences</h3>
                                <StyledDivider />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                                <SelectInput
                                    label="Preferred Vehicle Type"
                                    value={form.preferredVehicleType}
                                    onValueChange={(val) => handleChange("preferredVehicleType", val)}
                                    error={errors.preferredVehicleType}
                                    placeholder="Select Vehicle Type"
                                    options={[
                                        { label: "Dry Van", value: "Dry Van" },
                                        { label: "Reefer (Refrigerated)", value: "Reefer (Refrigerated)" },
                                        { label: "Flatbed", value: "Flatbed" },
                                        { label: "Box Truck", value: "Box Truck" },
                                    ]}
                                />
                                <SelectInput
                                    label="Bid Acceptance Method"
                                    value={form.bidAcceptanceMethod}
                                    onValueChange={(val) => handleChange("bidAcceptanceMethod", val)}
                                    error={errors.bidAcceptanceMethod}
                                    placeholder="Select Method"
                                    options={[
                                        { label: "Instant Book", value: "Instant Book" },
                                        { label: "Auction / Bidding", value: "Auction / Bidding" },
                                        { label: "Manual Review", value: "Manual Review" },
                                    ]}
                                />
                                <TextInput
                                    label="Maximum Budget (SAR) (Optional)"
                                    type="number"
                                    placeholder="###"
                                    value={form.maxBudget}
                                    onChange={(e) => handleChange("maxBudget", e.target.value)}
                                    error={errors.maxBudget}
                                />
                            </div>
                        </div>

                        {/* Bottom Actions Row */}
                        <div className="flex flex-row items-center justify-between pt-6 border-t border-slate-100">
                            <button
                                type="button"
                                onClick={(e) => handleSubmit(e, true)}
                                className="px-6 py-3 border border-[#0a6847] text-[#0a6847] hover:bg-[#0a6847]/5 hover:border-[#085036] font-semibold text-sm rounded-xl transition-all cursor-pointer shadow-xs active:scale-95"
                            >
                                Save as Draft
                            </button>

                            <button
                                type="submit"
                                className="px-8 py-3 bg-[#0a6847] hover:bg-[#085036] text-white font-semibold text-sm rounded-xl transition-all cursor-pointer shadow-md hover:shadow-lg active:scale-95 flex items-center gap-2"
                            >
                                Continue
                            </button>
                        </div>

                    </form>
                </div>


                {/* Right Side: Visual Route Map Illustration Card */}
                <div className="lg:col-span-4  space-y-4 bg-blue-100 p-2">
                    {false && <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-4 md:p-5 flex flex-col h-[520px] overflow-hidden relative">

                        {/* Map Frame Header */}
                        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                            <div className="flex items-center gap-2 text-slate-800">
                                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                                <span className="text-xs font-bold tracking-wide uppercase text-slate-500">Live Route Preview</span>
                            </div>
                            <div className="text-[10px] bg-sky-50 text-sky-700 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">Riyadh Hub</div>
                        </div>

                        {/* Styled Riyadh Vector Map Container */}
                        {false && <div className="flex-1 bg-slate-50 rounded-xl mt-3 relative overflow-hidden shadow-inner border border-slate-100">

                            {/* Map SVG Road Visualizer */}
                            <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                                {/* Standard grid background lines for styled map look */}
                                <defs>
                                    <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                                        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#f1f5f9" strokeWidth="1.5" />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#grid)" />

                                {/* Highly aesthetic Riyadh vector city roads (styled light lines) */}
                                {/* Ring Road 1 */}
                                <path d="M -20,150 Q 150,80 320,150 T 600,150" fill="none" stroke="#e2e8f0" strokeWidth="4" />
                                <path d="M -20,150 Q 150,80 320,150 T 600,150" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeDasharray="5, 3" />

                                {/* Highway 2 */}
                                <path d="M 80,-20 L 80,600" fill="none" stroke="#e2e8f0" strokeWidth="5" />
                                <path d="M 80,-20 L 80,600" fill="none" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="8, 4" />

                                {/* Diagonal Bypass */}
                                <path d="M -50,-50 L 500,500" fill="none" stroke="#e2e8f0" strokeWidth="3" />

                                {/* Sub grid streets */}
                                <path d="M 30,50 L 400,50" fill="none" stroke="#e2e8f0" strokeWidth="2" />
                                <path d="M 30,120 L 400,120" fill="none" stroke="#e2e8f0" strokeWidth="2" />
                                <path d="M 220,10 L 220,400" fill="none" stroke="#e2e8f0" strokeWidth="2" />
                                <path d="M 290,10 L 290,400" fill="none" stroke="#e2e8f0" strokeWidth="2" />
                                <path d="M 10,250 L 400,250" fill="none" stroke="#e2e8f0" strokeWidth="2" />
                                <path d="M 10,320 L 400,320" fill="none" stroke="#e2e8f0" strokeWidth="2" />

                                {/* Riyadh Central Label */}
                                <text x="50%" y="42%" dominantBaseline="middle" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="bold" letterSpacing="2" className="opacity-75 select-none">
                                    RIYADH
                                </text>

                                {/* ACTIVE BLUE ROUTE PATH (Connecting Point A & Point B along roads) */}
                                {/* Path curves around beautifully from Bottom-Left (65, 230) to Top-Right (285, 75) */}
                                <path
                                    d="M 75,320 C 75,250 180,250 180,180 C 180,110 290,110 290,50"
                                    fill="none"
                                    stroke="#0284c7"
                                    strokeWidth="5.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="shadow-sm"
                                />

                                {/* Pulsing route glow micro-animation */}
                                <path
                                    d="M 75,320 C 75,250 180,250 180,180 C 180,110 290,110 290,50"
                                    fill="none"
                                    stroke="#38bdf8"
                                    strokeWidth="8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    opacity="0.3"
                                    className="animate-pulse"
                                />

                                {/* Animated moving dot on the route indicating delivery flow */}
                                <circle r="4.5" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5">
                                    <animateMotion
                                        path="M 75,320 C 75,250 180,250 180,180 C 180,110 290,110 290,50"
                                        dur="5s"
                                        repeatCount="indefinite"
                                        keyPoints={shipmentType === "Inbound" ? "0;1" : "1;0"}
                                        keyTimes="0;1"
                                    />
                                </circle>
                            </svg>

                            {/* Dynamic Pins Overlaid via Absolute CSS */}
                            {/* Green Truck Node is Pickup, Blue Node is Destination for Inbound */}
                            {/* Green Truck Node is Destination, Blue Node is Pickup for Outbound */}

                            {/* Node A (Bottom-Left Location: 75px from left, 320px from top) */}
                            <div
                                className="absolute transition-all duration-700 ease-in-out"
                                style={{ left: "75px", top: "320px", transform: "translate(-50%, -100%)" }}
                            >
                                {shipmentType === "Inbound" ? (
                                    // GREEN TRUCK PIN (Pickup)
                                    <div className="flex flex-col items-center group cursor-pointer">
                                        {/* Tooltip */}
                                        <div className="absolute bottom-full mb-2 bg-[#0a6847] text-white text-[10px] font-bold px-2 py-1 rounded shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                            Pickup: Supplier
                                        </div>
                                        {/* Pin Shape */}
                                        <div className="relative flex items-center justify-center">
                                            <div className="w-9 h-9 rounded-full bg-[#0a6847] border-2 border-white flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform active:scale-95">
                                                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V15a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17h5m10 0h-5" />
                                                </svg>
                                            </div>
                                            {/* Pulse Ring */}
                                            <span className="absolute -inset-1.5 rounded-full border border-[#0a6847] animate-ping opacity-20 pointer-events-none"></span>
                                        </div>
                                        {/* Stem of Pin */}
                                        <div className="w-1.5 h-2 bg-[#0a6847] -mt-0.5 shadow-md"></div>
                                    </div>
                                ) : (
                                    // BLUE WAREHOUSE PIN (Pickup for Outbound)
                                    <div className="flex flex-col items-center group cursor-pointer">
                                        {/* Tooltip */}
                                        <div className="absolute bottom-full mb-2 bg-[#0284c7] text-white text-[10px] font-bold px-2 py-1 rounded shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                            Pickup: Riyadh North Facility
                                        </div>
                                        {/* Pin Shape */}
                                        <div className="relative flex items-center justify-center">
                                            <div className="w-9 h-9 rounded-full bg-[#0284c7] border-2 border-white flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform active:scale-95">
                                                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                                </svg>
                                            </div>
                                            {/* Pulse Ring */}
                                            <span className="absolute -inset-1.5 rounded-full border border-[#0284c7] animate-ping opacity-25 pointer-events-none"></span>
                                        </div>
                                        {/* Stem of Pin */}
                                        <div className="w-1.5 h-2 bg-[#0284c7] -mt-0.5 shadow-md"></div>
                                    </div>
                                )}
                            </div>

                            {/* Node B (Top-Right Location: 290px from left, 50px from top) */}
                            <div
                                className="absolute transition-all duration-700 ease-in-out"
                                style={{ left: "290px", top: "50px", transform: "translate(-50%, -100%)" }}
                            >
                                {shipmentType === "Inbound" ? (
                                    // BLUE WAREHOUSE PIN (Destination for Inbound)
                                    <div className="flex flex-col items-center group cursor-pointer">
                                        {/* Tooltip */}
                                        <div className="absolute bottom-full mb-2 bg-[#0284c7] text-white text-[10px] font-bold px-2 py-1 rounded shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                            Destination: Riyadh North Facility
                                        </div>
                                        {/* Pin Shape */}
                                        <div className="relative flex items-center justify-center">
                                            <div className="w-9 h-9 rounded-full bg-[#0284c7] border-2 border-white flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform active:scale-95">
                                                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                                </svg>
                                            </div>
                                            {/* Pulse Ring */}
                                            <span className="absolute -inset-1.5 rounded-full border border-[#0284c7] animate-ping opacity-25 pointer-events-none"></span>
                                        </div>
                                        {/* Stem of Pin */}
                                        <div className="w-1.5 h-2 bg-[#0284c7] -mt-0.5 shadow-md"></div>
                                    </div>
                                ) : (
                                    // GREEN TRUCK PIN (Destination for Outbound)
                                    <div className="flex flex-col items-center group cursor-pointer">
                                        {/* Tooltip */}
                                        <div className="absolute bottom-full mb-2 bg-[#0a6847] text-white text-[10px] font-bold px-2 py-1 rounded shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                            Destination: Customer
                                        </div>
                                        {/* Pin Shape */}
                                        <div className="relative flex items-center justify-center">
                                            <div className="w-9 h-9 rounded-full bg-[#0a6847] border-2 border-white flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform active:scale-95">
                                                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V15a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17h5m10 0h-5" />
                                                </svg>
                                            </div>
                                            {/* Pulse Ring */}
                                            <span className="absolute -inset-1.5 rounded-full border border-[#0a6847] animate-ping opacity-20 pointer-events-none"></span>
                                        </div>
                                        {/* Stem of Pin */}
                                        <div className="w-1.5 h-2 bg-[#0a6847] -mt-0.5 shadow-md"></div>
                                    </div>
                                )}
                            </div>

                        </div>}

                        {/* Map Frame Footer Details */}
                        {/* <div className="mt-4 flex flex-col gap-2.5">
              <div className="flex items-center justify-between text-xs border-b border-slate-100 pb-2">
                <span className="text-slate-500 font-medium">Route Distance:</span>
                <span className="text-slate-800 font-semibold flex items-center gap-1">
                  <Sparkles size={12} className="text-amber-500" />
                  18.4 km
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Estimated Transit Time:</span>
                <span className="text-[#0a6847] font-semibold flex items-center gap-1">
                  <Clock size={12} />
                  25 mins (Standard Traffic)
                </span>
              </div>
            </div> */}

                    </div>}

                    {/* Quick Informational Tip Card */}
                    {/* <div className="bg-[#f0f9ff] border border-sky-100 rounded-2xl p-4 flex gap-3 text-sky-800">
            <Info size={20} className="text-sky-600 flex-shrink-0 mt-0.5" />
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-700">Logistics Tip</span>
              <p className="text-xs font-medium text-sky-900/80 leading-relaxed">
                Preferred Vehicle Type and Temperature requirements ensure we pair your shipment request with the most appropriate carrier capabilities. Outbound shipments load existing verified warehouse inventories automatically.
              </p>
            </div>
          </div> */}
                </div>

            </div>

        </div>
    );
}
