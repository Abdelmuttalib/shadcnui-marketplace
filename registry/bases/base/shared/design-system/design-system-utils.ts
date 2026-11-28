import { themePalettes } from "@/registry/registry-palettes";
import { ThemeMode } from "@/lib/palettes";
import { getStyleVariablesPrefix } from "@/registry/styles-components";

import { designSystemTokens } from "./design-system-tokens";
import { StyleName } from "@/registry/styles";
import { getDefaultStyle, getStyleByName } from "@/lib/services/presets";

export type DesignSystemThemeMode = ThemeMode;

export type DesignSystemPalette = keyof typeof themePalettes;

export function getDesignSystemVariables({
  style,
  palette,
  radius,
  theme,
}: {
  style: StyleName;
  palette?: DesignSystemPalette | null;
  radius?: string | null;
  theme: DesignSystemThemeMode;
}): Record<string, string> {
  const prefix = getStyleVariablesPrefix(style);

  const variables: Record<string, string> = {};

  // Map style-specific tokens to generic semantic tokens.
  Object.entries(designSystemTokens).forEach(([semantic, token]) => {
    variables[`--${token}`] = `var(--${prefix}-${token})`;
  });

  // Map generic radius to the selected style's radius.
  variables["--radius"] = `var(--${prefix}-radius)`;

  // Apply palette overrides.
  if (palette) {
    const paletteVariables = themePalettes[palette][theme];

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
