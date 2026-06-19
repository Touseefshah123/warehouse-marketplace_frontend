import { SignedIn } from "@clerk/nextjs";
import React from "react";

export default function ApplicationPrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SignedIn>
      <div className="h-screen flex">{children}</div>
    </SignedIn>
  );
}
