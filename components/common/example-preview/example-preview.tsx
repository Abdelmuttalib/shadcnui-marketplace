"use client";

import { useTheme } from "next-themes";

import { cn } from "cn";

import { ExamplePreviewFrame } from "./example-preview-frame";
import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params";

import type { ExamplePreviewProps } from "./example-preview.types";
import { DEFAULT_STYLE } from "@/registry/styles";
import { getStyleByName } from "@/lib/services/presets";
import { getResolvedTheme } from "@/lib/registry";
import { ThemeMode } from "@/registry/registry-palettes";

export function ExamplePreview({
  style: styleProp,
  name: nameProp,
  className,
  aspectRatio,
  onLoad,
  rounded = true,
}: ExamplePreviewProps) {
  const [params] = useDesignSystemSearchParams();
  const { resolvedTheme } = useTheme();

  // const activeStyle = useStyleStore((state) => state.style);
  const {
    style: activeStyle,
    example: activeExample,
    palette: activePalette,
    radius: activeRadius,
  } = params;

  const style = styleProp ?? activeStyle ?? DEFAULT_STYLE.name;
  const name = nameProp ?? activeExample;
  const radius = activeRadius ?? undefined;
  const palette = activePalette ?? undefined;
  const theme = getResolvedTheme(resolvedTheme);

  const src = `/example/${style}/${name}`;

  const styleData = getStyleByName(style);

  const config = {
    style,
    example: name,
    palette,
    radius,
    theme: theme as ThemeMode,
  };

  return (
    <div
      className={cn(
        "border-border bg-background relative w-full overflow-hidden",
        className
      )}
      style={{
        borderRadius: rounded ? styleData?.defaultRadius : 0,
      }}
    >
      <ExamplePreviewFrame
        src={src}
        config={config}
        onLoad={onLoad}
        className={cn("block h-full w-full border-0")}
        style={{ aspectRatio, minHeight: "inherit" }}
      />

      {/* <style jsx>{`
        iframe {
          width: 100%;
          aspect-ratio: ${aspectRatio};
          height: auto;
          display: block;
        }
      `}</style> */}
    </div>
  );
}
