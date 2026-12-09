"use client"

import { DesignSystemProvider } from "@/registry/bases/base/shared/components/design-system-provider"
import * as Components from "@/registry/bases/base/styles/_headless/components"

const style = "_headless"

export function SinkProvider({ children }: { children: React.ReactNode }) {
  return (
    <DesignSystemProvider components={Components} style={style}>
      {children}
    </DesignSystemProvider>
  )
}
