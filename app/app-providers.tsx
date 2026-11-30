"use client"

import { Toaster } from "@/components/ui/sonner"
import { NextThemesProvider } from "@/components/next-themes-provider"

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider>
      {children}
      <Toaster />
    </NextThemesProvider>
  )
}
