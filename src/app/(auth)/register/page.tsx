// "use client";

import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { ChooseAccountType } from "@/lib/imports/components";

export default async function Page() {
  const { userId } = await auth();

  // ❌ If user is logged in → block access
  if (userId) {
    redirect("/"); // or dashboard
  }

  return <ChooseAccountType />;
}