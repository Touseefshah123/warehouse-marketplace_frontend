"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { HandlingForm_INBOUND } from "../ShipmentFlows/HandlingForm_INBOUND";
import { HandlingForm_OUTBOUND } from "../ShipmentFlows/HandlingForm_OUTBOUND";
import { useBuyerBookings } from "@/hooks/buyer/buyerBookings.hooks";

interface FormState {
    pickupType: string;
    pickupLocation: string;
    destinationType: string;
    destinationLocation: string;
    preferredPickupDate: string;
    deliveryPriority: string;
    bookingNumber: string;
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
    bookingNumber: "",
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
    bookingNumber: "",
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
    bookingNumber: [{ test: (v) => !!v, message: "Required field", appliesTo: "Inbound" }],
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

const ShipmentHandlingRequestView = () => {
    const [shipmentType, setShipmentType] = useState<ShipmentType>("Inbound");

    const { data } = useBuyerBookings({ status: 'IN_PROGRESS' });
    const bookings = data?.data ?? [];

    const bookingOptions = bookings?.map((booking) => ({
        label: booking.referenceId,
        value: booking.id,
    }));

    const handleTypeChange = (type: ShipmentType) => {
        setShipmentType(type);
    };

    // BUYER creates a handling request saying 
    // INBOUND: prepare for x amount of pallets arriving on date z against Booking A, at an expected time having estimated volume and weight and SKU number (optional)
    // OUTBOUND: take x amount of pallets from Booking A, on date z at an expected  time 

    return (
        <div className="space-y-6">
            {/* Top Header Section */}
            <div className="flex items-start gap-4">
                <Link
                    href="/customer/operations"
                    className="mt-1 flex items-center justify-center w-8 h-8 rounded-sm bg-slate-100 hover:bg-slate-200 text-[#0a6847] transition-all cursor-pointer"
                >
                    <ArrowLeft size={18} />
                </Link>
                <div className="flex flex-col">
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Handling Request</h1>
                    <p className="text-gray-500 text-sm md:text-base mt-1">
                        Create inbound or outbound handling shipment requests to place items in warehouse and move them out.
                    </p>
                </div>
            </div>

            {/* Main Layout */}
            <div className="flex gap-4 mt-2">

                {/* Left Section: Steps */}
                <div className="grow bg-white max-w-[1080px] border border-slate-200 shadow-sm rounded-2xl p-6 md:p-8 space-y-8">

                    {/* Section 1: Handling Type Selection */}
                    <div className="space-y-3">
                        <span className="text-sm font-semibold text-[#0a6847] block">Handling Type</span>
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

                    {shipmentType === "Inbound" ? (
                        <HandlingForm_INBOUND bookingOptions={bookingOptions} />
                    ) : (
                        <HandlingForm_OUTBOUND bookingOptions={bookingOptions} />
                    )}
                </div>

                <div className="sticky top-20 h-10 w-84"></div>
            </div>
        </div>
    )
};

export default ShipmentHandlingRequestView;

