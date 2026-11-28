"use client";

import { Undo2 } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useThemePaletteStore } from "@/lib/use-theme-palette-store";
import { cn } from "@/lib/utils";
import {
  mainPaletteColorsKeys,
  ThemePaletteName,
  themePalettesListEntries,
} from "@/registry/registry-palettes";
import { formatCssValueColor, getResolvedTheme } from "@/lib/registry";

export function ThemePaletteSelect() {
  const { resolvedTheme } = useTheme();

  const [params, setParams] = useDesignSystemSearchParams();

  const activePalette =
    params.palette ?? getDefaultPaletteForStyle(params.style);

  function handlePaletteChange(value: ThemePaletteName | null) {
    const styleDefaultPalette = getDefaultPaletteForStyle(params.style);

    void setParams({
      palette: value === styleDefaultPalette ? null : value,
    });
  }

  const resTheme = getResolvedTheme(resolvedTheme);

  return (
    <Select value={activePalette} onValueChange={handlePaletteChange}>
      <SelectTrigger
        aria-label="Select color palette"
        className="flex w-full gap-2 rounded-none"
      >
        <SelectValue placeholder={"Select Palette"} />
      </SelectTrigger>
      <SelectContent className="w-full rounded-none">
        {themePalettesListEntries.map(([paletteName, palette]) => {
          return (
            <SelectItem
              key={`theme-palette-${paletteName}`}
              className={cn("flex rounded-none lg:flex-row")}
              value={paletteName as ThemePaletteName}
            >
              <div className="border-foreground/15 flex rounded-none border">
                {mainPaletteColorsKeys.map((color, index) => (
                  <div
                    key={`theme-palette-${paletteName}-${color}-${index}`}
                    className={cn("size-5", {
                      "rounded-l-none": index === 0,
                      "rounded-r-none":
                        index === mainPaletteColorsKeys.length - 1,
                    })}
                    style={{
                      backgroundColor: formatCssValueColor(
                        palette[resTheme] ? palette[resTheme][color] : "1 0 0"
                      ),
                    }}
                    title={`${color}`}
                  ></div>
                ))}
              </div>
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
}

import { PALETTES } from "@/registry/registry-palettes";

import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params";
import { getDefaultPaletteForStyle } from "@/registry/styles-palette";

export function PaletteSelectorInline() {
  const { resolvedTheme } = useTheme();

  const resTheme = getResolvedTheme(resolvedTheme);

  const [params, setParams] = useDesignSystemSearchParams();

  const activePalette =
    params.palette ?? getDefaultPaletteForStyle(params.style);

  function handlePaletteChange(value: ThemePaletteName | null) {
    const styleDefaultPalette = getDefaultPaletteForStyle(params.style);

    void setParams({
      palette: !value || value === styleDefaultPalette ? null : value,
    });
  }

  return (
    <Select value={activePalette} onValueChange={handlePaletteChange}>
      <SelectTrigger
        aria-label="Select palette"
        className={cn(
          "group relative min-w-[112px] rounded-full px-4 data-[size=default]:h-10",
          "border-border/60 border",
          "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px",
          "before:via-foreground/15 before:bg-linear-to-r before:from-transparent before:to-transparent",
          "bg-white/55 backdrop-blur-xl backdrop-saturate-150",
          "text-foreground text-sm font-medium capitalize",
          "shadow-[0_2px_10px_rgba(0,0,0,0.035)]",
          "transition-all duration-200",
          "hover:border-white/90 hover:bg-white/80",
          "focus:ring-primary/15 focus:ring-2 focus:ring-offset-0",
          "data-[state=open]:border-primary/20",
          "data-[state=open]:bg-white/80",
          "dark:border-white/[0.10]",
          "dark:bg-white/[0.04]",
          "dark:text-foreground",
          "dark:hover:border-white/[0.16]",
          "dark:hover:bg-white/[0.08]",
          "dark:data-[state=open]:bg-white/[0.09]",
          "[&>svg]:size-3.5",
          "[&>svg]:text-muted-foreground",
          "[&>svg]:opacity-70",
          "[&>svg]:transition-transform",
          "data-[state=open]:[&>svg]:rotate-180"
        )}
      >
        <SelectValue placeholder="Select palette" />
      </SelectTrigger>

      <SelectContent className="w-full">
        {/* Use the style's default palette */}
        <SelectItem value={null}>Style default</SelectItem>

        {PALETTES.map(([paletteName, palette]) => (
          <SelectItem
            key={`theme-palette-${paletteName}`}
            className={cn("flex rounded-none lg:flex-row")}
            value={paletteName}
          >
            <div className="border-foreground/15 flex rounded-none border">
              {mainPaletteColorsKeys.map((color, index) => (
                <div
                  key={`theme-palette-${paletteName}-${color}-${index}`}
                  className={cn("size-5", {
                    "rounded-l-none": index === 0,
                    "rounded-r-none":
                      index === mainPaletteColorsKeys.length - 1,
                  })}
                  style={{
                    backgroundColor: formatCssValueColor(
                      palette[resTheme] ? palette[resTheme][color] : "1 0 0"
                    ),
                  }}
                  title={color}
                />
              ))}
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export function ThemePaletteReset() {
  const { activePalette, onResetPalette } = useThemePaletteStore();

  return (
    <Button
      onClick={onResetPalette}
      size={"icon-xs"}
      variant={"secondary"}
      disabled={!activePalette}
      aria-label="Reset Palette"
      title="Reset Palette"
    >
      <Undo2 className="h-4 w-4" />
      <span className="sr-only">Reset Palette</span>
    </Button>
  );
}
