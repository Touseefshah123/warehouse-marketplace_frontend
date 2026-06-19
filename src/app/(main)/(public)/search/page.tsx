import { Suspense } from "react";
import SearchPage from "@/components/use-case/main/Search/SearchPage";

export const metadata = {
  title: "Search Warehouses | FLX",
  description: "Find and book verified warehouse spaces across Saudi Arabia",
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <SearchPage />
    </Suspense>
  );
}