"use client"

import React from "react"
import { useTheme } from "next-themes"

import { isThemeMode } from "@/lib/themes"
import { Skeleton } from "@/components/ui/skeleton"
import { ScrollRestoration } from "@/components/scroll-restoration"
import { adapters } from "@/registry/bases/base/shared/adapters"
import { StyleName } from "@/registry/styles"
import { getStyleFontClassname } from "@/registry/styles-components"

import { sinkPageRegistry } from "../lib/style-registry"

export function SinkPage({ style }: { style: StyleName }) {
  const { theme: themeMode } = useTheme()

  const Adapter = adapters[style]

  const styleFont = getStyleFontClassname(style)

  const SinkPage = sinkPageRegistry[style].current

  const validThemeMode =
    themeMode && isThemeMode(themeMode) ? themeMode : undefined

  return (
    <>
      <React.Suspense
        fallback={
          <Skeleton className="isolate min-h-[151px] w-full self-start rounded-2xl md:h-full md:max-h-full md:min-h-0 md:w-(--customizer-width)" />
        }
      >
        <Adapter
          key={`${style}-sink`}
          theme={""}
          radius={""}
          themeMode={validThemeMode}
        >
          <div className={styleFont + " style-neon"}>
            <ScrollRestoration />

            <SinkPage />
          </div>
        </Adapter>
      </React.Suspense>
    </>
  )
}
