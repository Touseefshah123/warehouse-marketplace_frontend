"use client";

import { redirect } from "next/navigation";

const page = () => {
  // useRoleRedirect();
  redirect("/business/dashboard");
};

export default page;

