import { DashboardView } from "@/lib/imports/components";
import { FadeIntoView } from "@/lib/imports/wrappers";
import React from "react";

const page = () => {
  return (
    <FadeIntoView>
      <DashboardView />
    </FadeIntoView>
  );
};

export default page;
