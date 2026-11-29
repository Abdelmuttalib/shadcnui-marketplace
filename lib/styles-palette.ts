import { getStyleByName } from "@/lib/services/presets";
import {
  RegistryThemeColors,
  RegistryThemeName,
  registryThemes as themes,
} from "../registry/registry-themes";
import { ThemeMode } from "@/lib/themes";
import { StyleName } from "../registry/styles";
import { getStyleVariablesPrefix } from "../registry/styles-components";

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
export function getStylePaletteVariables({
  style,
  theme,
  themeMode,
  radius,
}: {
  style: StyleName;
  theme: RegistryThemeName;
  themeMode: ThemeMode;
  radius: string;
}): Partial<RegistryThemeColors> {
  const paletteDefinition = themes[theme];

  if (!paletteDefinition) {
    return {};
  }

  const themePalette = paletteDefinition[themeMode];

  if (!themePalette) {
    return {};
  }

  const prefix = getStyleVariablesPrefix(style);

  return Object.fromEntries(
    Object.entries(themePalette).map(([key, value]) => [
      `--${prefix}-${key}`,
      `oklch(${value})`,
    ])
  );
}

// export function getStyleThemeCss({
//   style,
//   theme,
// }: {
//   style: string;
//   theme: StylePalette;
// }) {
//   const paletteDefinition = themes[theme];

//   if (!paletteDefinition) return "";

//   const prefix = getStyleVariablesPrefix(style);

//   function buildDeclarations(variables: Record<string, string>) {
//     return Object.entries(variables)
//       .map(([key, value]) => `--${prefix}-${key}: oklch(${value});`)
//       .join("\n");
//   }

//   const lightVariables = buildDeclarations(paletteDefinition.light);

//   const darkVariables = buildDeclarations(paletteDefinition.dark);

//   return `
//     & {
//       ${lightVariables}
//     }

//     &.dark,
//     & .dark {
//       ${darkVariables}
//     }
//   `;
// }

export function getStyleThemeCss({
  style,
  theme,
  selector,
}: {
  style: StyleName;
  theme: RegistryThemeName;
  selector: string;
}) {
  const themeDefinition = themes[theme];

  if (!themeDefinition) return "";

  const prefix = getStyleVariablesPrefix(style);

  function buildDeclarations(variables: Record<string, string>) {
    return Object.entries(variables)
      .map(([key, value]) => `--${prefix}-${key}: oklch(${value});`)
      .join("\n");
  }

  return `
    ${selector} {
      ${buildDeclarations(themeDefinition.light)}
    }

    .dark ${selector},
    ${selector}.dark {
      ${buildDeclarations(themeDefinition.dark)}
    }
  `;
}

export function getDefaultStyleTheme(styleName: StyleName) {
  const style = getStyleByName(styleName);

  if (!style) return null;

  return style?.defaultPalette;
}
