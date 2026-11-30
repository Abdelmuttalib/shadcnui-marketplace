import { registryThemes as themes } from "@/registry/registry-themes";
import {
  RegistryThemeColorKey,
  RegistryThemeColors,
  registryThemes,
} from "@/registry/registry-themes";

export const MAIN_THEME_COLORS_KEYS: RegistryThemeColorKey[] = [
  "primary",
  "secondary",
  "background",
  // "foreground",
  "card",
  // "border",
  // "destructive-foreground",
  "accent",
];

export const mainThemeColorsKeys = MAIN_THEME_COLORS_KEYS;

export type ThemeName = keyof typeof registryThemes;

export type ThemeVariableKey = RegistryThemeColorKey;

export type ThemeMode = "light" | "dark";

export type ThemeColors = RegistryThemeColors;

export type ThemeDefinition = Record<ThemeMode, ThemeColors>;

export type ThemeRegistry = Record<ThemeName, ThemeDefinition>;

export const themeEntries = Object.entries(themes);
export const THEME_KEYS = Object.keys(themes) as ThemeName[];
export const THEMES = Object.entries(themes);

export const DEFAULT_THEME: ThemeName | null = null;

export function isThemeName(value: string): value is ThemeName {
  return THEME_KEYS.includes(value as ThemeName);
}

export function isThemeMode(value: string): value is ThemeMode {
  return value === "light" || value === "dark";
}
