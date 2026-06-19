"use client";

/**
 * SuperProvider
 *
 * Centralized provider tree for the entire application.
 * Import this into `src/app/layout.tsx` to keep the root layout clean.
 *
 * Provider order (outermost → innermost):
 *   ClerkProvider          – Auth (must wrap everything)
 *   ReduxProvider          – Global state
 *   PersistGate            – Rehydrates persisted Redux state before render
 *   ReactQueryProvider     – Server-state / data fetching
 *   Toaster                – Toast notifications (render sibling, not a wrapper)
 *
 * Adding a new provider:
 *   1. Create its file in `src/Providers/` (e.g. ThemeProvider.tsx)
 *   2. Import it here and nest it in the appropriate position below.
 */

import React from "react";

import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import { PersistGate } from "redux-persist/integration/react";

import ReduxProvider from "@/providers/ReduxProvider";
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import { persistor } from "@/redux/store";
import { SocketProvider } from "./SocketProvider";

// ─── Types ────────────────────────────────────────────────────────────────────

interface SuperProviderProps {
  children: React.ReactNode;
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function SuperProvider({ children }: SuperProviderProps) {
  return (
    <ClerkProvider>
      <ReduxProvider>
        <PersistGate loading={null} persistor={persistor}>
          <ReactQueryProvider>
            <SocketProvider>{children}</SocketProvider>
            <Toaster richColors position="bottom-right" />
          </ReactQueryProvider>
        </PersistGate>
      </ReduxProvider>
    </ClerkProvider>
  );
}
