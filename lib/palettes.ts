import { themePalettes } from "@/registry/registry-palettes";
import { StyleName } from "@/registry/styles";

export const MAIN_PALETTE_COLORS_KEYS: ThemePaletteVariableKey[] = [
  "primary",
  "secondary",
  "background",
  // "foreground",
  "card",
  // "border",
  // "destructive-foreground",
  "accent",
];

export const mainPaletteColorsKeys = MAIN_PALETTE_COLORS_KEYS;

export type StyleThemePaletteName = `palette-${StyleName}`;

export type ThemePaletteName =
  | "palette-1"
  | "palette-2"
  | "palette-3"
  | "palette-4"
  | "palette-5"
  | "palette-6"
  | "palette-7"
  | "palette-8"
  | "palette-9"
  | "palette-10"
  | "palette-11"
  | "palette-12"
  | "palette-13"
  | "palette-14"
  | "palette-15"
  | "palette-16"
  | "palette-17"
  | "palette-18"
  | "palette-19"
  | StyleThemePaletteName;

export type ThemePaletteVariableKey =
  | "background"
  | "foreground"
  | "card"
  | "card-foreground"
  | "popover"
  | "popover-foreground"
  | "primary"
  | "primary-foreground"
  | "secondary"
  | "secondary-foreground"
  | "destructive"
  | "destructive-foreground"
  | "muted"
  | "muted-foreground"
  | "accent"
  | "accent-foreground"
  | "border"
  | "input"
  | "ring"
  | "chart-1"
  | "chart-2"
  | "chart-3"
  | "chart-4"
  | "chart-5"
  | "sidebar-background"
  | "sidebar-foreground"
  | "sidebar-primary"
  | "sidebar-primary-foreground"
  | "sidebar-accent"
  | "sidebar-accent-foreground"
  | "sidebar-border"
  | "sidebar-ring";

export type ThemeMode = "light" | "dark";

export type ThemePaletteColors = Record<ThemePaletteVariableKey, string>;

export type ThemePaletteDefinition = Record<ThemeMode, ThemePaletteColors>;

export type ThemePalette = Record<ThemePaletteName, ThemePaletteDefinition>;

export const themePalettesListEntries = Object.entries(themePalettes);
export const PALETTES_KEYS = Object.keys(themePalettes) as ThemePaletteName[];
export const PALETTES = Object.entries(themePalettes);

export const DEFAULT_THEME_PALETTE = null;
