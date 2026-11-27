"use client";

import { useLayoutEffect, useRef } from "react";
import { useTheme } from "next-themes";

import { useDesignSystemSearchParams } from "../../(create)/lib/search-params";

export function CustomizeUrlSync() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  const [params, setParams] = useDesignSystemSearchParams();

  /**
   * Prevent URL synchronization before initial URL restoration.
   */
  const initializedRef = useRef(false);

  /**
   * Prevent an old resolvedTheme value from overwriting
   * the theme we are restoring from the URL.
   */
  const pendingThemeRef = useRef<string | null>(null);

  /**
   * Keep the current appearance available to Zustand subscriptions.
   */
  const themeRef = useRef<string | null>(null);

  /**
   * 1. Restore customization from the URL.
   *
   * useLayoutEffect ensures stores are initialized before
   * the browser paints the customization preview.
   */
  // useLayoutEffect(() => {
  //   if (initializedRef.current) return;

  //   const theme = params.theme ?? "light";

  //   // Restore theme.
  //   themeRef.current = theme;
  //   pendingThemeRef.current = theme;

  //   setTheme(theme);

  //   initializedRef.current = true;
  // }, [params.theme, setTheme, resolvedTheme]);

  /**
   * 3. Synchronize next-themes changes back into the URL.
   *
   * When the user has selected "system", we share the
   * currently resolved appearance instead.
   */
  // useEffect(() => {
  //   if (!initializedRef.current || !resolvedTheme) return;

  //   // Wait until next-themes has applied the URL theme.
  //   if (pendingThemeRef.current && resolvedTheme !== pendingThemeRef.current) {
  //     return;
  //   }

  //   pendingThemeRef.current = null;

  //   const appearance =
  //     resolvedTheme === "light" ? resolvedTheme : (theme ?? resolvedTheme);

  //   if (appearance !== "light" && appearance !== "dark") return;

  //   themeRef.current = appearance;

  //   void setParams({
  //     theme: appearance,
  //   });

  //   // void setParams({
  //   //   theme:
  //   //     resolvedTheme === "light" ? null : (resolvedTheme as CustomizeTheme),
  //   // });
  // }, [theme, resolvedTheme]);

  return null;
}

// import {
//   DEFAULT_RADIUS,
//   DEFAULT_THEME_PALETTE,
// } from "@/registry/registry-palettes";

// export const CUSTOMIZE_DEFAULTS = {
//   palette: DEFAULT_THEME_PALETTE,
//   radius: DEFAULT_RADIUS,
//   theme: "light",
//   example: "preview",
// } as const;

// export const CUSTOMIZE_QUERY_KEYS = [
//   "palette",
//   "radius",
//   "theme",
//   "example",
// ] as const;

// export type CustomizeTheme = ThemeMode;

// export function isCustomizeTheme(
//   value: string | null
// ): value is CustomizeTheme {
//   return value === "light" || value === "dark";
// }

// /**

// Updates customization parameters while preserving
// unrelated query parameters. */
// export function updateCustomizeUrl(
//   updates: Partial<Record<(typeof CUSTOMIZE_QUERY_KEYS)[number], string | null>>
// ) {
//   const url = new URL(window.location.href);
//   for (const [key, value] of Object.entries(updates)) {
//     if (value === null || value === undefined || value === "") {
//       url.searchParams.delete(key);
//     } else {
//       url.searchParams.set(key, value);
//     }
//   }

//   window.history.replaceState( window.history.state, "", ${url.pathname}${url.search}${url.hash} );
// }
