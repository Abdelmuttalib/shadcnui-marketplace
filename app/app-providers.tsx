"use client";

import { NextThemesProvider } from "@/components/next-themes-provider";
import { Toaster } from "@/components/ui/sonner";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider>
      {children}
      <Toaster />
    </NextThemesProvider>
  );
}
