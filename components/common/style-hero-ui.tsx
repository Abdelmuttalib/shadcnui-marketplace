"use client"

import { ExampleRenderer } from "@/registry/bases/base/shared/example-renderer"
import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params"

export function StyleHeroUI() {
  const [params] = useDesignSystemSearchParams()
  const { style } = params

  return <ExampleRenderer style={style as any} name="hero" />
}
