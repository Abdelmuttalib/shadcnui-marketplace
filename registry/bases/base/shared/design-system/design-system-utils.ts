import { registryThemes as themes } from "@/registry/registry-themes";
import { ThemeMode } from "@/lib/themes";
import { getStyleVariablesPrefix } from "@/registry/styles-components";

import { designSystemTokens } from "./design-system-tokens";
import { StyleName } from "@/registry/styles";
import { getDefaultStyle, getStyleByName } from "@/lib/services/presets";

export type DesignSystemThemeMode = ThemeMode;

export type DesignSystemTheme = keyof typeof themes;

export function getDesignSystemVariables({
  style,
  theme,
  radius,
  themeMode,
}: {
  style: StyleName;
  theme?: DesignSystemTheme | null;
  radius?: string | null;
  themeMode: DesignSystemThemeMode;
}): Record<string, string> {
  const prefix = getStyleVariablesPrefix(style);

  const variables: Record<string, string> = {};

  // Map style-specific tokens to generic semantic tokens.
  Object.entries(designSystemTokens).forEach(([semantic, token]) => {
    variables[`--${token}`] = `var(--${prefix}-${token})`;
  });

  // Map generic radius to the selected style's radius.
  variables["--radius"] = `var(--${prefix}-radius)`;

  // Apply theme overrides.
  if (theme) {
    console.log("THEME", theme, themeMode);
    // return;
    const paletteVariables = themes[theme][themeMode];

    Object.entries(paletteVariables).forEach(([key, value]) => {
      variables[`--${prefix}-${key}`] = value.includes("oklch")
        ? value
        : `oklch(${value})`;
    });
  }

  // Apply radius override.
  if (radius) {
    variables[`--${prefix}-radius`] = radius;
  }

  return variables;
}

export function getDesignSystemClasses(styleName: StyleName) {
  const style = getStyleByName(styleName);
  const fontClass = "font-";

  if (!style) return fontClass + getDefaultStyle().font;

  return fontClass + style.font;
}
