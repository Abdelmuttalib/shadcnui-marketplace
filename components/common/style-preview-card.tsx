import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { mainThemeColorsKeys } from "@/lib/themes"
import { cn } from "@/lib/utils"
import { RichBadge } from "@/components/ui/rich-badge"
import { Typography } from "@/components/ui/typography"
import { StylePageExamplePreview } from "@/components/views/styles/style-page-example-preview"
import { StyleName } from "@/registry/styles"
import { getStyleVariablesPrefix } from "@/registry/styles-components"
import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params"

export function StylePreviewCard({
  title,
  style,
  link,
}: {
  title: string
  style: StyleName
  link?: {
    href: string
    newTab?: boolean
  }
}) {
  const [params, setParams] = useDesignSystemSearchParams()
  const { example: activeExample } = params

  const stylePrimaryColorCssVariableName = `--${getStyleVariablesPrefix(
    style
  )}-primary`
  const styleCssVariableWithPrefix = `--${getStyleVariablesPrefix(style)}`

  return (
    <div className="group relative flex max-h-120 min-h-120 w-full flex-col gap-2 overflow-hidden border bg-linear-to-r from-transparent to-accent p-6">
      {/* <div className="absolute inset-0 z-50 flex items-center justify-center bg-linear-to-br from-transparent to-accent"></div> */}

      {link ? (
        <Link
          href={link.href ?? `/styles/${style}`}
          className="absolute inset-0 z-20 h-full w-full"
          {...(link.newTab ? { target: "_blank" } : {})}
        >
          <span className="sr-only">link to {style} shadcn style</span>
        </Link>
      ) : null}

      <div className="z-10 flex w-full items-center justify-between">
        <Typography
          variant="3xl/semibold"
          className="font-[490] tracking-tight capitalize"
        >
          {title}{" "}
          {link && link.href ? (
            <ArrowRightIcon className="inline-block h-5 w-5 -rotate-45 text-muted-foreground/40 group-hover:text-foreground" />
          ) : null}
        </Typography>
        <div className="flex items-center gap-2">
          <div className="inline-flex items-center gap-2">
            <RichBadge variant="neutral" className="capitalize">
              Palette
            </RichBadge>
            <div className="flex rounded-sm border">
              {mainThemeColorsKeys.map((color, index) => (
                <div
                  key={`light-${color}`}
                  className={cn("size-6", {
                    "rounded-l-sm": index === 0,
                    "rounded-r-sm": index === mainThemeColorsKeys.length - 1,
                  })}
                  style={{
                    // backgroundColor: `oklch(${theme.light[color]})`,
                    backgroundColor: `var(${styleCssVariableWithPrefix}-${color})`,
                  }}
                  title={`${title}-${style}-${color}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="relative -ml-1">
        <div
          className="absolute top-0 left-0 z-10 flex size-[29rem] items-center justify-center opacity-40 blur-xl transition-all duration-200 ease-in-out group-hover:opacity-70 group-hover:blur-2xl"
          style={{
            backgroundColor: `oklch(var(${stylePrimaryColorCssVariableName}))`,
          }}
        ></div>
        <StylePageExamplePreview
          id={`${style}-${activeExample}-example-preview`}
          styleProp={style}
          activeExample={activeExample}
          hideBadge={true}
          // className="absolute left-1/2 top-0 z-50 w-[1440px] max-w-[1440px] -translate-x-1/2"
          className="absolute top-0 left-0 z-20 w-[1440px] max-w-[1440px]"
          // className="absolute left-0 top-0 z-20 w-[70vw] max-w-[70vw]"
        />
      </div>
    </div>
  )
}
