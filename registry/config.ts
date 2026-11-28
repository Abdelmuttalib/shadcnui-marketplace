import {
  iconLibraries,
  type IconLibrary,
  type IconLibraryName,
} from "shadcn/icons";
import { type RegistryItem, registryItemSchema } from "shadcn/schema";
import { z } from "zod";

import { BASE_COLORS, type BaseColor } from "@/registry/base-colors";
import { type Base, BASES } from "@/registry/bases";
import { bodyFonts, fonts, headingFonts } from "@/registry/fonts";
import { type Style, STYLES } from "@/registry/styles";
import { type Theme, THEMES } from "@/registry/themes";
import { EXAMPLES } from "./bases/base/shared/examples-registry";
import { ExampleName } from "./bases/base/shared/example-renderer";
import { DEFAULT_RADIUS, RADIIS } from "./registry-palettes";

const SHADCN_VERSION = "latest";
const DEFAULT_RADIUS_VALUE = "0.625rem";

export { type Base, BASES };
export { type Style, STYLES };
export { type Theme, THEMES };
export { BASE_COLORS, type BaseColor };
export { bodyFonts, fonts, headingFonts };
export { iconLibraries, type IconLibrary, type IconLibraryName };

export type BaseName = Base["name"];
export type StyleName = Style["name"];
export type ThemeName = Theme["name"];
export type BaseColorName = BaseColor["name"];
export type ChartColorName = Theme["name"];
export const REGISTRY_BASE_PARTS = ["theme", "font"] as const;
export type RegistryBasePart = (typeof REGISTRY_BASE_PARTS)[number];
export const POINTER_CURSOR_SELECTOR =
  'button:not(:disabled), [role="button"]:not(:disabled)';

// Derive font values from registry fonts (e.g., "font-inter" -> "inter").
const fontValues = bodyFonts.map((f) => f.name.replace("font-", "")) as [
  string,
  ...string[],
];
const fontHeadingValues = ["inherit", ...fontValues] as const;

export type FontValue = (typeof fontValues)[number];
export type FontHeadingValue = (typeof fontHeadingValues)[number];

export function getBodyFont(font: FontValue) {
  return bodyFonts.find((item) => item.name === `font-${font}`);
}

export function getHeadingFont(
  fontHeading: Exclude<FontHeadingValue, "inherit">
) {
  return headingFonts.find(
    (item) => item.name === `font-heading-${fontHeading}`
  );
}

export function getInheritedHeadingFontValue(font: FontValue) {
  return `var(${getBodyFont(font)?.font.variable ?? "--font-sans"})`;
}

export type Radius = (typeof RADIIS)[number];

export type RadiusValue = Radius;

export const designSystemConfigSchema = z.object({
  base: z.enum(BASES.map((b) => b.name) as [BaseName, ...BaseName[]]),
  style: z.enum(STYLES.map((s) => s.name) as [StyleName, ...StyleName[]]),
  iconLibrary: z.enum(
    Object.keys(iconLibraries) as [IconLibraryName, ...IconLibraryName[]]
  ),
  theme: z.enum(THEMES.map((t) => t.name) as [ThemeName, ...ThemeName[]]),
  font: z.enum(fontValues).default("inter"),
  fontHeading: z.enum(fontHeadingValues).default("inherit"),
  item: z.string().optional(),
  rtl: z.boolean().default(false),
  pointer: z.boolean().default(false),
  radius: z
    .enum(RADIIS.map((r) => r) as [RadiusValue, ...RadiusValue[]])
    .nullable(),
  template: z
    .enum([
      "next",
      "next-monorepo",
      "start",
      "react-router",
      "vite",
      "vite-monorepo",
      "react-router-monorepo",
      "start-monorepo",
      "astro",
      "astro-monorepo",
      "laravel",
    ])
    .default("next")
    .optional(),
  example: z
    .enum(EXAMPLES.map((r) => r) as [ExampleName, ...ExampleName[]])
    .default("preview"),
});

export type DesignSystemConfig = z.infer<typeof designSystemConfigSchema>;

export const DEFAULT_CONFIG: DesignSystemConfig = {
  base: "base",
  style: "libelle",
  theme: "neutral",
  iconLibrary: "lucide",
  font: "inter",
  fontHeading: "inherit",
  item: "Item",
  rtl: false,
  pointer: false,
  radius: null,
  template: "next",
  example: "preview",
};

