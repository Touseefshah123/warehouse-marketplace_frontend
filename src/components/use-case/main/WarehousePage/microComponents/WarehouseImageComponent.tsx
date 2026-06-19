"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  AvailableNow_Badge,
  VerifiedFacility_Badge,
  Simple_Badge,
} from "@/lib/imports/components";

// Mock data based on the provided image
const images = [
  {
    id: 1,
    src: "/home/popular-logistics/Image-2.png",
    alt: "Main Facility View",
  },
  { id: 2, src: "/home/popular-logistics/Image-1.png", alt: "Loading Docks" },
  { id: 3, src: "/home/popular-logistics/Image-3.png", alt: "Side Exterior" },
];

interface WarehouseImageProps {
  id?: string;
  imageUrl: string;
}

interface IProps {
  images: WarehouseImageProps[];
  storageType: string;
  location: string;
  status: string;
}

const WarehouseImageComponent = ({ images = [], storageType, location, status }: IProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const currentImage = images[activeIndex]?.imageUrl;

  function renderStorageTypeBadge() {

    switch (storageType.toUpperCase()) {
      case "COOL":
        return <Simple_Badge type="Cold Storage" />
      case "COLD":
        return <Simple_Badge type="Cold Storage" />
      case "DRY":
        return <Simple_Badge type="Dry Storage" />
      case "AC":
        return <Simple_Badge type="Air Conditioned" />
      case "FROZEN":
        return <Simple_Badge type="Frozen" />
      default:
        return null
    }
  }

  return (
    <div className="w-full space-y-4 ">
      {/* Main Display Container */}
      <div className="relative rounded-[32px] overflow-hidden group h-[480px] w- bg-primary/10">
        <Image
          src={currentImage}
          alt={location || "Warehouse image"}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          priority
        />

        {/* Navigation Arrows */}
        <button
          disabled={activeIndex === 0}
          onClick={() => {
            if (activeIndex > 0) {
              setActiveIndex(activeIndex - 1)
            }
          }}
          // className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#0a6847] text-white rounded-lg hover:bg-[#085a35] transition-colors shadow-lg">
          className="absolute left-6 top-1/2 -translate-y-1/2 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors">

          <ArrowLeft size={20} />
        </button>
        <button
          disabled={activeIndex === images?.length - 1}
          onClick={() => {
            if (activeIndex < images?.length - 1) {
              setActiveIndex(activeIndex + 1)
            }
          }}
          // className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#0a6847] text-white rounded-lg hover:bg-[#085a35] transition-colors shadow-lg">
          className="absolute right-6 top-1/2 -translate-y-1/2 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-colors">

          <ArrowRight size={20} />
        </button>

        {/* Status Badges Overlay */}
        <div className="absolute bottom-5 left-5 flex flex-wrap gap-2">
          {status?.toLowerCase() === "available" && <AvailableNow_Badge />}
          <VerifiedFacility_Badge />
          {storageType && renderStorageTypeBadge()}
        </div>
      </div>

      {/* Thumbnail Selector */}
      <div className="flex gap-4 px-2 h-28 items-center overflow-x-auto max-w-[650px]">
        {images?.map((img, idx) => (
          <button
            key={img?.id}
            onClick={() => setActiveIndex(idx)}
            className={`relative min-w-20 w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shadow-sm ${activeIndex === idx ?
              "border-[#0a6847] scale-105 ring-2 ring-[#0a6847]/20"
              : "border-transparent hover:border-gray-400"
              }`}
          >
            <Image src={img.imageUrl} alt={location || "Warehouse image"} fill className="object-cover bg-primary/10" />
          </button>
        ))}
      </div>
    </div>
  );
};

export default WarehouseImageComponent;
