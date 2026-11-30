"use client"

import React, { memo, useCallback, useMemo, useState } from "react"

import type { StyleWithColors } from "@/lib/services/presets"
import { cn } from "@/lib/utils"
import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params"

type Props = {
  style: StyleWithColors
  isActive: boolean
}

const fontLabelCache = new Map<string, string>()
function formatFontLabel(slug: string): string {
  const cached = fontLabelCache.get(slug)
  if (cached) return cached
  const label = slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
  fontLabelCache.set(slug, label)
  return label
}

function PresetListItemImpl({ style, isActive }: Props) {
  const [params, setParams] = useDesignSystemSearchParams()

  // const isActive = params.style === style.name;

  const displayName = style.title
  const colors = style.colors
  const fonts = style.fonts

  const dots = useMemo(
    () =>
      colors
        ? [
            colors.primary,
            colors.secondary,
            colors.chart1,
            colors.card,
            colors.accent,
            colors.destructive,
          ]
        : [],
    [colors]
  )

  const fontCaption = useMemo(() => {
    if (!fonts) return null
    return fonts.heading === fonts.sans
      ? formatFontLabel(fonts.heading)
      : `${formatFontLabel(fonts.heading)} · ${formatFontLabel(fonts.sans)}`
  }, [fonts])

  const [intent, setIntent] = useState(false)
  const onIntent = useCallback(() => setIntent(true), [])

  const handleSelect = useCallback(() => {
    if (params.style === style.name) return

    setParams({
      style: style.name,
    })
  }, [params.style, style.name, setParams])

  const s = `bg-linear-to-r from-${style.cssPrefix}-accent to-${style.cssPrefix}-primary/20`
  return (
    <button
      type="button"
      onClick={handleSelect}
      onMouseEnter={onIntent}
      onFocus={onIntent}
      onTouchStart={onIntent}
      aria-current={isActive ? "page" : undefined}
      aria-pressed={isActive}
      style={
        {
          primary: `var(--${style.cssPrefix}-primary)`,
          accent: `var(--${style.cssPrefix}-accent)`,
          // background: `var(--${style.cssPrefix}-background)`,
        } as React.CSSProperties
      }
      className={cn(
        "relative",
        "group",
        "flex items-start gap-3 border px-2.5 py-3.5 text-left transition-colors hover:bg-accent/80",
        isActive ? "border-border bg-card" + s : "border-border/40 bg-card/30",
        "bg-linear-to-r from-accent/60 to-background",
        "hover:from-background hover:to-background/60",
        `font-${fonts?.sans}`
      )}
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="truncate text-sm leading-5 font-medium italic lg:text-xl">
          {displayName}
        </div>
        {fontCaption ? (
          <div className="lg:text-text-sm truncate text-[11px] leading-4 text-muted-foreground">
            {fontCaption}
          </div>
        ) : null}
      </div>
      <div className="relative isolate flex flex-col items-end gap-1">
        <div className="absolute inset-0 right-0 z-3 ml-auto size-full h-full bg-transparent/70 backdrop-blur-md group-hover:backdrop-blur-sm"></div>

        <div className="relative flex shrink-0 -space-x-1">
          {dots.length === 0 ? (
            <div className="size-4 rounded-full border border-border/60 bg-muted" />
          ) : (
            dots.map((color, i) => (
              <div
                // biome-ignore lint/suspicious/noArrayIndexKey: fixed-length swatch list
                key={i}
                className="size-6 rounded-sm border-border/60 ring-1 ring-background xl:w-6"
                style={{ backgroundColor: color }}
              />
            ))
          )}
        </div>

        {/* <span
          className="border-muted-foreground bg-foreground/10 dark:bg-foreground/5 dark:border-foreground/80 size-5 border border-r-0 border-b-0"
          style={{
            borderRadius: `${style.defaultRadius} 0 0 0`,
          }}
        ></span> */}
      </div>
    </button>
  )
}

export const PresetListItem = memo(PresetListItemImpl)