export type Preset = {
  name: string;
  title: string;
  description: string;
} & Omit<DesignSystemConfig, "pointer">;

export type BaseStyle = {
  name: string;
  title: string;
  description: string;
} & Omit<DesignSystemConfig, "pointer">;

const BASES_STYLES: BaseStyle[] = BASES.flatMap((base) =>
  STYLES.map((style) => ({
    name: `${base}-${style.name}`,
    title: `${style.title} (${base})`,
    description: `${style.title} / ${style.iconLibrary} / ${style.font}`,
    base: base.name,
    style: style.name,
    theme: "neutral",
    example: "preview",
    iconLibrary: style.iconLibrary,
    font: style.font,
    fontHeading: style.fontHeading,
    item: "Item",
    rtl: false,
    radius: style.defaultRadius,
  }))
);

export function getThemesForBaseColor(baseColorName: string) {
  const baseColorNames = BASE_COLORS.map((bc) => bc.name);

  return THEMES.filter((theme) => {
    if (theme.name === baseColorName) {
      return true;
    }
    return !baseColorNames.includes(theme.name);
  });
}

export function getBase(name: BaseName) {
  return BASES.find((base) => base.name === name);
}

export function getStyle(name: StyleName) {
  return STYLES.find((style) => style.name === name);
}

export function getTheme(name: ThemeName) {
  return THEMES.find((theme) => theme.name === name);
}

export function getBaseColor(name: BaseColorName) {
  return BASE_COLORS.find((color) => color.name === name);
}

export function getIconLibrary(name: IconLibraryName) {
  return iconLibraries[name];
}

export function parseRegistryBaseParts(value: string | null) {
  if (value === null) {
    return { success: true as const, parts: undefined };
  }

  const aliases: Record<string, RegistryBasePart> = {
    theme: "theme",
    font: "font",
    fonts: "font",
  };
  const rawParts = value
    .split(",")
    .map((part) => part.trim().toLowerCase())
    .filter(Boolean);
  const invalid = rawParts.filter((part) => !aliases[part]);

  if (!rawParts.length || invalid.length) {
    return {
      success: false as const,
      error: `Invalid only value. Use one or more of: ${REGISTRY_BASE_PARTS.join(
        ", "
      )}`,
    };
  }

  return {
    success: true as const,
    parts: Array.from(new Set(rawParts.map((part) => aliases[part]))),
  };
}

