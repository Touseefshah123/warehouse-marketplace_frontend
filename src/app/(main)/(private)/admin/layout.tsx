import { SideNavbar, TopNavbar } from "@/lib/imports/components";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import React from "react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await currentUser();
  const role = user?.publicMetadata?.role as string | undefined;

  if (role !== "ADMIN") {
    if (role === "BUYER") redirect("/customer/dashboard");
    else if (role === "SELLER") redirect("/business/dashboard");
    else redirect("/");
  }

  return (
    <>
      <SideNavbar userType="admin" />
      <div className="flex flex-col grow min-w-0">
        <TopNavbar />
        <section className="bg-[#F4F7F6] grow p-6 overflow-y-auto overflow-x-hidden">
          {children}
        </section>
      </div>
    </>
  );
}
