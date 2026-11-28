import { decodePreset, type PresetConfig } from "shadcn/preset";
import { getBaseColor } from "./base-colors";
import { getTheme } from "./theme";
import {
  DesignSystemConfig,
  presetConfigToDesignSystem,
} from "./design-system";
import { Style } from "@/registry/styles";

export type RegistryThemeCssVars = {
  theme?: Record<string, string>;
  light?: Record<string, string>;
  dark?: Record<string, string>;
};

export function buildCssRule(
  selector: string,
  cssVars?: Record<string, string>
): string {
  const declarations = Object.entries(cssVars ?? {})
    .filter(([, value]) => Boolean(value))
    .map(([key, value]) => `  --${key}: ${value};`)
    .join("\n");

  if (!declarations) {
    return `${selector} {}\n`;
  }

  return `${selector} {\n${declarations}\n}\n`;
}

export function buildThemeCssText(cssVars: RegistryThemeCssVars): string {
  return [
    buildCssRule(":root", {
      ...(cssVars.theme ?? {}),
      ...(cssVars.light ?? {}),
    }),
    buildCssRule(".dark", cssVars.dark),
  ].join("\n");
}

export function buildScopedCssText(
  cssVars: RegistryThemeCssVars,
  selector: string
): string {
  return [
    buildCssRule(selector, {
      ...(cssVars.theme ?? {}),
      ...(cssVars.light ?? {}),
    }),
    buildCssRule(`.dark ${selector}, ${selector}.dark`, cssVars.dark),
  ].join("\n");
}

// Builds a registry:theme item from a design system config.
export function buildRegistryTheme(config: DesignSystemConfig) {
  const RADII = [
    { name: "default", label: "Default", value: "" },
    { name: "none", label: "None", value: "0" },
    { name: "small", label: "Small", value: "0.45rem" },
    { name: "medium", label: "Medium", value: "0.625rem" },
    { name: "large", label: "Large", value: "0.875rem" },
  ] as const;

  const baseColor = getBaseColor(config.baseColor);
  const theme = getTheme(config.theme);

  if (!baseColor || !theme) {
    throw new Error(
      `Base color "${config.baseColor}" or theme "${config.theme}" not found`
    );
  }

  // Merge base color and theme CSS vars.
  const lightVars: Record<string, string> = {
    ...(baseColor.cssVars?.light as Record<string, string>),
    ...(theme.cssVars?.light as Record<string, string>),
  };
  const darkVars: Record<string, string> = {
    ...(baseColor.cssVars?.dark as Record<string, string>),
    ...(theme.cssVars?.dark as Record<string, string>),
  };
  const themeVars: Record<string, string> = {};

  // Apply chart color override.
  const chartTheme = getTheme(config.chartColor);
  if (chartTheme) {
    const chartLight = chartTheme.cssVars?.light as Record<string, string>;
    const chartDark = chartTheme.cssVars?.dark as Record<string, string>;
    for (let i = 1; i <= 5; i++) {
      const key = `chart-${i}`;
      if (chartLight?.[key]) lightVars[key] = chartLight[key];
      if (chartDark?.[key]) darkVars[key] = chartDark[key];
    }
  }

  // Apply menu accent transformation.
  if (config.menuAccent === "bold") {
    lightVars.accent = lightVars.primary;
    lightVars["accent-foreground"] = lightVars["primary-foreground"];
    darkVars.accent = darkVars.primary;
    darkVars["accent-foreground"] = darkVars["primary-foreground"];
    // lightVars["sidebar-accent"] = lightVars.primary
    // lightVars["sidebar-accent-foreground"] = lightVars["primary-foreground"]
    // darkVars["sidebar-accent"] = darkVars.primary
    // darkVars["sidebar-accent-foreground"] = darkVars["primary-foreground"]
  }

  // Apply radius transformation.
  if (config.radius && config.radius !== "default") {
    const radius = RADII.find((r) => r.name === config.radius);
    if (radius?.value) {
      lightVars.radius = radius.value;
    }
  }

  return {
    name: `${config.baseColor}-${config.theme}`,
    type: "registry:theme" as const,
    cssVars: {
      theme: Object.keys(themeVars).length > 0 ? themeVars : undefined,
      light: lightVars,
      dark: darkVars,
    },
  };
}

export type BuiltTheme = ReturnType<typeof buildRegistryTheme>;

const themeCache = new Map<string, BuiltTheme>();
const presetCache = new Map<string, PresetConfig>();
const scopedCssCache = new Map<string, string>();

export function getDecodedPreset(code: string): PresetConfig | null {
  const cached = presetCache.get(code);
  if (cached) return cached;
  const preset = decodePreset(code);
  if (!preset) return null;
  presetCache.set(code, preset);
  return preset;
}

