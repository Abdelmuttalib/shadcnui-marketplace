import type { ReactNode } from "react"

import { DevTools } from "@/components/dev-tools"

import { SinkProvider } from "./components/sink-provider"
import { SinkStyleNav } from "./components/sink-style-nav"

export default function SinkLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <SinkProvider>
      <div className="min-h-screen bg-background font-sans text-foreground antialiased">
        <DevTools />

        <aside className="sticky top-0 left-0 z-40 border-b bg-background/95 backdrop-blur">
          <div className="flex h-12 items-center px-4">
            <a href="/sink" className="font-semibold tracking-tight">
              Sink
            </a>

            <span className="ml-2 text-xs text-muted-foreground">
              Style Explorer
            </span>
          </div>

          <SinkStyleNav />
        </aside>

        {children}
      </div>
    </SinkProvider>
  )
}
