"use client";

import React from "react";
import {
  Search,
  MessageSquare,
  Bell,
  HelpCircle,
  Settings,
  User,
  ChevronRight,
} from "lucide-react";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import LinkComponent from "@/components/common/LinkComponent";
import { Button } from "@/components/ui/button";

interface Breadcrumb {
  label: string;
  href: string;
}

const TopNavbar = () => {
  // Example breadcrumbs
  const breadcrumbs: Breadcrumb[] = [
    { label: "Dashboard", href: "#" },
    // { label: "Link 2", href: "#" },
    // { label: "Link 3", href: "#" },
    // { label: "Link 4", href: "#" },
    // { label: "Link 5", href: "#" },
  ];

  return (
    <header className="py-3 w-full bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-40">
      {/* 1. Breadcrumb Section */}
      <nav className="flex items-center gap-2 text-sm">
        {breadcrumbs.map((crumb, index) => (
          <React.Fragment key={index}>
            <a
              href={crumb.href}
              className="text-slate-500 hover:text-[#0a6847] transition-colors whitespace-nowrap"
            >
              {crumb.label}
            </a>
            {index < breadcrumbs.length - 1 && (
              <ChevronRight size={14} className="text-slate-300" />
            )}
          </React.Fragment>
        ))}
      </nav>

      {/* 2. Central Search Bar */}
      <div className="flex-1 max-w-md px-8">
        <div className="relative group">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#0a6847] transition-colors"
            size={18}
          />
          <input
            type="text"
            placeholder="Search"
            className="w-full h-10 pl-10 pr-4 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0a6847]/10 focus:border-[#0a6847] transition-all"
          />
        </div>
      </div>

      {/* 3. Actions & Profile Section */}
      <div className="flex items-center gap-1">
        {/* Messages with Badge */}
        <button className="relative p-2 text-[#0a6847] hover:bg-slate-50 rounded-lg transition-colors">
          <MessageSquare size={20} />
          <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
            1
          </span>
        </button>

        {/* Notifications with Badge */}
        <button className="relative p-2 text-[#0a6847] hover:bg-slate-50 rounded-lg transition-colors">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
            12
          </span>
        </button>

        <button className="p-2 text-[#0a6847] hover:bg-slate-50 rounded-lg transition-colors">
          <HelpCircle size={20} />
        </button>

        <button className="p-2 text-[#0a6847] hover:bg-slate-50 rounded-lg transition-colors">
          <Settings size={20} />
        </button>

        <div className="h-6 w-[1px] bg-slate-200 mx-2" />

        {/* User Profile Action */}
        {/* <button className="p-2 text-[#0a6847] hover:bg-slate-50 rounded-lg transition-colors">
          <User size={20} />
        </button> */}
        <SignedIn>
          <div className="flex items-center gap-2 px-3">
            <UserButton afterSignOutUrl="/login" />
          </div>
        </SignedIn>
      </div>
    </header>
  );
};

export default TopNavbar;
