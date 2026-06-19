"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/router"; // or 'react-router-dom' for React Router
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store"; // adjust path to your store

export const useRoleRedirect = () => {
  const router = useRouter();

  // const role = useSelector((state: RootState) => state.app.role);
  // if (!role) {
  //   const role = localStorage.getItem("role");
  //   if (role) {
  //     dispatch(setRole(role as "BUYER" | "SELLER"));
  //   }
  // }
  // const role = localStorage.getItem("role");

  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    setRole(localStorage.getItem("role"));
  }, []);

  useEffect(() => {
    const path = router.pathname;

    // If role is not set, don't redirect yet
    if (!role) return;

    // Check for BUYER access
    if (path.startsWith("/customer") && role !== "BUYER") {
      router.replace("/business"); // redirect to allowed route
    }

    // Check for SELLER access
    if (path.startsWith("/business") && role !== "SELLER") {
      router.replace("/customer"); // redirect to allowed route
    }

  }, [router, role]);
};