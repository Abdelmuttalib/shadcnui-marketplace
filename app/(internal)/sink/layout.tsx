import type { ReactNode } from "react"

import { DevTools } from "@/components/dev-tools"

import { SinkStyleNav } from "./components/sink-style-nav"

export default function SinkLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <DevTools />

      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
        <div className="flex h-12 items-center px-4">
          <a href="/sink" className="font-semibold tracking-tight">
            Sink
          </a>

          <span className="ml-2 text-xs text-muted-foreground">
            Style Explorer
          </span>
        </div>

        <SinkStyleNav />
      </header>

      {children}
    </div>
  )
}
