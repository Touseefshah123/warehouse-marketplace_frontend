"use client";

import { useEffect, useState } from "react";
import { PropertyCardComponent_Compressed } from "@/components/common/PropertyCardComponent";
import { CONTENT } from "@/lib/constants";
import SelectComponent from "@/components/common/SelectComponent";
import FadeIntoView from "@/components/common/animations/FadeIntoView";
import StyledDivider from "@/components/common/StyledDivider";
import { FilterIcon, FilterX, X } from "lucide-react";
import { getPublishedListingsApi, getPublishedListingsApi2_New, GetPublishedListingsParams } from "@/api/discovery/search.api";
import { STORAGE_TYPE_OPTIONS } from "@/lib/constants/auth.constants";
import { toast } from "sonner";
import { useRef } from "react";
import DotLoader from "@/components/common/microComponents/DotLoader";

enum StorageType {
  COLD = "COLD",
  DRY = "DRY",
  FROZEN = "FROZEN",
}

interface SearchResultsProps {
  onWarehouseHover?: (id: string | null) => void;
  hoveredWarehouseId?: string | null;
  filters?: {
    location: string;
    storageType: {
      value: string;
      label: string;
    };
    capacity: {
      value: string;
      label: string;
    };
    duration: {
      value: string;
      label: string;
    };
  };
}

