import { Suspense } from "react"
import { notFound } from "next/navigation"
import type { SearchParams } from "nuqs"

import { listStyleForView } from "@/lib/services/feed"
import { getStyleByName } from "@/lib/services/presets"
import { PresetSidebar } from "@/components/preset-sidebar"
import { StyleTopBar } from "@/components/style-top-bar"
import { DEFAULT_STYLE_NAME, StyleName } from "@/registry/styles"

export default async function CustomizeIndex({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const { items, nextCursor } = await listStyleForView()
  const { style: styleName = DEFAULT_STYLE_NAME } = await searchParams

  const style = getStyleByName(styleName as StyleName)

  if (!style) notFound()

  return (
    <>
      <Suspense fallback={null}>
        <StyleTopBar style={style} prev={null} next={null} />
      </Suspense>

      {/* Mobile sidebar */}
      <div className="flex-1 md:hidden">
        <Suspense fallback={null}>
          <PresetSidebar initialItems={items} initialCursor={nextCursor} />
        </Suspense>
      </div>
    </>
  )
}
