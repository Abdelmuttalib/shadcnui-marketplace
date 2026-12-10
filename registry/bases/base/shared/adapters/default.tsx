"use client"

import * as React from "react"

import { ThemeMode } from "@/lib/themes"
import * as Components from "@/registry/bases/base/styles/_headless/components"

import { DesignSystemProvider } from "../components/design-system-provider"
import { DesignSystemEnvironment } from "../design-system/design-system-environment"

const style = "default"

export function DefaultAdapter({
  children,
  theme,
  radius,
  themeMode,
}: {
  children: React.ReactNode
  theme?: string
  radius?: string
  themeMode?: ThemeMode
}) {
  return (
    <DesignSystemEnvironment
      style={style}
      theme={theme as any}
      radius={radius}
      themeMode={themeMode}
      global
    >
      <DesignSystemProvider components={Components} style={style}>
        <div className="default-style" data-design-system="default">
          {children}
        </div>
      </DesignSystemProvider>
    </DesignSystemEnvironment>
  )
}