// Builds a registry:theme item from a design system config.
export function buildRegistryTheme(config: DesignSystemConfig) {
  // const baseColor = getBaseColor(config.baseColor);
  const baseColor = getBaseColor("neutral");
  const theme = getTheme(config.theme);

  if (!baseColor || !theme) {
    throw new Error(
      `Base color "${"neutral"}" or theme "${config.theme}" not found`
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
  // const chartTheme = getTheme(config.chartColor);
  // if (chartTheme) {
  //   const chartLight = chartTheme.cssVars?.light as Record<string, string>;
  //   const chartDark = chartTheme.cssVars?.dark as Record<string, string>;
  //   for (let i = 1; i <= 5; i++) {
  //     const key = `chart-${i}`;
  //     if (chartLight?.[key]) lightVars[key] = chartLight[key];
  //     if (chartDark?.[key]) darkVars[key] = chartDark[key];
  //   }
  // }

  // Apply radius transformation.
  if (config.radius) {
    const radius = RADIIS.find((r) => r === config.radius);
    if (radius) {
      lightVars.radius = radius;
    }
  }

  return {
    name: `${"indigo"}-${config.theme}`,
    type: "registry:theme" as const,
    cssVars: {
      theme: Object.keys(themeVars).length > 0 ? themeVars : undefined,
      light: lightVars,
      dark: darkVars,
    },
  };
}

export function buildThemeForPreset(config: DesignSystemConfig) {
  const registryTheme = buildRegistryTheme(config);
  const radius = RADIIS.find((r) => r === config.radius);
  const radiusValue = config.radius
    ? (registryTheme.cssVars?.light?.radius ?? DEFAULT_RADIUS_VALUE)
    : (radius ?? registryTheme.cssVars?.light?.radius);

  return registryItemSchema.parse({
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: registryTheme.name,
    type: "registry:theme",
    cssVars: {
      ...registryTheme.cssVars,
      light: {
        ...registryTheme.cssVars.light,
        ...(radiusValue && { radius: radiusValue }),
      },
    },
  });
}

// Builds a registry:base item from a design system config.
export function buildRegistryBase(config: DesignSystemConfig) {
  const baseItem = getBase(config.base);
  const iconLibraryItem = getIconLibrary(config.iconLibrary);
  const normalizedFontHeading =
    config.fontHeading === config.font ? "inherit" : config.fontHeading;

  if (!baseItem || !iconLibraryItem) {
    throw new Error(
      `Base "${config.base}" or icon library "${config.iconLibrary}" not found`
    );
  }

  const registryTheme = buildRegistryTheme(config);

  // Build dependencies.
  const dependencies = [
    `shadcn@${SHADCN_VERSION}`,
    "class-variance-authority",
    "cn",
    "tw-animate-css",
    ...(baseItem.dependencies ?? []),
    ...iconLibraryItem.packages,
  ];

  const registryDependencies = ["utils"];
  const themeVars = {
    ...(registryTheme.cssVars?.theme ?? {}),
    ...(normalizedFontHeading === "inherit"
      ? { "--font-heading": getInheritedHeadingFontValue(config.font) }
      : {}),
  };

  if (config.font) {
    registryDependencies.push(`font-${config.font}`);
  }

  if (normalizedFontHeading !== "inherit") {
    registryDependencies.push(`font-heading-${normalizedFontHeading}`);
  }

  return {
    name: `${config.base}-${config.style}`,
    extends: "none",
    type: "registry:base" as const,
    config: {
      style: `${config.base}-${config.style}`,
      iconLibrary: iconLibraryItem.name,
      rtl: config.rtl,
      tailwind: {
        // baseColor: config.baseColor,
      },
    },
    dependencies,
    registryDependencies,
    cssVars: {
      ...registryTheme.cssVars,
      theme: Object.keys(themeVars).length > 0 ? themeVars : undefined,
    },
    css: {
      '@import "tw-animate-css"': {},
      '@import "shadcn/tailwind.css"': {},
      "@layer base": {
        "*": { "@apply border-border outline-ring/50": {} },
        body: { "@apply bg-background text-foreground": {} },
        ...(config.pointer && {
          [POINTER_CURSOR_SELECTOR]: {
            cursor: "pointer",
          },
        }),
      },
    },
    ...(config.rtl && {
      docs: `To learn how to set up the RTL provider and fonts for your app, see https://ui.shadcn.com/docs/rtl/${
        config.template === "next-monorepo"
          ? "next"
          : (config.template ?? "next")
      }`,
    }),
  };
}

export function buildPartialRegistryBase(
  config: DesignSystemConfig,
  parts: RegistryBasePart[]
) {
  const uniqueParts = Array.from(new Set(parts));
  const normalizedFontHeading =
    config.fontHeading === config.font ? "inherit" : config.fontHeading;
  const partialConfig: {
    tailwind?: {
      // baseColor?: string;
    };
  } = {};
  const registryDependencies: string[] = [];
  const cssVars: NonNullable<RegistryItem["cssVars"]> = {};

  if (uniqueParts.includes("theme")) {
    const registryTheme = buildRegistryTheme(config);

    partialConfig.tailwind = {
      // baseColor: config.baseColor,
    };

    if (registryTheme.cssVars.theme) {
      cssVars.theme = {
        ...(cssVars.theme ?? {}),
        ...registryTheme.cssVars.theme,
      };
    }
    cssVars.light = {
      ...(cssVars.light ?? {}),
      ...registryTheme.cssVars.light,
    };
    cssVars.dark = {
      ...(cssVars.dark ?? {}),
      ...registryTheme.cssVars.dark,
    };
  }

  if (uniqueParts.includes("font")) {
    registryDependencies.push(`font-${config.font}`);

    if (normalizedFontHeading !== "inherit") {
      registryDependencies.push(`font-heading-${normalizedFontHeading}`);
    } else {
      cssVars.theme = {
        ...(cssVars.theme ?? {}),
        "--font-heading": getInheritedHeadingFontValue(config.font),
      };
    }
  }

  return {
    name: `${config.base}-${config.style}-${uniqueParts.join("-")}`,
    extends: "none",
    type: "registry:base" as const,
    ...(Object.keys(partialConfig).length > 0 && { config: partialConfig }),
    ...(registryDependencies.length > 0 && { registryDependencies }),
    ...(Object.keys(cssVars).length > 0 && { cssVars }),
  } satisfies RegistryItem;
}
