"use client";

import { useTheme } from "next-themes";

import { Button, ButtonProps } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { mainThemeColorsKeys, ThemeName, themeEntries } from "@/lib/themes";
import { formatCssValueColor, getResolvedTheme } from "@/lib/registry";

export function ThemePaletteSelect() {
  const { resolvedTheme } = useTheme();

  const [params, setParams] = useDesignSystemSearchParams();

  const activePalette = params.theme ?? getDefaultStyleTheme(params.style);

  function handlePaletteChange(value: ThemeName) {
    const styleDefaultPalette = getDefaultStyleTheme(params.style);

    void setParams({
      theme: value === styleDefaultPalette ? null : value,
    });
  }

  const resTheme = getResolvedTheme(resolvedTheme);

  return (
    <Select
      value={activePalette}
      onValueChange={(v) => handlePaletteChange(v as ThemeName)}
    >
      <SelectTrigger
        aria-label="Select color theme"
        className="flex w-full gap-2 rounded-none"
      >
        <SelectValue placeholder={"Select Palette"} />
      </SelectTrigger>
      <SelectContent className="w-full rounded-none">
        {themeEntries.map(([paletteName, theme]) => {
          return (
            <SelectItem
              key={`theme-theme-${paletteName}`}
              className={cn("flex rounded-none lg:flex-row")}
              value={paletteName as ThemeName}
            >
              <div className="border-foreground/15 flex rounded-none border">
                {mainThemeColorsKeys.map((color, index) => (
                  <div
                    key={`theme-theme-${paletteName}-${color}-${index}`}
                    className={cn("size-5", {
                      "rounded-l-none": index === 0,
                      "rounded-r-none":
                        index === mainThemeColorsKeys.length - 1,
                    })}
                    style={{
                      backgroundColor: formatCssValueColor(
                        theme[resTheme] ? theme[resTheme][color] : "1 0 0"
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

import { THEMES } from "@/lib/themes";

import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params";
import { getDefaultStyleTheme } from "@/lib/styles-palette";

export function PaletteSelectorInline() {
  const { resolvedTheme } = useTheme();

  const resTheme = getResolvedTheme(resolvedTheme);

  const [params, setParams] = useDesignSystemSearchParams();

  const activePalette = params.theme ?? getDefaultStyleTheme(params.style);

  function handlePaletteChange(value: ThemeName | null) {
    const styleDefaultPalette = getDefaultStyleTheme(params.style);

    void setParams({
      theme: !value || value === styleDefaultPalette ? null : value,
    });
  }

  return (
    <Select
      value={activePalette}
      onValueChange={(v) => handlePaletteChange(v as ThemeName)}
    >
      <SelectTrigger
        aria-label="Select theme"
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
        <SelectValue placeholder="Select theme" />
      </SelectTrigger>

      <SelectContent className="w-full">
        {/* Use the style's default theme */}
        <SelectItem value={null}>Style default</SelectItem>

        {THEMES.map(([paletteName, theme]) => (
          <SelectItem
            key={`theme-theme-${paletteName}`}
            className={cn("flex rounded-none lg:flex-row")}
            value={paletteName}
          >
            <div className="border-foreground/15 flex rounded-none border">
              {mainThemeColorsKeys.map((color, index) => (
                <div
                  key={`theme-theme-${paletteName}-${color}-${index}`}
                  className={cn("size-5", {
                    "rounded-l-none": index === 0,
                    "rounded-r-none": index === mainThemeColorsKeys.length - 1,
                  })}
                  style={{
                    backgroundColor: formatCssValueColor(
                      theme[resTheme] ? theme[resTheme][color] : "1 0 0"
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

export function ThemeResetButton({ ...props }: ButtonProps) {
  const [params, setParams] = useDesignSystemSearchParams();

  function onResetTheme() {
    void setParams({
      theme: null,
    });
  }

  //   <Undo2 className="h-4 w-4" />
  // <span className="sr-only">Reset Theme</span>

  return (
    <Button
      onClick={onResetTheme}
      size={"icon-xs"}
      variant={"secondary"}
      disabled={!params.theme}
      aria-label="Reset Theme"
      title="Reset Theme"
      {...props}
    />
  );
}
