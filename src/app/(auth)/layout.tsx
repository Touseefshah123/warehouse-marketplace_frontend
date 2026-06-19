import React from "react";

import { NavbarComponent } from "@/lib/imports/components";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <NavbarComponent />
      <main className="grow flex">{children}</main>
    </div>
  );
}
