"use client"

import {
  CSSProperties,
  ReactNode,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react"
import { cn } from "cn"
import { useTheme } from "next-themes"

import { getResolvedTheme } from "@/lib/registry"
import { StyleName } from "@/registry/styles"
import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params"

import { DesignSystemPortalContext } from "./design-system-context"
import { getStyleFonts } from "./design-system-fonts"
import {
  applyGlobalDesignSystem,
  captureGlobalEnvironment,
  restoreGlobalEnvironment,
} from "./design-system-global"
import {
  DesignSystemTheme,
  getDesignSystemClasses,
  getDesignSystemVariables,
  getStyleThemeCss,
  DesignSystemThemeMode as ThemeMode,
} from "./design-system-utils"

interface DesignSystemEnvironmentProps {
  children: ReactNode

  style: StyleName

  theme?: DesignSystemTheme

  radius?: string

  themeMode?: ThemeMode

  className?: string

  // New
  global?: boolean
}

function applyEnvironmentAttributes(
  element: HTMLElement,
  style: StyleName,
  themeMode: ThemeMode,
  variables: Record<string, string>
) {
  element.dataset.designSystem = style
  element.dataset.theme = themeMode

  element.classList.toggle("dark", themeMode === "dark")
  element.classList.toggle("light", themeMode === "light")

  // Remove previously applied environment variables.
  const previousVariables =
    element.dataset.environmentVariables?.split(" ").filter(Boolean) ?? []

  previousVariables.forEach((variable) => {
    element.style.removeProperty(variable)
  })

  // Apply current variables.
  Object.entries(variables).forEach(([key, value]) => {
    element.style.setProperty(key, value)
  })

  element.dataset.environmentVariables = Object.keys(variables).join(" ")
}

export function DesignSystemEnvironment({
  children,
  style,
  theme,
  radius,
  themeMode: themeProp,
  className,

  global = false,
}: DesignSystemEnvironmentProps) {
  const { resolvedTheme } = useTheme()

  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
    null
  )

  const portalContainerRef = useRef<HTMLElement | null>(null)

  const [params] = useDesignSystemSearchParams()

  const activeTheme = params.theme

  const activeRadius = params.radius

  // Props from ExampleRenderer are authoritative.
  const selectedTheme = theme ?? activeTheme
  const selectedRadius = radius ?? activeRadius

  const themeMode: ThemeMode = themeProp ?? getResolvedTheme(resolvedTheme)

  const styleFonts = useMemo(() => getStyleFonts(style), [style])

  const variables = useMemo(
    () =>
      getDesignSystemVariables({
        style,
        theme: selectedTheme,
        radius: selectedRadius,
        themeMode,
      }),
    [style, selectedTheme, selectedRadius, themeMode]
  )

  const themeCss = useMemo(() => {
    if (!selectedTheme) return ""

    const themeCss = getStyleThemeCss({
      style,
      theme: selectedTheme,
      selector: global ? ":root" : ".design-system-environment",
    })

    return themeCss
  }, [style, selectedTheme, global])

  // Create a dedicated portal root for this environment.
  useEffect(() => {
    const element = document.createElement("div")

    element.className = cn(
      "design-system-portal-root",
      getDesignSystemClasses(style)
    )

    document.body.appendChild(element)

    portalContainerRef.current = element

    setPortalContainer(element)

    return () => {
      element.remove()

      portalContainerRef.current = null

      setPortalContainer(null)
    }
  }, [])

  const originalEnvironmentRef = useRef<ReturnType<
    typeof captureGlobalEnvironment
  > | null>(null)

  useLayoutEffect(() => {
    if (!global) return

    if (!originalEnvironmentRef.current) {
      originalEnvironmentRef.current = captureGlobalEnvironment(variables)
    }

    applyGlobalDesignSystem({
      style,
      theme: selectedTheme ?? "",
      themeMode,
      variables,
      themeCss,
    })
  }, [global, style, selectedTheme, themeMode, variables, themeCss])

  useEffect(() => {
    if (global) return

    if (originalEnvironmentRef.current) {
      restoreGlobalEnvironment(originalEnvironmentRef.current)
      originalEnvironmentRef.current = null
    }
  }, [global])

  useLayoutEffect(() => {
    if (!global) return

    const original = captureGlobalEnvironment(variables)

    applyGlobalDesignSystem({
      style,
      theme: selectedTheme ?? "",
      themeMode,
      variables,
      themeCss,

      // Actual font-family values.
      font: styleFonts.font,
      fontHeading: styleFonts.fontHeading,
    })

    return () => {
      restoreGlobalEnvironment(original)
    }
  }, [global, style, selectedTheme, themeMode, variables, themeCss, styleFonts])

  // Keep portal root classes synchronized with the design system.
  useEffect(() => {
    const element = portalContainerRef.current

    if (!element) return

    element.className = cn(
      "design-system-portal-root",
      getDesignSystemClasses(style)
    )
  }, [style])

  const environmentVariables = variables

  // Keep the portal root synchronized with the environment.
  useLayoutEffect(() => {
    const element = portalContainerRef.current

    if (!element) return

    applyEnvironmentAttributes(element, style, themeMode, environmentVariables)

    element.style.colorScheme = themeMode
  }, [style, themeMode, environmentVariables])

  return (
    <>
      <div
        data-design-system={style}
        data-theme={selectedTheme}
        data-theme-mode={themeMode}
        data-radius={selectedRadius}
        data-style-class={`style-${style}`}
        className={cn(
          "design-system-environment",
          "design-system-portal-root",
          getDesignSystemClasses(style),
          `style-${style}`,
          themeMode,
          className
        )}
        style={
          {
            ...environmentVariables,

            "--font-sans": styleFonts.font,
            "--font-heading": styleFonts.fontHeading,

            colorScheme: themeMode,
          } as CSSProperties
        }
      >
        {!global && themeCss && (
          <style dangerouslySetInnerHTML={{ __html: themeCss }} />
        )}

        <DesignSystemPortalContext.Provider value={portalContainer}>
          {children}
        </DesignSystemPortalContext.Provider>
      </div>
    </>
  )
}
