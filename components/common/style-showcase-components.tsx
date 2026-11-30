"use client"

import { renderStyleShowcaseComponents } from "@/registry/styles-components"
import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params"

export function StyleShowcaseComponents() {
  const [params] = useDesignSystemSearchParams()
  const { style } = params

  return <>{renderStyleShowcaseComponents(style)}</>
}
