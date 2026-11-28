"use client";

import * as React from "react";

import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params";

import { useDesignSystem } from "../../../components/design-system-provider";
import { getStyleByName } from "@/lib/services/presets";

export function StyleOverview() {
  const { Card, CardContent, style } = useDesignSystem();

  const [params] = useDesignSystemSearchParams();

  // const currentFont = React.useMemo(
  //   () => FONTS.find((font) => font.value === params.font),
  //   [params.font]
  // );

  // const currentFontHeading = React.useMemo(
  //   () => FONTS.find((font) => font.value === params.fontHeading),
  //   [params.fontHeading]
  // );

  // const currentStyle = React.useMemo(
  //   () => STYLES.find((style) => style.name === params.style),
  //   [style]
  // );

  const currentStyle = React.useMemo(() => getStyleByName(style), [style]);
  const currentFont = React.useMemo(() => {
    const s = getStyleByName(style);
    if (s) {
      return {
        name: s.font,
      };
    }
  }, [style]);

  const currentFontHeading = React.useMemo(() => {
    const s = getStyleByName(style);
    if (s) {
      return {
        name: (s.fontHeading as any) !== "inherit" ? s.fontHeading : s.font,
      };
    }
  }, [style, currentFont]);

  // const currentStyle = getStyleByName(style);

  console.log({
    urlStyle: params.style,
  });

  return (
    <Card>
      <CardContent className="style-lyra:gap-4 style-mira:gap-4 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <div className="cn-font-heading style-lyra:text-lg style-mira:text-lg style-sera:text-lg style-sera:font-semibold style-sera:tracking-wide style-sera:uppercase text-2xl font-medium capitalize">
            {currentStyle?.name} -{" "}
            {currentFontHeading?.name &&
            currentFontHeading.name !== currentFont?.name
              ? currentFontHeading.name
              : currentFont?.name}
          </div>
          <div className="text-muted-foreground style-lyra:text-sm style-mira:text-sm style-sera:text-sm style-sera:leading-relaxed line-clamp-2 text-base">
            Designers love packing quirky glyphs into test phrases. This is a
            preview of the typography styles.
          </div>
        </div>
        <div className="grid grid-cols-6 gap-3">
          {[
            "--background",
            "--foreground",
            "--primary",
            "--secondary",
            "--muted",
            "--accent",
            "--border",
            "--chart-1",
            "--chart-2",
            "--chart-3",
            "--chart-4",
            "--chart-5",
          ].map((variant) => (
            <div
              key={variant}
              className="flex flex-col flex-wrap items-center gap-2"
            >
              <div
                className="after:border-border style-sera:rounded-none style-sera:after:rounded-none relative aspect-square w-full rounded-lg bg-(--color) after:absolute after:inset-0 after:rounded-lg after:border after:mix-blend-darken dark:after:mix-blend-lighten"
                style={
                  {
                    "--color": `var(${variant.replace("--", `--${currentStyle?.cssPrefix}-`)})`,
                  } as React.CSSProperties
                }
              />
              <div className="style-lyra:max-w-10 style-mira:max-w-10 hidden max-w-14 truncate font-mono text-[0.60rem] md:block">
                {variant}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
