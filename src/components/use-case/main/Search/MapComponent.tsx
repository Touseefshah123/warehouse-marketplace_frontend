"use client";

import { useEffect, useState, useCallback } from "react";
import {
  GoogleMap,
  Marker,
  InfoWindow,
  useJsApiLoader,
} from "@react-google-maps/api";

// Replace with your Google Maps API key
const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

interface MapComponentProps {
  warehouses?: Array<{
    id: string;
    name: string;
    lat: number;
    lng: number;
    price: string;
    storageType?: string;
  }>;
  center?: { lat: number; lng: number };
  zoom?: number;
  zoomControl?: boolean;
  showingResults?: boolean;
  onMarkerClick?: (warehouseId: string) => void;
}

const mapContainerStyle = {
  width: "100%",
  height: "100%",
};



const MapComponent = ({
  warehouses = [],
  center = { lat: 24.7136, lng: 46.6753 }, // Riyadh, Saudi Arabia
  zoom = 11,
  zoomControl = true,
  showingResults = false,
  onMarkerClick,
}: MapComponentProps) => {
  const [selectedWarehouse, setSelectedWarehouse] = useState<string | null>(
    null,
  );
  const [map, setMap] = useState<google.maps.Map | null>(null);

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
    libraries: ["places"],
  });

  const mapOptions: google.maps.MapOptions = {
    disableDefaultUI: false,
    zoomControl: zoomControl,
    streetViewControl: false,
    mapTypeControl: false,
    fullscreenControl: true,
    styles: [
      {
        featureType: "poi",
        elementType: "labels",
        stylers: [{ visibility: "off" }],
      },
    ],
  };

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  // Fit bounds to show all markers
  useEffect(() => {
    if (!map || warehouses.length === 0) return;

    if (warehouses.length === 1) {
      map.setCenter({ lat: warehouses[0].lat, lng: warehouses[0].lng });
      map.setZoom(14);
    } else if (warehouses.length > 1) {
      const bounds = new google.maps.LatLngBounds();
      warehouses.forEach((warehouse) => {
        bounds.extend({ lat: warehouse.lat, lng: warehouse.lng });
      });
      map.fitBounds(bounds, {
        top: 50,
        bottom: 50,
        left: 50,
        right: 50,
      });
    }
  }, [map, warehouses]);

  const handleMarkerClick = (warehouseId: string) => {
    setSelectedWarehouse(warehouseId);
    if (onMarkerClick) {
      onMarkerClick(warehouseId);
    }
  };

  const handleInfoWindowClose = () => {
    setSelectedWarehouse(null);
  };

  const handleViewDetails = (warehouseId: string) => {
    // Trigger the same callback as marker click
    if (onMarkerClick) {
      onMarkerClick(warehouseId);
    }
    // You can also navigate to detail page here
    // router.push(`/warehouse/${warehouseId}`);
  };

  // Custom marker icon
  const createMarkerIcon = (isSelected: boolean): google.maps.Symbol => ({
    path: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
    fillColor: isSelected ? "#0a6847" : "#ffffff",
    fillOpacity: 1,
    strokeColor: "#0a6847",
    strokeWeight: 1,
    scale: 1.5,
    anchor: new google.maps.Point(12, 24),
  });

  // Show error state
  if (loadError) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-red-50 rounded-lg p-8">
        <div className="text-red-600 text-center">
          <svg
            className="w-16 h-16 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <p className="font-semibold text-lg mb-2">Map Error</p>
          <p className="text-sm">
            Failed to load Google Maps. Please check your API key.
          </p>
        </div>
      </div>
    );
  }

  // Show loading state
  if (!isLoaded) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-slate-100 rounded-lg">
        <div className="text-slate-600 text-center">
          <div className="w-16 h-16 border-4 border-[#0a6847] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="font-semibold">Loading map...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={zoom}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={mapOptions}
      >
        {warehouses.map((warehouse) => (
          <Marker
            key={warehouse.id}
            position={{ lat: warehouse.lat, lng: warehouse.lng }}
            onClick={() => handleMarkerClick(warehouse.id)}
            icon={createMarkerIcon(selectedWarehouse === warehouse.id)}
            animation={
              selectedWarehouse === warehouse.id ?
                google.maps.Animation.BOUNCE
                : undefined
            }
            label={{
              text: String(warehouse.price ?? ""),
              color: "#0a6847",
              fontSize: "12px",
              fontWeight: "bold",
              className: "marker-label",
            }}
          >
            {selectedWarehouse === warehouse.id && (
              <InfoWindow
                onCloseClick={handleInfoWindowClose}
                options={{
                  pixelOffset: new google.maps.Size(0, -40),
                }}
              >
                <div className="p-3 min-w-[200px]">
                  <h3 className="font-bold text-gray-900 mb-2">
                    {warehouse.name}
                  </h3>
                  {warehouse.storageType && (
                    <p className="text-sm text-gray-600 mb-2">
                      {warehouse.storageType}
                    </p>
                  )}
                  <div className="text-2xl font-bold text-[#0a6847] mb-3">
                    {warehouse.price}
                  </div>
                  <button
                    onClick={() => handleViewDetails(warehouse.id)}
                    className="w-full py-2 bg-[#0a6847] text-white rounded-lg font-semibold hover:bg-[#085a35] transition-colors text-sm"
                  >
                    View Details
                  </button>
                </div>
              </InfoWindow>
            )}
          </Marker>
        ))}
      </GoogleMap>

      {/* Custom Legend */}
      {/* <div className="absolute bottom-16 left-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg p-4 max-w-xs">
        <div className="text-sm font-semibold text-slate-900 mb-2">Legend</div>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-[#0a6847]"></div>
            <span className="text-xs text-slate-600">Selected Warehouse</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-white border-2 border-[#0a6847]"></div>
            <span className="text-xs text-slate-600">Available Warehouse</span>
          </div>
        </div>
      </div> */}

      {/* Warehouse Count Badge */}
      {warehouses.length > 0 && showingResults && (
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg px-4 py-2">
          <div className="text-xs text-slate-600 mb-0.5">Showing results</div>
          <div className="text-2xl font-bold text-[#0a6847]">
            {warehouses.length}
          </div>
        </div>
      )}

      {/* Custom Styles */}
      <style jsx global>{`
        .gm-style .gm-style-iw-c {
          padding: 0 !important;
          border-radius: 12px !important;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2) !important;
          overflow: hidden !important;
        }

        .gm-style .gm-style-iw-d {
          overflow: hidden !important;
        }

        .gm-style .gm-style-iw-t::after {
          display: none !important;
        }

        .gm-ui-hover-effect {
          top: 4px !important;
          right: 4px !important;
          width: 28px !important;
          height: 28px !important;
          border-radius: 50% !important;
          background-color: #f1f5f9 !important;
        }

        .gm-ui-hover-effect:hover {
          background-color: #e2e8f0 !important;
        }

        .gm-ui-hover-effect > span {
          margin: 6px !important;
          color: #64748b !important;
        }

        .marker-label {
          background-color: white !important;
          padding: 4px 8px !important;
          border-radius: 6px !important;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15) !important;
          margin-top: -50px !important;
        }

        .gm-style-iw button {
          display: none !important;
        }

        .gm-style .gm-style-iw-tc {
          display: none !important;
        }
      `}</style>
    </div>
  );
};

export default MapComponent;
