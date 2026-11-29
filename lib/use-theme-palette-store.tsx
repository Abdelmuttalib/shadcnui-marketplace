"use client";

import { useCallback, useMemo } from "react";

import { DEFAULT_THEME, type ThemeName } from "@/lib/themes";

import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params";

import { DEFAULT_RADIUS, ThemeRadius } from "@/lib/radius";
import { getDefaultStyleTheme } from "./styles-palette";

type ThemePaletteState = {
  activePalette: ThemeName | null;
  setActivePalette: (value: ThemeName | null) => void;

  activeRadius: ThemeRadius | null;
  setActiveRadius: (value: ThemeRadius | null) => void;

  onResetPalette: () => void;
  onResetRadius: () => void;
};

export function useThemePaletteStore(): ThemePaletteState;

export function useThemePaletteStore<T>(
  selector: (state: ThemePaletteState) => T
): T;

export function useThemePaletteStore<T>(
  selector?: (state: ThemePaletteState) => T
) {
  const [params, setParams] = useDesignSystemSearchParams();

  /**
   * Palette
   *
   * Explicit URL theme takes precedence.
   * Otherwise, use the selected style's default theme.
   */
  const activePalette = useMemo(
    () => params.theme ?? getDefaultStyleTheme(params.style) ?? DEFAULT_THEME,
    [params.theme, params.style]
  );

  const setActivePalette = useCallback(
    (value: ThemeName | null) => {
      const styleDefaultPalette = getDefaultStyleTheme(params.style);

      void setParams({
        theme: !value || value === styleDefaultPalette ? null : value,
      });
    },
    [params.style, setParams]
  );

  /**
   * Radius
   *
   * Explicit URL radius takes precedence.
   * Otherwise, use the default radius.
   */
  const activeRadius = params.radius ?? DEFAULT_RADIUS;

  const setActiveRadius = useCallback(
    (value: ThemeRadius | null) => {
      void setParams({
        radius: !value || value === DEFAULT_RADIUS ? null : value,
      });
    },
    [setParams]
  );

  /**
   * Reset
   *
   * Remove the URL overrides.
   */
  const onResetPalette = useCallback(() => {
    void setParams({
      theme: null,
    });
  }, [setParams]);

  const onResetRadius = useCallback(() => {
    void setParams({
      radius: null,
    });
  }, [setParams]);

  const state = useMemo<ThemePaletteState>(
    () => ({
      activePalette,
      setActivePalette,

      activeRadius,
      setActiveRadius,

      onResetPalette,
      onResetRadius,
    }),
    [
      activePalette,
      setActivePalette,
      activeRadius,
      setActiveRadius,
      onResetPalette,
      onResetRadius,
    ]
  );

  return selector ? selector(state) : state;
}

// // theme-theme-store.ts
// import { create } from "zustand";

// import {
//   DEFAULT_RADIUS,
//   DEFAULT_THEME,
//   ThemeName,
//   ThemeRadius,
// } from "@/registry/registry-palettes";

// type ThemePaletteState = {
//   activePalette: ThemeName | undefined;
//   setActivePalette: (value: ThemeName | undefined) => void;
//   activeRadius: ThemeRadius | undefined;
//   setActiveRadius: (value: ThemeRadius) => void;
//   onResetPalette: () => void;
//   onResetRadius: () => void;
// };

// export const useThemePaletteStore = create<ThemePaletteState>((set) => ({
//   activePalette: DEFAULT_THEME,
//   setActivePalette: (value) => set({ activePalette: value }),

//   activeRadius: DEFAULT_RADIUS,
//   setActiveRadius: (value) => set({ activeRadius: value }),

//   onResetPalette: () => set({ activePalette: DEFAULT_THEME }),
//   onResetRadius: () => set({ activeRadius: DEFAULT_RADIUS }),
// }));