export function getBuiltTheme(code: string): BuiltTheme | null {
  const cached = themeCache.get(code);
  if (cached) return cached;
  const preset = getDecodedPreset(code);
  if (!preset) return null;
  const effectiveRadius = preset.style === "lyra" ? "none" : preset.radius;
  const theme = buildRegistryTheme(
    presetConfigToDesignSystem({ ...preset, radius: effectiveRadius })
  );
  themeCache.set(code, theme);
  return theme;
}

export function getScopedCss(code: string, selector: string): string {
  const key = `${code}|${selector}`;
  const cached = scopedCssCache.get(key);
  if (cached) return cached;
  const theme = getBuiltTheme(code);
  if (!theme) return "";
  const text = buildScopedCssText(theme.cssVars, selector);
  scopedCssCache.set(key, text);
  return text;
}

export type StyleColors = {
  background: string;
  foreground: string;
  popover: string;
  sidebar: string;
  primary: string;
  secondary: string;
  chart1: string;
  chart2: string;
  chart3: string;
  chart4: string;
  chart5: string;
  card: string;
  accent: string;
  destructive: string;
};

export function extractPresetColors(config: PresetConfig): StyleColors {
  const { cssVars } = buildRegistryTheme(presetConfigToDesignSystem(config));
  const merged = { ...(cssVars.theme ?? {}), ...(cssVars.light ?? {}) };
  return {
    background: merged.background ?? "oklch(0 0 0)",
    foreground: merged.foreground ?? "oklch(1 0 0)",
    popover: merged.popover ?? "oklch(0 0 0)",
    primary: merged.primary ?? "oklch(0 0 0)",
    secondary: merged.secondary ?? "oklch(1 0 0)",
    chart1: merged["chart-1"] ?? "oklch(0.7 0 0)",
    chart2: merged["chart-2"] ?? "oklch(0.7 0 0)",
    chart3: merged["chart-3"] ?? "oklch(0.7 0 0)",
    chart4: merged["chart-4"] ?? "oklch(0.7 0 0)",
    chart5: merged["chart-5"] ?? "oklch(0.7 0 0)",
    sidebar: merged.sidebar ?? "oklch(0.95 0.1 0)",
    card: merged.card ?? "oklch(0.95 0.1 0)",
    accent: merged.accent ?? "oklch(0.95 0.1 0)",
    destructive: merged.destructive ?? "oklch(0.55 0.2 25)",
  };
}

export function extractStyleColors(config: PresetConfig): StyleColors {
  const { cssVars } = buildRegistryTheme(presetConfigToDesignSystem(config));
  const merged = { ...(cssVars.theme ?? {}), ...(cssVars.light ?? {}) };
  return {
    background: merged.background ?? "oklch(0 0 0)",
    foreground: merged.foreground ?? "oklch(1 0 0)",
    popover: merged.popover ?? "oklch(0 0 0)",
    primary: merged.primary ?? "oklch(0 0 0)",
    secondary: merged.secondary ?? "oklch(1 0 0)",
    chart1: merged["chart-1"] ?? "oklch(0.7 0 0)",
    chart2: merged["chart-2"] ?? "oklch(0.7 0 0)",
    chart3: merged["chart-3"] ?? "oklch(0.7 0 0)",
    chart4: merged["chart-4"] ?? "oklch(0.7 0 0)",
    chart5: merged["chart-5"] ?? "oklch(0.7 0 0)",
    sidebar: merged.sidebar ?? "oklch(0.95 0.1 0)",
    card: merged.card ?? "oklch(0.95 0.1 0)",
    accent: merged.accent ?? "oklch(0.95 0.1 0)",
    destructive: merged.destructive ?? "oklch(0.55 0.2 25)",
  };
}

export function extractStyleColorsVariables(style: Style): StyleColors {
  const styleCssPrefix = style.cssPrefix;

  return {
    primary: `var(--${styleCssPrefix}-primary)`,
    secondary: `var(--${styleCssPrefix}-secondary)`,
    chart1: `var(--${styleCssPrefix}-chart-1)`,
    chart2: `var(--${styleCssPrefix}-chart-2)`,
    chart3: `var(--${styleCssPrefix}-chart-3)`,
    chart4: `var(--${styleCssPrefix}-chart-4)`,
    chart5: `var(--${styleCssPrefix}-chart-5)`,
    card: `var(--${styleCssPrefix}-card)`,
    accent: `var(--${styleCssPrefix}-accent)`,
    destructive: `var(--${styleCssPrefix}-destructive)`,
    background: `var(--${styleCssPrefix}-background)`,
    foreground: `var(--${styleCssPrefix}-foreground)`,
    popover: `var(--${styleCssPrefix}-popover)`,
    sidebar: `var(--${styleCssPrefix}-sidebar)`,
  };
}
