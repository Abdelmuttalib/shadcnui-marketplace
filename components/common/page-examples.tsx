"use client"

import { cn } from "@/lib/utils"
import { getPageExamples } from "@/registry/bases/base/shared/page-examples"
import {
  getStyleBackgroundClassname,
  getStyleFontClassname,
  getStyleForegroundClassname,
} from "@/registry/styles-components"
import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params"

export function PageExamples() {
  const [params, setParams] = useDesignSystemSearchParams()
  const { style } = params

  const sPagesExample = getPageExamples(style)

  return (
    <>
      {sPagesExample.map((s) => {
        return (
          <>
            <div className="rounded-xl border bg-background p-2">
              <div
                className={cn(
                  "h-[85svh] overflow-y-auto rounded-lg border",
                  getStyleBackgroundClassname(style),
                  getStyleForegroundClassname(style),
                  getStyleFontClassname(style)
                )}
              >
                {s}
              </div>
            </div>
          </>
        )
      })}
    </>
  )
}
