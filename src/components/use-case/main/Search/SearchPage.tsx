"use client";

import { getPublishedListingsApi, getPublishedListingsApi2_New } from "@/api/index.api";
import { X_DIMENSIONS } from "@/lib/constants";
import { MapComponent, SearchResults } from "@/lib/imports/components";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const DEMO_WAREHOUSES_LOCATIONS_FOR_MAPS = [
    {
        id: "1",
        name: "Warehouse 1",
        location: "Riyadh",
        lat: 24.713611,
        lng: 46.675,
        storageType: "FROZEN",
        price: "SAR 250",
    },
    {
        id: "2",
        name: "Warehouse 2",
        location: "Jeddah",
        lat: 21.543333,
        lng: 39.172222,
        storageType: "COLD",
        price: "SAR 250",
    },
    {
        id: "3",
        name: "Warehouse 3",
        location: "Dammam",
        lat: 26.420556,
        lng: 50.088333,
        storageType: "DRY",
        price: "SAR 150",
    },
    {
        id: "4",
        name: "Warehouse 4",
        location: "Abha",
        lat: 18.2117,
        lng: 42.5003,
        storageType: "AC",
        price: "SAR 200",
    },
    {
        id: "5",
        name: "Warehouse 5",
        location: "Jizan",
        lat: 17.358,
        lng: 42.5347,
        storageType: "DRY",
        price: "SAR 100",
    },
]

const SearchPage = () => {
    const searchParams = useSearchParams();
    const [publishedListings, setPublishedListings] = useState<any[]>([]);
    const [mapsWarehouseLocations, setMapsWarehouseLocations] = useState<any[]>([]);

    const filters = {
        location: searchParams.get("location") as string,
        storageType: {
            value: searchParams.get("storageType") as string,
            label: searchParams.get("storageType") as string,
        },
        capacity: {
            value: searchParams.get("capacity") as string,
            label: searchParams.get("capacity") as string,
        },
        duration: {
            value: searchParams.get("duration") as string,
            label: searchParams.get("duration") as string,
        },
    };

    useEffect(() => {
        // get api call with filters
        async function getPublishedListings() {
            const response = await getPublishedListingsApi2_New();
            if (response.data) {
                setPublishedListings(response.data);
                setMapsWarehouseLocations(() => [
                    response.mapsData.locations[0],

                ])
            }
        }

        getPublishedListings();

    }, [filters]);

    return (
        <div className={`h-screen flex p-2 `}>
            <div className=" w-[400px] p-6 overflow-auto">
                <SearchResults filters={filters} />
            </div>
            <div className="grow">
                <MapComponent warehouses={mapsWarehouseLocations} />
            </div>
        </div>
    );
};

export default SearchPage;