import { SideNavbar, TopNavbar } from "@/lib/imports/components";
import React from "react";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Sidebar navigation */}
      <SideNavbar userType="customer" />

      {/* Main */}
      <div className="flex flex-col grow">
        {/* Navbar */}
        <TopNavbar />
        {/* Area view for dashoard,  */}
        <section className="bg-[#F4F7F6] grow p-6 overflow-y-auto">
          {children}
        </section>
      </div>
    </>
  );
}
