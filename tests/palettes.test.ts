import { describe, expect, it } from "vitest";

import { registryThemes as themes } from "@/registry/registry-themes";
import { DEFAULT_THEME } from "@/lib/themes";
import { DEFAULT_RADIUS } from "@/lib/radius";

// Keys every theme variant must define for the customizer effect
// (components/theme-customizer.tsx) to theme a preview completely.
const REQUIRED_KEYS = [
  "background",
  "foreground",
  "card",
  "card-foreground",
  "popover",
  "popover-foreground",
  "primary",
  "primary-foreground",
  "secondary",
  "secondary-foreground",
  "muted",
  "muted-foreground",
  "accent",
  "accent-foreground",
  "border",
  "input",
  "ring",
  "chart-1",
  "chart-2",
  "chart-3",
  "chart-4",
  "chart-5",
] as const;

describe("theme palettes", () => {
  it("defines palettes theme-1 through theme-19", () => {
    const expected = Array.from({ length: 19 }, (_, i) => `theme-${i + 1}`);
    expect(Object.keys(themes).sort()).toEqual(expected.sort());
  });

  it("gives every theme matching light and dark structures", () => {
    for (const [name, variants] of Object.entries(themes)) {
      expect(Object.keys(variants).sort()).toEqual(["dark", "light"]);
      expect(Object.keys(variants.dark).sort()).toEqual(
        Object.keys(variants.light).sort()
      );
    }
  });

  it("defines the required keys in every variant", () => {
    for (const [name, variants] of Object.entries(themes)) {
      for (const mode of ["light", "dark"] as const) {
        for (const key of REQUIRED_KEYS) {
          expect(
            variants[mode][key],
            `${name}.${mode} is missing ${key}`
          ).toBeTruthy();
        }
      }
    }
  });

  it("starts with empty defaults so static CSS wins initially", () => {
    expect(DEFAULT_THEME).toBe("");
    expect(DEFAULT_RADIUS).toBe("");
  });
});
