import Progress_NewListing from "@/components/use-case/main/Business/Listings/Progress_NewListing";
import React from "react";

export default function BusinessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full">
      <div className="border-r-2 p-6 pl-2 border-slate-200">
        <Progress_NewListing />
      </div>
      <div className="grow p-6 overflow-y-auto no-scrollbar">{children}</div>
    </div>
  );
}
