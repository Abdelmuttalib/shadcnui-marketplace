import type { SearchParams } from "nuqs";
import { Suspense } from "react";
import { PresetSidebar } from "@/components/preset-sidebar";
import { RandomPresetButton } from "@/components/random-preset-button";
import { listStyleForView } from "@/lib/services/feed";
import { StylePreviewTemplate } from "./components/style-preview-template";
import { getStylePalette } from "./[style]/_og-colors";
import { getStyleFontFamilies } from "./[style]/_og-fonts";
import { StyleTopBar } from "@/components/style-top-bar";
import { getStyleByName } from "@/lib/services/presets";
import { notFound } from "next/navigation";
import { DEFAULT_STYLE_NAME, StyleName } from "@/registry/styles";

const EMPTY_STATE_SWATCHES = [
  "#0b1020",
  "#2937f0",
  "#8b5cf6",
  "#ec4899",
  "#f97316",
  "#f59e0b",
  "#10b981",
  "#06b6d4",
];

export default async function FeedIndex({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const { items, nextCursor } = await listStyleForView();
  const { style: styleName = DEFAULT_STYLE_NAME } = await searchParams;

  // const sourceRaw = typeof sp.source === "string" ? sp.source : undefined;
  // const sortRaw = typeof sp.sort === "string" ? sp.sort : undefined;
  // const sort = sortRaw && isPresetSort(sortRaw) ? sortRaw : undefined;
  // const source = sourceRaw && isPresetSource(sourceRaw) ? sourceRaw : undefined;

  // const adjacentPromise =
  //   sourceRaw === "likes"
  //     ? getAdjacentLikedForCurrentUser(code)
  //     : getAdjacentCodes(code, { source, sort });

  const style = getStyleByName(styleName as StyleName);

  if (!style) notFound();

  return (
    <>
      <Suspense fallback={null}>
        <StyleTopBar style={style} prev={null} next={null} />
      </Suspense>

      {/* Mobile sidebar */}
      <div className="flex-1 md:hidden">
        <Suspense fallback={null}>
          <PresetSidebar initialItems={items} initialCursor={nextCursor} />
        </Suspense>
      </div>

      {/* <main className="hidden min-h-screen flex-1 flex-col md:flex">
        <section className="w-full flex-1">
          {items.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-4">
              {items.map((item) => {
                const palette = getStylePalette(item.name);

                const colors = palette.light;

                const background = colors.background ?? "#ffffff";
                const foreground = colors.foreground ?? "#18181b";
                const card = colors.card ?? background;
                const primary = colors.primary ?? "#6366f1";
                const primaryForeground =
                  colors["primary-foreground"] ?? "#ffffff";
                const secondary = colors.secondary ?? "#f4f4f5";
                const muted = colors.muted ?? "#f4f4f5";
                const mutedForeground = colors["muted-foreground"] ?? "#71717a";
                const border = colors.border ?? "#e4e4e7";

                return (
                  <StylePreviewTemplate
                    key={item.name}
                    title={item.title ?? item.name}
                    description={item.description ?? ""}
                    screenshot={`/example-captures/${item.name}/default/dark/preview.png`}
                    typography={item.font}
                    radius={"0.5rem"}
                    colors={colors}
                    href={`/customize/${item.name}`}
                    style={item}
                  />
                );
              })}
            </div>
          ) : (
            <div className="border-border/70 bg-muted/10 flex min-h-[400px] flex-col items-center justify-center border border-dashed px-6 text-center">
              <div className="relative mb-8 h-32 w-56">
                <div className="border-border bg-muted/50 absolute inset-0 translate-x-5 translate-y-3 rotate-6 border" />

                <div className="border-border bg-card absolute inset-0 translate-x-2 translate-y-1 rotate-3 border" />

                <div className="border-border bg-card absolute inset-0 flex -rotate-2 flex-col gap-3 border p-4 shadow-sm">
                  <div className="flex gap-1">
                    {EMPTY_STATE_SWATCHES.slice(0, 6).map((color) => (
                      <div
                        key={color}
                        className="h-5 flex-1"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>

                  <div className="mt-1 space-y-2">
                    <div className="bg-muted h-2.5 w-24 rounded-full" />
                    <div className="bg-muted/70 h-2 w-36 rounded-full" />
                    <div className="bg-muted/70 h-2 w-28 rounded-full" />
                  </div>
                </div>
              </div>

              <h2 className="font-heading text-2xl font-semibold tracking-tight">
                A style is waiting.
              </h2>

              <p className="text-muted-foreground mt-2 max-w-sm text-sm leading-relaxed">
                Your next design system is just around the corner. Explore a
                random style to get started.
              </p>

              <div className="mt-6">
                <Suspense fallback={null}>
                  <RandomPresetButton>
                    Explore a random style
                  </RandomPresetButton>
                </Suspense>
              </div>
            </div>
          )}
        </section>
      </main> */}
    </>
  );
}
