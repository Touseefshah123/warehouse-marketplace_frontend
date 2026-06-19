// ─── Domain models

export interface Customer {
  id: string;
  name: string;
  email: string;
  type: "Business" | "Individual";
  activeBookings: number;
  activeShipments: number;
  verification: "Verified" | "Pending" | "Rejected";
  status: "Active" | "Inactive";
}

export interface Warehouse {
  id: string;
  name: string;
  city: string;
  type: string;
  listings: number;
  occupancy: string;
  verification: "Verified" | "Pending" | "Rejected";
  status: "Active" | "Inactive";
}

//------verification
export interface Verification {
  id: string;
  name: string;
  email: string;
  type: "Business" | "Individual" | "Transporters" | "Warehouses";
  submittedDate: string;
  status: "Verified" | "Pending" | "Not Verified";
}
// ─── Shared UI primitives

export interface FilterOption {
  label: string;
  value: string;
}

export interface Tab {
  label: string;
  value: string;
}

export interface StatItem {
  label: string;
  value: string;
  badge?: string;
}

// ─── Component prop interfaces ─

export interface AdminStatsCardProps {
  label: string;
  value: string;
  badge?: string;
}

export interface AdminStatsGridProps {
  stats: StatItem[];
  cols?: 3 | 4 | 5;
}

export interface AdminFilterDropdownProps {
  placeholder: string;
  option: FilterOption[];
  value: string;
  onChange: (value: string) => void;
}

export interface AdminTableFilterProps {
  tabs: Tab[];
  active: string;
  onChange: (value: string) => void;
}

export interface AdminDateRangePickerProps {
  fromDate: string;
  toDate: string;
  onFromChange: (val: string) => void;
  onToChange: (val: string) => void;
  onClear: () => void;
}

export interface AdminPaginationArrowsProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}
export interface AdminStatItem {
  label: string;
  value: string;
  badge?: string;
}

// re-export so page imports from one place
export type {
  AdminDashboardData,
  UserGrowthPoint,
  UserDistributionItem,
  VerificationPoint,
} from "@/api/admin/dashboard.api";
