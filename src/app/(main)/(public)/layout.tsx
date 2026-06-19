import { Footer, NavbarComponent } from "@/lib/imports/components";
import React from "react";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7F6]">
      <NavbarComponent />
      <main className="grow">{children}</main>
      <Footer />
    </div>
  );
}
