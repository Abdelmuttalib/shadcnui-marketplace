"use client"

import { cn } from "@/lib/utils"
import { StyleName } from "@/registry/styles"
import {
  getStyleBackgroundClassname,
  getStyleFontClassname,
} from "@/registry/styles-components"
import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params"

type StyleFontWrapperProps = React.ComponentPropsWithoutRef<"div"> & {
  sStyle?: StyleName
}

export function StyleFontWrapper({
  children,
  className,
  sStyle,
  ...props
}: StyleFontWrapperProps) {
  const [params, setParams] = useDesignSystemSearchParams()
  const { style } = params

  return (
    <div
      className={cn(getStyleFontClassname(sStyle || style), className)}
      {...props}
    >
      {children}
    </div>
  )
}

export function StyleCssWrapper({
  children,
  className,
  style,
}: Readonly<{
  children: React.ReactNode
  className?: string
  style?: StyleName
}>) {
  const [params, setParams] = useDesignSystemSearchParams()
  const { style: _style } = params

  return (
    <div
      className={cn(getStyleBackgroundClassname(style || _style), className)}
    >
      {children}
    </div>
  )
}