export default function SearchResults({
  onWarehouseHover,
  hoveredWarehouseId,
  filters,
}: SearchResultsProps) {

  const [publishedListings, setPublishedListings] = useState<any[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState<{
    location: string;
    storageType: StorageType | undefined;
    capacity: string;
    duration: string;
  }>({
    location: filters?.location || "",
    storageType: filters?.storageType.value as StorageType,
    capacity: filters?.capacity.value || "",
    duration: filters?.duration.value || "",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const ITEMS_PER_PAGE = 10;

  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // useEffect(() => {
  //   async function getPublishedListings() {
  //     const params = {
  //       location: selectedFilters.location,
  //       storageType: selectedFilters.storageType,
  //       capacity: Number(selectedFilters.capacity),
  //       duration: Number(selectedFilters.duration),
  //     };
  //     const response = await getPublishedListingsApi(params);
  //     if (response.data) {
  //       setPublishedListings(response.data);
  //       console.log("Published Listings :", response.data);
  //     }
  //   }

  //   getPublishedListings();
  // }, [selectedFilters]);

  // const isResettingRef = useRef(false);
  const isFetchingRef = useRef(false);

  // Keep ref in sync with state
  useEffect(() => {
    isFetchingRef.current = isFetching;
  }, [isFetching]);

  // Reset everything when filters change
  useEffect(() => {
    setCurrentPage(1);
    setHasMore(true);
  }, [selectedFilters]);

  // Single effect driven by BOTH currentPage and selectedFilters
  useEffect(() => {
    const controller = new AbortController();

    async function getPublishedListings() {
      if (isFetchingRef.current) return;

      isFetchingRef.current = true;
      setIsFetching(true);

      const params = {
        location: selectedFilters.location,
        storageType: selectedFilters.storageType,
        capacity: Number(selectedFilters.capacity),
        duration: Number(selectedFilters.duration),
        page: currentPage,
        limit: ITEMS_PER_PAGE,
      };

      try {
        const response = await getPublishedListingsApi2_New(params);
        if (!controller.signal.aborted && response.data) {
          setPublishedListings((prev) =>
            // page 1 = fresh load, replace entire list
            currentPage === 1
              ? response.data
              : (() => {
                const existingIds = new Set(prev.map((item) => item.id));
                return [...prev, ...response.data.filter((item: any) => !existingIds.has(item.id))];
              })()
          );
          setHasMore(response.pagination.page < response.pagination.totalPages);
        }
      } catch (error) {
        if (!controller.signal.aborted) toast.error("Error fetching listings");
      } finally {
        if (!controller.signal.aborted) {
          isFetchingRef.current = false;
          setIsFetching(false);
        }
      }
    }

    getPublishedListings();
    return () => controller.abort();
  }, [currentPage, selectedFilters]); // ← both together

  const sentinelRef = useRef<HTMLDivElement>(null);

  // 
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isFetchingRef.current) {
          setCurrentPage((prev) => prev + 1);
        }
      },
      { threshold: 1.0 }
    );

    if (sentinelRef.current) observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasMore]); // ← removed isFetching from deps, now uses ref instead

  const handleFilterChange = async (filterType: string, value: string) => {
    setSelectedFilters((prev) => ({ ...prev, [filterType]: value }));

    // need to update data by api call
    try {
      const params = {
        location: selectedFilters.location,
        storageType: selectedFilters.storageType,
        capacity: Number(selectedFilters.capacity),
        duration: Number(selectedFilters.duration),
      };
      // const response = await getPublishedListingsApi(params);
      // if (response.data) {
      //   setPublishedListings(response.data);
      //   console.log("Published Listings :", response.data);
      // }
    } catch (error) {
      toast.error("Error fetching published listings");
    }
  };

  const handleClearFilters = async () => {
    setSelectedFilters({
      location: "",
      storageType: undefined,
      capacity: "",
      duration: "",
    });
    setShowFilters(false);
    // ✅ No need to manually re-fetch here — the selectedFilters
    // reset useEffect will reset the list and trigger a fresh fetch
    // via the currentPage useEffect automatically.
  };

  const handleCardHover = (id: string | null) => {
    if (onWarehouseHover) {
      onWarehouseHover(id);
    }
  };

  return (
    <FadeIntoView>
      <div className="flex flex-col lg:flex-row gap-2 justify-between lg:items-center">
        <strong className="text-lg">
          {publishedListings.length} Results found
        </strong>
        <div className="flex gap-2 items-center">
          {(showFilters && (selectedFilters.location || selectedFilters.storageType || selectedFilters.capacity || selectedFilters.duration)) &&
            <button
              className={` p-1 text-sm text-red-700 rounded-full bg-red-100`}
              onClick={handleClearFilters}>
              {/* <FilterX size={16} /> */}
              <X size={16} />
            </button>
          }
          <button
            className={`p-2 rounded-md bg-primary text-white`}
            onClick={() => setShowFilters(!showFilters)}>
            <FilterIcon size={16} />
          </button>
        </div>

      </div>
      {showFilters && <div className="pt-4 space-y-2">
        <SelectComponent
          className=""
          placeholder="Storage Type"
          value={selectedFilters.storageType}
          options={STORAGE_TYPE_OPTIONS}
          onValueChange={(value) => handleFilterChange("storageType", value)}
        />
        <SelectComponent
          className=""
          placeholder="Capacity"
          value={selectedFilters.capacity}
          options={CONTENT.HOME.HERO.OPTIONS.CAPACITY.map((capacity) => ({
            value: capacity,
            label: capacity,
          }))}
          onValueChange={(value) => handleFilterChange("capacity", value)}
        />
        <SelectComponent
          className=""
          placeholder="Duration"
          value={selectedFilters.duration}
          options={CONTENT.HOME.HERO.OPTIONS.DURATION.map((duration) => ({
            value: duration,
            label: duration,
          }))}
          onValueChange={(value) => handleFilterChange("duration", value)}
        />
      </div>}
      <div className="my-3">
        <StyledDivider />
      </div>
      <div className="grid grid-cols-1 gap-6">
        {publishedListings.map((warehouse) => {
          const { id, images, specs, location, metaData } = warehouse;

          // ✅ name: from metaData or location.name
          const title = metaData?.name || location?.name || "Unnamed Facility";

          // ✅ image: same shape, just first element
          const image = {
            src: images?.[0]?.imageUrl || "",
            alt: title,
          };

          // ✅ all specs now nested under specs.*
          const pricePerMonth = specs?.pricing?.pricePerPalletPerMonth;
          const storageType = specs?.storage?.storageType;
          const pelletCount = specs?.capacity?.availablePalletCapacity;

          return (
            <div
              key={id}
              onMouseEnter={() => handleCardHover(id)}
              onMouseLeave={() => handleCardHover(null)}
              className={`transition-all duration-300 rounded-2xl ${hoveredId === id
                ? "ring-4 ring-[#0a6847] ring-opacity-50 scale-[1.02]"
                : ""
                }`}
            >
              <PropertyCardComponent_Compressed
                id={id}
                image={image}
                title={title}
                pricePerMonth={pricePerMonth}
                ratings={warehouse.ratingAndReviews?.averageRating ?? 4.5}
                ratedByTotal={warehouse.ratingAndReviews?.total ?? 0}
                storage={storageType}
                pelletCount={pelletCount}
              />
            </div>
          );
        })}
        {/* Sentinel - sits invisibly at the bottom */}
        <div ref={sentinelRef} style={{ height: "1px" }} />

        {isFetching && (
          <div className="flex justify-center items-center py-6">
            {/* <div className="w-8 h-8 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin" /> */}
            <DotLoader size="sm" color="default" />
          </div>
        )}

        {!hasMore && publishedListings.length > 0 && (
          <p className="text-center text-primary/40 py-4 text-sm">No more listings</p>
        )}

      </div>
    </FadeIntoView>
  );
}


// id,
//   image,
//   title,
//   ratings,
//   ratedByTotal,
//   storage,
//   pelletCount,
//   pricePerMonth,