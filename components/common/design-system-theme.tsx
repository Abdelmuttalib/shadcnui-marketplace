"use client";

import React, { ReactNode, useMemo } from "react";
import { useTheme } from "next-themes";

import { StyleName } from "@/registry/styles";
import { registryThemes as themes } from "@/registry/registry-themes";
import { ThemeMode } from "@/lib/themes";
import { designSystemTokens } from "@/registry/bases/base/shared/design-system/design-system-tokens";
import {
  getStyleFontClassname,
  getStyleVariablesPrefix,
} from "@/registry/styles-components";
import { cn } from "@/lib/utils";

interface DesignSystemThemeProps {
  children: ReactNode;
  style: StyleName;
  theme?: keyof typeof themes;
  radius?: string;
  themeMode?: ThemeMode;
  className?: string;
}

export function DesignSystemTheme({
  children,
  style,
  theme,
  radius,
  themeMode: themeProp,
  className,
}: DesignSystemThemeProps) {
  const { theme: nextTheme, resolvedTheme } = useTheme();

  const themeMode =
    themeProp ??
    (nextTheme === "system" ? resolvedTheme : nextTheme) ??
    "light";

  const variables = useMemo(() => {
    const prefix = getStyleVariablesPrefix(style);

    const vars: Record<string, string> = {};

    // Apply theme variables using the style-specific prefix
    if (theme) {
      const paletteVars = themes[theme][theme as ThemeMode];

      Object.entries(paletteVars).forEach(([key, value]) => {
        vars[`--${prefix}-${key}`] = `oklch(${value})`;
      });
    }

    // Apply style-specific CSS variable references
    Object.values(designSystemTokens).forEach((token) => {
      vars[`--${token}`] = `var(--${prefix}-${token})`;
    });

    // Apply radius
    if (radius) {
      vars["--radius"] = radius;
      vars[`--${prefix}-radius`] = radius;
    }

    return vars;
  }, [style, theme, radius, theme]);

  const styleFontClass = getStyleFontClassname(style);

  return (
    <div
      className={cn(className, styleFontClass)}
      data-design-system={style}
      data-theme={theme}
      style={variables as React.CSSProperties}
    >
      {children}
    </div>
  );
}
