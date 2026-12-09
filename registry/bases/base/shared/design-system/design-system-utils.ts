import { getDefaultStyle, getStyleByName } from "@/lib/services/presets"
import { ThemeMode } from "@/lib/themes"
import {
  RegistryThemeColors,
  RegistryThemeName,
  registryThemes as themes,
} from "@/registry/registry-themes"
import { StyleName } from "@/registry/styles"
import { getStyleVariablesPrefix } from "@/registry/styles-components"

import { designSystemTokens } from "./design-system-tokens"

export type DesignSystemThemeMode = ThemeMode

export type DesignSystemTheme = keyof typeof themes

export function getDesignSystemVariables({
  style,
  theme,
  radius,
  themeMode,
}: {
  style: StyleName
  theme?: DesignSystemTheme | null
  radius?: string | null
  themeMode: DesignSystemThemeMode
}): Record<string, string> {
  const prefix = getStyleVariablesPrefix(style)

  const variables: Record<string, string> = {}

  // Map style-specific tokens to generic semantic tokens.
  Object.entries(designSystemTokens).forEach(([semantic, token]) => {
    variables[`--${token}`] = `var(--${prefix}-${token})`
  })

  // Map generic radius to the selected style's radius.
  variables["--radius"] = `var(--${prefix}-radius)`

  // Apply theme overrides.
  if (theme) {
    const paletteVariables = themes[theme][themeMode]

    Object.entries(paletteVariables).forEach(([key, value]) => {
      variables[`--${prefix}-${key}`] = value.includes("oklch")
        ? value
        : `oklch(${value})`
    })
  }

  // Apply radius override.
  if (radius) {
    variables[`--${prefix}-radius`] = radius
  }

  return variables
}

export function getDesignSystemClasses(styleName: StyleName) {
  const style = getStyleByName(styleName)
  const fontClass = "font-"

  if (!style) return fontClass + getDefaultStyle().font

  return fontClass + style.font
}

/**
 * Converts a theme into CSS custom properties for a specific style.
 *
 * Example:
 *
 * style = "moon"
 * theme = "blue"
 * theme = "light"
 *
 * Returns:
 *
 * {
 *   "--moon-background": "oklch(...)",
 *   "--moon-foreground": "oklch(...)",
 *   "--moon-primary": "oklch(...)",
 *   ...
 * }
 */
export function getStyleThemeVariables({
  style,
  theme,
  themeMode,
  radius,
}: {
  style: StyleName
  theme: RegistryThemeName
  themeMode: ThemeMode
  radius: string
}): Partial<RegistryThemeColors> {
  const paletteDefinition = themes[theme]

  if (!paletteDefinition) {
    return {}
  }

  const themePalette = paletteDefinition[themeMode]

  if (!themePalette) {
    return {}
  }

  const prefix = getStyleVariablesPrefix(style)

  return Object.fromEntries(
    Object.entries(themePalette).map(([key, value]) => [
      `--${prefix}-${key}`,
      `oklch(${value})`,
    ])
  )
}

export function getStyleThemeCss({
  style,
  theme,
  selector,
}: {
  style: StyleName
  theme: RegistryThemeName
  selector: string
}) {
  const themeDefinition = themes[theme]

  if (!themeDefinition) return ""

  const prefix = getStyleVariablesPrefix(style)

  function buildDeclarations(variables: Record<string, string>) {
    return Object.entries(variables)
      .map(([key, value]) => `--${prefix}-${key}: oklch(${value});`)
      .join("\n")
  }

  const lightVariables = buildDeclarations(themeDefinition.light)

  const darkVariables = buildDeclarations(themeDefinition.dark)

  return `
    ${selector} {
      ${lightVariables}
    }

    .dark ${selector},
    ${selector}.dark {
      ${darkVariables}
    }
  `
}

export function getDefaultStyleTheme(styleName: StyleName) {
  const style = getStyleByName(styleName)

  if (!style) return null

  return style?.defaultPalette
}
