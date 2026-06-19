import WatchlistView_Customer from "@/components/use-case/main/Customer/Views/WatchlistView_Customer";
import { FadeIntoView } from "@/lib/imports/wrappers";
import React from "react";

const WatchlistPage = () => {
  return <FadeIntoView>
    <WatchlistView_Customer />
  </FadeIntoView>
};

export default WatchlistPage;
