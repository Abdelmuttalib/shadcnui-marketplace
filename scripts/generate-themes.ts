import fs from "node:fs";
import path from "node:path";

import { type RegistryItem } from "shadcn/schema";

import { themes } from "../registry/registry-palettes";
import { stylePalettes } from "../registry/generated-style-themes";
import { styles } from "../registry/styles";

/**
 * Output paths.
 */
const REGISTRY_THEMES_PATH = path.resolve("registry/registry-themes.ts");

const THEMES_PATH = path.resolve("registry/themes.ts");

/**
 * Types
 */

type ThemeModes = {
  light: Record<string, string>;
  dark: Record<string, string>;
};

type ThemeRegistry = Record<string, ThemeModes>;

type ThemeMetadata = {
  title: string;
};

function normalizeColor(value: string): string {
  const normalized = value.trim();

  // Already wrapped.
  if (/^oklch\(/i.test(normalized)) {
    return normalized;
  }

  // Wrap bare OKLCH channels.
  return `oklch(${normalized})`;
}

function normalizePalette(theme: ThemeModes): ThemeModes {
  return {
    light: Object.fromEntries(
      Object.entries(theme.light).map(([key, value]) => [
        key,
        normalizeColor(value),
      ])
    ),

    dark: Object.fromEntries(
      Object.entries(theme.dark).map(([key, value]) => [
        key,
        normalizeColor(value),
      ])
    ),
  };
}

/**
 * Convert a theme name into a readable title.
 *
 * Examples:
 *
 * theme-1       -> Palette 1
 * theme-default -> Palette Default
 * theme-carbon  -> Palette Carbon
 */
function createPaletteTitle(name: string): string {
  return (
    name
      // .replace(/^theme-/, "")
      .replace(/[-_]/g, " ")
      .replace(/\b\w/g, (character) => character.toUpperCase())
  );
}

/**
 * Get metadata for generated style palettes.
 *
 * This allows us to preserve the actual style titles
 * instead of generating them from their theme names.
 */
function getStyleMetadata(): Record<string, ThemeMetadata> {
  return Object.fromEntries(
    styles.map((style) => [
      style.defaultPalette,
      {
        title: style.title,
      },
    ])
  );
}

/**
 * Merge manually maintained palettes and generated
 * style palettes into one unified registry.
 *
 * Manual palettes:
 * registry/registry-palettes.tsx
 *
 * Generated style palettes:
 * registry/generated-style-themes.ts
 */
function generateRegistryThemes(): ThemeRegistry {
  const registry: ThemeRegistry = {};

  /**
   * Add palettes while preventing duplicate names.
   */
  function addPalettes(palettes: Record<string, ThemeModes>, source: string) {
    for (const [name, theme] of Object.entries(palettes)) {
      if (registry[name]) {
        throw new Error(`Duplicate theme "${name}" found in ${source}.`);
      }

      if (!theme.light || !theme.dark) {
        throw new Error(
          `Theme "${name}" must contain both light and dark modes.`
        );
      }

      // registry[name] = {
      //   light: { ...theme.light },
      //   dark: { ...theme.dark },
      // };

      registry[name] = normalizePalette(theme);
    }
  }

  /**
   * Add manually maintained palettes first.
   */
  addPalettes(themes as Record<string, ThemeModes>, "registry-palettes.tsx");

  /**
   * Add generated style palettes.
   */
  addPalettes(
    stylePalettes as Record<string, ThemeModes>,
    "generated-style-themes.ts"
  );

  return registry;
}

/**
 * Generate Shadcn-compatible registry items.
 *
 * Each theme becomes:
 *
 * {
 *   name: "theme-1",
 *   title: "Palette 1",
 *   type: "registry:theme",
 *   cssVars: {
 *     light: {},
 *     dark: {}
 *   }
 * }
 */
function generateRegistryItems(registry: ThemeRegistry): RegistryItem[] {
  const styleMetadata = getStyleMetadata();

  return Object.entries(registry).map(([name, theme]) => {
    const metadata = styleMetadata[name];

    return {
      name,
      title: metadata?.title ?? createPaletteTitle(name),
      type: "registry:theme",

      cssVars: {
        light: theme.light,
        dark: theme.dark,
      },
    };
  }) as RegistryItem[];
}

/**
 * Generate registry-themes.ts.
 *
 * This is the unified object used by the application.
 */
function generateRegistryThemesFile(registry: ThemeRegistry): string {
  return `// This file is auto-generated.
// Do not edit manually.

import { ThemeMode } from "@/lib/themes";

export const registryThemes = ${JSON.stringify(registry, null, 2)} as const;

export const REGISTRY_THEMES = registryThemes;

export const THEMES = registryThemes;

export type RegistryThemes = typeof registryThemes;

export type RegistryTheme = RegistryThemes[RegistryThemeName];

export type RegistryThemeName = keyof RegistryThemes;

export type RegistryThemeModes = RegistryTheme[ThemeMode];

export type RegistryThemeColors = RegistryThemeModes;

export type RegistryThemeColorKey = keyof RegistryThemeColors;
`;
}

/**
 * Generate themes.ts.
 *
 * This is the final Shadcn registry output.
 */
function generateThemesFile(themes: RegistryItem[]): string {
  return `// This file is auto-generated.
// Do not edit manually.

import { type RegistryItem } from "shadcn/schema";

export const THEMES: RegistryItem[] = ${JSON.stringify(themes, null, 2)};
`;
}

/**
 * Write generated files.
 */
function writeFile(filePath: string, content: string): void {
  fs.mkdirSync(path.dirname(filePath), {
    recursive: true,
  });

  fs.writeFileSync(filePath, content, "utf8");
}

/**
 * Main generator.
 */
function main() {
  console.log("\nGenerating unified theme registry...\n");

  /**
   * 1. Combine all theme sources.
   */
  const registry = generateRegistryThemes();

  console.log(`Combined palettes: ${Object.keys(registry).length}`);

  /**
   * 2. Generate unified registry object.
   */
  const registryThemesOutput = generateRegistryThemesFile(registry);

  writeFile(REGISTRY_THEMES_PATH, registryThemesOutput);

  console.log(`Generated: ${REGISTRY_THEMES_PATH}`);

  /**
   * 3. Generate Shadcn registry items.
   */
  const themes = generateRegistryItems(registry);

  const themesOutput = generateThemesFile(themes);

  writeFile(THEMES_PATH, themesOutput);

  console.log(`Generated: ${THEMES_PATH}`);

  /**
   * 4. Summary.
   */
  console.log("\nTheme registry generated successfully.\n");

  console.log(`Total themes: ${themes.length}`);

  console.log(`Manual palettes: ${Object.keys(themes).length}`);

  console.log(`Style palettes: ${Object.keys(stylePalettes).length}`);

  console.log("");
}

main();
