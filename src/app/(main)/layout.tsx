import { Footer, NavbarComponent } from "@/lib/imports/components";
import React from "react";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col ">
      {/* <NavbarComponent /> */}
      {/* <main className="grow">{children}</main> */}
      {/* <Footer /> */}
      {children}
    </div>
  );
}
