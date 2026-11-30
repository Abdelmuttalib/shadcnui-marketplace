"use client"

import { cn } from "cn"
import { useTheme } from "next-themes"

import { getResolvedTheme } from "@/lib/registry"
import { getStyleByName } from "@/lib/services/presets"
import { ThemeMode } from "@/lib/themes"
import { DEFAULT_STYLE } from "@/registry/styles"
import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params"

import { ExamplePreviewFrame } from "./example-preview-frame"
import type { ExamplePreviewProps } from "./example-preview.types"

export function ExamplePreview({
  style: styleProp,
  name: nameProp,
  className,
  aspectRatio,
  onLoad,
  rounded = true,
}: ExamplePreviewProps) {
  const [params] = useDesignSystemSearchParams()
  const { resolvedTheme } = useTheme()

  // const activeStyle = useStyleStore((state) => state.style);
  const {
    style: activeStyle,
    example: activeExample,
    theme: activePalette,
    radius: activeRadius,
  } = params

  const style = styleProp ?? activeStyle ?? DEFAULT_STYLE.name
  const name = nameProp ?? activeExample
  const radius = activeRadius ?? undefined
  const theme = activePalette ?? undefined
  const themeMode = getResolvedTheme(resolvedTheme)

  const src = `/example/${style}/${name}`

  const styleData = getStyleByName(style)

  const config = {
    style,
    example: name,
    theme,
    radius,
    themeMode: themeMode as ThemeMode,
  }

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border-border bg-background",
        className
      )}
      style={{
        borderRadius: rounded ? styleData?.defaultRadius : 0,
      }}
    >
      <ExamplePreviewFrame
        src={src}
        config={config}
        onLoad={onLoad}
        className={cn("block h-full w-full border-0")}
        style={{ aspectRatio, minHeight: "inherit" }}
      />

      {/* <style jsx>{`
        iframe {
          width: 100%;
          aspect-ratio: ${aspectRatio};
          height: auto;
          display: block;
        }
      `}</style> */}
    </div>
  )
}
