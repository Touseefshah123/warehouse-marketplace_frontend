"use client";

import { redirect } from "next/navigation";
import { useEffect, useState } from "react";

const page = () => {
    const [role, setRole] = useState<string | null>(null);

    useEffect(() => {
        setRole(localStorage.getItem("role"));
    }, []);

    if (role === "BUYER") {
        redirect("/customer/dashboard");
    } else if (role === "SELLER") {
        redirect("/business/dashboard");
    }
};

export default page;

