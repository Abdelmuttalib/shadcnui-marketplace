"use client";

import { useCallback, useMemo } from "react";

import { DEFAULT_THEME_PALETTE, type ThemePaletteName } from "@/lib/palettes";

import { getDefaultPaletteForStyle } from "@/registry/styles-palette";

import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params";

import { DEFAULT_RADIUS, ThemeRadius } from "@/lib/radius";

type ThemePaletteState = {
  activePalette: ThemePaletteName | null;
  setActivePalette: (value: ThemePaletteName | null) => void;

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
   * Explicit URL palette takes precedence.
   * Otherwise, use the selected style's default palette.
   */
  const activePalette = useMemo(
    () =>
      params.palette ??
      getDefaultPaletteForStyle(params.style) ??
      DEFAULT_THEME_PALETTE,
    [params.palette, params.style]
  );

  const setActivePalette = useCallback(
    (value: ThemePaletteName | null) => {
      const styleDefaultPalette = getDefaultPaletteForStyle(params.style);

      void setParams({
        palette: !value || value === styleDefaultPalette ? null : value,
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
      palette: null,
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

// // theme-palette-store.ts
// import { create } from "zustand";

// import {
//   DEFAULT_RADIUS,
//   DEFAULT_THEME_PALETTE,
//   ThemePaletteName,
//   ThemeRadius,
// } from "@/registry/registry-palettes";

// type ThemePaletteState = {
//   activePalette: ThemePaletteName | undefined;
//   setActivePalette: (value: ThemePaletteName | undefined) => void;
//   activeRadius: ThemeRadius | undefined;
//   setActiveRadius: (value: ThemeRadius) => void;
//   onResetPalette: () => void;
//   onResetRadius: () => void;
// };

// export const useThemePaletteStore = create<ThemePaletteState>((set) => ({
//   activePalette: DEFAULT_THEME_PALETTE,
//   setActivePalette: (value) => set({ activePalette: value }),

//   activeRadius: DEFAULT_RADIUS,
//   setActiveRadius: (value) => set({ activeRadius: value }),

//   onResetPalette: () => set({ activePalette: DEFAULT_THEME_PALETTE }),
//   onResetRadius: () => set({ activeRadius: DEFAULT_RADIUS }),
// }));
