"use client"

import { cn } from "@/lib/utils"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { StyleName, styles, STYLES } from "@/registry/styles"
import { getStyleVariablesPrefix } from "@/registry/styles-components"
import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params"

export function StyleSelect({
  defaultStyle,
  triggerClassName,
}: {
  defaultStyle?: any
  triggerClassName?: string
}) {
  const [params, setParams] = useDesignSystemSearchParams()
  const { style } = params

  function onStyleChange(e: any) {
    setParams({
      style: e,
    })
  }

  return (
    <Select defaultValue={style || defaultStyle} onValueChange={onStyleChange}>
      <SelectTrigger
        aria-label="Select style"
        className={cn("", triggerClassName)}
      >
        <SelectValue
          placeholder="select a style"
          className="text-muted-foreground"
        >
          <span className="text-muted-foreground">style:</span>{" "}
          <span className="mr-2 font-medium capitalize">
            {style || defaultStyle}
          </span>
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {styles.map((style) => {
            const hoverBgColor = `hover:bg-${getStyleVariablesPrefix(
              style.name
            )}-primary`
            const hoverTextColor = `hover:text-${getStyleVariablesPrefix(
              style.name
            )}-primary-foreground`

            return (
              <SelectItem
                value={style.name}
                key={style.name}
                className={`${hoverBgColor} ${hoverTextColor} capitalize`}
              >
                {style.title}
              </SelectItem>
            )
          })}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export function StyleSelectorInline() {
  const [params, setParams] = useDesignSystemSearchParams()
  const { style } = params

  return (
    <Select
      value={style}
      onValueChange={(value) => setParams({ style: value as StyleName })}
    >
      <SelectTrigger
        aria-label="Select style"
        className={cn(
          "group relative min-w-[112px] rounded-full px-4 data-[size=default]:h-10",
          "border border-border/60",
          "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px",
          "before:bg-linear-to-r before:from-transparent before:via-foreground/15 before:to-transparent",
          "bg-white/55 backdrop-blur-xl backdrop-saturate-150",
          "text-sm font-medium text-foreground capitalize",
          "shadow-[0_2px_10px_rgba(0,0,0,0.035)]",
          "transition-all duration-200",
          "hover:border-white/90 hover:bg-white/80",
          "focus:ring-2 focus:ring-primary/15 focus:ring-offset-0",
          "data-[state=open]:border-primary/20",
          "data-[state=open]:bg-white/80",
          "dark:border-white/[0.10]",
          "dark:bg-white/[0.04]",
          "dark:text-foreground",
          "dark:hover:border-white/[0.16]",
          "dark:hover:bg-white/[0.08]",
          "dark:data-[state=open]:bg-white/[0.09]",
          "[&>svg]:size-3.5",
          "[&>svg]:text-muted-foreground",
          "[&>svg]:opacity-70",
          "[&>svg]:transition-transform",
          "data-[state=open]:[&>svg]:rotate-180"
        )}
        // className="group text-foreground/80 hover:border-primary/30 hover:text-foreground focus:ring-primary/20 data-[state=open]:border-primary/30 data-[state=open]:bg-primary/[0.08] data-[state=open]:text-foreground dark:hover:border-primary/25 relative h-9 rounded-none border border-white/20 bg-white/[0.12] px-3.5 text-[13px] font-medium capitalize shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)] backdrop-blur-xl transition-all duration-200 before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent hover:bg-white/[0.18] focus:ring-1 focus:ring-offset-0 data-[size=default]:h-9 dark:border-white/[0.12] dark:bg-white/3 dark:shadow-[0_2px_12px_-4px_rgba(0,0,0,0.2)] dark:hover:bg-white/[0.08] [&>svg]:size-3.5 [&>svg]:opacity-50 [&>svg]:transition-transform data-[state=open]:[&>svg]:rotate-180"

        // className="glass-3 group border-border/70 text-foreground/75 hover:border-primary/30 hover:bg-primary/[0.06] hover:text-foreground focus:ring-primary/20 data-[state=open]:border-primary/30 data-[state=open]:bg-primary/[0.06] data-[state=open]:text-foreground h-9 rounded-none px-3.5 text-[13px] font-medium capitalize shadow-sm shadow-black/[0.03] transition-all duration-200 focus:ring-1 focus:ring-offset-0 data-[size=default]:h-9 [&>svg]:size-3.5 [&>svg]:opacity-60 [&>svg]:transition-transform data-[state=open]:[&>svg]:rotate-180"

        // className="glass-3 group text-foreground/65 hover:border-primary/20 hover:bg-primary/[0.04] hover:text-foreground focus:ring-primary/20 dark:hover:bg-primary/[0.06] dark:data-[state=open]:border-primary/25 data-[state=open]:border-primary/20 data-[state=open]:text-foreground h-7 rounded-md px-2.5 text-xs font-medium capitalize shadow-sm shadow-black/[0.02] transition-all duration-200 focus:ring-1 focus:ring-offset-0 data-[size=default]:h-7 dark:shadow-black/10 [&>svg]:size-3 [&>svg]:opacity-50 [&>svg]:transition-transform data-[state=open]:[&>svg]:rotate-180"
      >
        <SelectValue placeholder="Select style" />
      </SelectTrigger>

      <SelectContent
        className={cn(
          "min-w-[180px] overflow-hidden",
          "border border-white/70",
          "bg-white/85 backdrop-blur-2xl backdrop-saturate-150",
          "shadow-[0_12px_40px_rgba(0,0,0,0.12)]",
          "animate-in fade-in-0 zoom-in-95",
          "dark:border-white/10",
          "dark:bg-zinc-900/90",
          "dark:shadow-[0_16px_50px_rgba(0,0,0,0.4)]"
        )}
      >
        <SelectGroup>
          <SelectLabel>Styles</SelectLabel>

          {STYLES.map((style) => {
            const fontClass = `font-${style.font}`

            return (
              <SelectItem
                key={style.name}
                value={style.name}
                className={fontClass + " capitalize"}
              >
                {style.name}
              </SelectItem>
            )
          })}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
