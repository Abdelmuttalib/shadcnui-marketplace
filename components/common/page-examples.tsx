"use client"

import { cn } from "@/lib/utils"
import { useStyleStore } from "@/hooks/use-style-store"
import { getPageExamples } from "@/registry/bases/base/shared/page-examples"
import {
  getStyleBackgroundClassname,
  getStyleFontClassname,
  getStyleForegroundClassname,
} from "@/registry/styles-components"

export function PageExamples() {
  const { style } = useStyleStore()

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
