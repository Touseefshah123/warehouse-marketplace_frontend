"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Warehouse,
  Boxes,
  CalendarDays,
  Bookmark,
  Truck,
  CreditCard,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Users,
  BadgePercent,
} from "lucide-react";
import { FlxLogo } from "@/lib/imports/assets";

const CheckCheckIcon = ({ size = 20, className }: { size?: number; className?: string }) => (
  <Image src="/admin/check-check.png" alt="Verification" width={size} height={size} className={className} />
);

export type UserType = "customer" | "business" | "admin";

interface NavItem {
  label: string;
  icon: React.ElementType;
  href: string;
  roles: UserType[]; // Controls visibility
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
    roles: ["customer", "business"],
  },
  {
    label: "Listings",
    icon: Warehouse,
    href: "/listings",
    roles: ["business"],
  },
  {
    label: "Inventory",
    icon: Boxes,
    href: "/inventory",
    roles: ["customer", "business"],
  },
  {
    label: "Bookings",
    icon: CalendarDays,
    href: "/bookings",
    roles: ["customer", "business"],
  },
  {
    label: "Watchlist",
    icon: Bookmark,
    href: "/watchlist",
    roles: ["customer"],
  },
  {
    label: "Operations",
    icon: Truck,
    href: "/operations",
    roles: ["customer", "business"],
  },
  {
    label: "Finance",
    icon: CreditCard,
    href: "/finance",
    roles: ["customer", "business"],
  },
  {
    label: "Insights",
    icon: BarChart3,
    href: "/insights",
    roles: ["customer", "business"],
  },
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/dashboard",
    roles: ["admin"],
  },
  { label: "Customers", icon: Users, href: "/customers", roles: ["admin"] },
  {
    label: "Warehouses",
    icon: Warehouse,
    href: "/warehouses",
    roles: ["admin"],
  },
  {
    label: "Verification",
    icon: CheckCheckIcon,
    href: "/verifications",
    roles: ["admin"],
  },
  {
    label: "FLX Charges",
    icon: BadgePercent,
    href: "/flx-charges",
    roles: ["admin"],
  },
];

interface SidebarProps {
  userType: UserType;
  facilities?: { id: string; name: string }[]; // Only for business
}

const SideNavbar = ({ userType, facilities = [] }: SidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const pathname = usePathname();

  // Filter items based on user role
  const visibleItems = NAV_ITEMS.filter((item) =>
    item.roles.includes(userType),
  );

  return (
    <aside
      className={`bg-white border-r border-slate-200 flex flex-col transition-all duration-300 ${
        isCollapsed ? "w-18" : "w-60"
      }`}
    >
      {/* Logo Section */}
      <div className="p-6 flex items-center justify-between">
        {!isCollapsed && (
          <Link href={"/"}>
            <FlxLogo height={30} width={100} />
          </Link>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg bg-slate-50 text-[#0a6847] hover:bg-slate-100 transition-colors"
        >
          {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </button>
      </div>

      {/* Business-Only Facility Select */}
      {userType === "business" && !isCollapsed && (
        <div className="px-4 mb-4">
          <select className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600 outline-none focus:ring-2 focus:ring-[#0a6847]/20">
            {facilities.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Navigation Links */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {visibleItems.map((item) => {
          const fullHref = `/${userType}${item.href}`;
          const isActive = pathname === fullHref;

          return (
            <Link
              key={item.label}
              href={fullHref}
              className={`flex items-center gap-3 p-3 rounded-xl transition-all group ${
                isActive
                  ? "bg-[#0a6847]/10 text-[#0a6847]"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <item.icon
                size={20}
                className={
                  isActive
                    ? "text-[#0a6847]"
                    : "text-slate-400 group-hover:text-slate-900"
                }
              />
              {!isCollapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}

              {/* Tooltip for collapsed state */}
              {isCollapsed && (
                <div className="absolute left-16 scale-0 group-hover:scale-100 transition-transform bg-slate-800 text-white text-xs px-2 py-1 rounded-md pointer-events-none whitespace-nowrap z-50">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default SideNavbar;
