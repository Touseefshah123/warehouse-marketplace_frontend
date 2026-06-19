import { CheckCircle2 } from "lucide-react";
import React from "react";

export type StorageCategory = "Cold Storage" | "Dry Storage" | string;

interface SimpleBadgeProps {
  type: StorageCategory;
  className?: string;
}

const AvailableNow_Badge = () => {
  return (
    <div className="flex items-center font-medium gap-1.5 bg-white px-2 py-1 rounded-full shadow-sm">
      <div className="w-2 h-2 rounded-full bg-emerald-500" />
      <span className="text-xs text-gray-800">Available Now</span>
    </div>
  );
};

const VerifiedFacility_Badge = () => {
  return (
    <div className="flex items-center font-medium gap-1.5 bg-white px-2 py-1 rounded-full shadow-sm">
      <CheckCircle2 size={14} className="text-gray-600" />
      <span className="text-xs text-gray-800">Verified Facility</span>
    </div>
  );
};

const Simple_Badge: React.FC<SimpleBadgeProps> = ({
  type,
  className = "",
}) => {
  return (
    <div
      className={`bg-white px-2 py-1 rounded-full shadow-sm flex items-center border border-gray-100 ${className}`}
    >
      <span className="text-xs font-medium text-gray-800 whitespace-nowrap">
        {type}
      </span>
    </div>
  );
};

// export default AvailableNow_Badge;

export { AvailableNow_Badge, Simple_Badge, VerifiedFacility_Badge };
