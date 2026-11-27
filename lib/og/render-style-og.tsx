import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

import { OgGrain } from "@/app/(www)/customize/[style]/_og-components";
import { ImageResponse } from "next/og";

import { getStyleByName } from "@/lib/services/presets";
import { getStylePalette } from "@/app/(www)/customize/[style]/_og-colors";
import {
  getStyleFontFamilies,
  loadStyleFonts,
} from "@/app/(www)/customize/[style]/_og-fonts";
import { siteConfig } from "@/config/site-config";
import { getOptimizedScreenshot } from "./optimize-screenshot";

type OgCapture = {
  main: string | null;
  secondary: string | null;
};

// async function loadCapture(
//   style: string,
//   palette = "default",
//   theme = "dark",
//   example = "dashboard"
// ): Promise<string | null> {
//   const filePath = path.join(
//     process.cwd(),
//     "public",
//     "example-captures",
//     style,
//     palette,
//     theme,
//     `${example}.png`
//   );

//   console.log("[OG] Loading screenshot:", filePath);

//   try {
//     console.time(`[OG] Read ${filePath}`);
//     const buffer = await readFile(filePath);
//     console.timeEnd(`[OG] Read ${filePath}`);

//     console.log("[OG] Screenshot loaded:", {
//       filePath,
//       sizeMB: (buffer.length / 1024 / 1024).toFixed(2),
//     });

//     return `data:image/png;base64,${buffer.toString("base64")}`;
//   } catch {
//     return null;
//   }
// }

const imageCache = new Map<string, string>();

async function loadCapture(
  style: string,
  palette = "default",
  theme = "dark",
  example = "dashboard"
): Promise<string | null> {
  const key = `${style}/${palette}/${theme}/${example}`;

  const cached = imageCache.get(key);

  if (cached) {
    return cached;
  }

  const filePath = path.join(
    process.cwd(),
    "public",
    "example-captures",
    style,
    palette,
    theme,
    `${example}.png`
  );

  try {
    console.log("[OG] Loading screenshot:", filePath);

    const buffer = await readFile(filePath);

    // Convert PNG to optimized JPEG.
    const jpegBuffer = await sharp(buffer)
      .resize({
        width: 1200,
        withoutEnlargement: true,
      })
      .flatten({
        background: "#ffffff",
      })
      .jpeg({
        quality: 85,
        mozjpeg: true,
      })
      .toBuffer();

    const data = `data:image/jpeg;base64,${jpegBuffer.toString("base64")}`;

    imageCache.set(key, data);

    console.log("[OG] Screenshot converted:", {
      original: `${(buffer.length / 1024).toFixed(0)} KB`,
      converted: `${(jpegBuffer.length / 1024).toFixed(0)} KB`,
    });

    return data;
  } catch (error) {
    console.error("[OG] Failed to load screenshot:", error);

    return null;
  }
}

async function getOgCaptures(
  style: string,
  palette = "default"
): Promise<OgCapture> {
  const [dashboardImage, cardsImage] = await Promise.all([
    getOptimizedScreenshot(style, "default", "dark", "preview"),

    getOptimizedScreenshot(style, "default", "dark", "preview-02"),
  ]);

  const [main, secondary] = await Promise.all([
    loadCapture(style, palette, "dark", "preview"),
    loadCapture(style, palette, "dark", "preview-02"),
  ]);

  return {
    main: `data:image/jpeg;base64,${dashboardImage?.toString("base64")}`,
    secondary: `data:image/jpeg;base64,${cardsImage?.toString("base64")}`,
  };
}

export const size = {
  width: 1200,
  height: 630,
};

function brandedFallback() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#09090b",
        color: "#fafafa",
        fontSize: 64,
        fontWeight: 700,
      }}
    >
      shadcnmarketplace.com
    </div>,
    size
  );
}

function blendHex(color1: string, color2: string, amount: number) {
  const hex = (color: string) => color.replace("#", "");

  const c1 = hex(color1);
  const c2 = hex(color2);

  const result = [0, 2, 4].map((i) => {
    const a = parseInt(c1.slice(i, i + 2), 16);
    const b = parseInt(c2.slice(i, i + 2), 16);

    return Math.round(a + (b - a) * amount)
      .toString(16)
      .padStart(2, "0");
  });

  return `#${result.join("")}`;
}

export async function renderStyleOgImage(
  styleName: string,
  paletteName = "default"
) {
  try {
    // 1. Retrieve the style.
    const style = getStyleByName(styleName);

    if (!style) {
      return brandedFallback();
    }

    // 2. Retrieve the style's palette.
    const palette = getStylePalette(style.name);

    const colors = palette.light;

    // 3. Retrieve the style's fonts.
    const { sans, heading } = getStyleFontFamilies(style);

    const fonts = await loadStyleFonts(style);

    const captures = await getOgCaptures(styleName, paletteName);

    // 4. Resolve colors with sensible fallbacks.
    const background = colors.background ?? "#ffffff";
    const foreground = colors.foreground ?? "#18181b";
    const card = colors.card ?? background;
    const primary = colors.primary ?? "#6366f1";
    const primaryForeground = colors["primary-foreground"] ?? "#ffffff";
    const secondary = colors.secondary ?? "#f4f4f5";
    const muted = colors.muted ?? "#f4f4f5";
    const mutedForeground = colors["muted-foreground"] ?? "#71717a";
    const border = colors.border ?? "#e4e4e7";

    const radius = style.defaultRadius;

    // const gradient = `linear-gradient(135deg, ${foreground} 10%, ${primary} 45%, transparent 90%)`;
    // const gradient = `linear-gradient(135deg, ${foreground} 0%, color-mix(in srgb, ${primary} 20%, ${foreground}) 35%, color-mix(in srgb, ${primary} 45%, transparent) 100%)`;
    // const gradient = `linear-gradient(135deg, ${foreground} 0%, ${blendHex(foreground, primary, 0.12)} 30%, ${blendHex(foreground, primary, 0.28)} 60%, ${foreground} 100%)`;

    const gradient = `linear-gradient(90deg, ${foreground} 0%, ${blendHex(foreground, primary, 0.12)} 20%, ${blendHex(foreground, primary, 0.28)} 35%, transparent 70%)`;

    // const gradient = `linear-gradient(135deg, ${background} 0%, ${primary} 40%, ${foreground} 100%)`;

    // const gradient = `linear-gradient(135deg, ${background} 0%, ${primary} 50%, ${foreground} 100%)`;

    // const gradient = `linear-gradient(135deg, ${background} 0%, ${primary} 80%, ${colors.accent} 100%)`;

    const gradientGlow = `radial-gradient(ellipse at center, ${primary} 10%, transparent 90%)`;

    // const gradientGlow2 = `radial-gradient(ellipse at center, rgba(255, 255, 255, 0.1) 10%, rgba(255, 255, 255, 0) 60%)`;

    const gradientGlow2 = `radial-gradient(ellipse at center, ${primary} 10%, transparent 90%)`;

    // 5. Generate the OG image.
    return new ImageResponse(
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#000",
          color: background,
          fontFamily: sans,
        }}
      >
        <div
          style={{
            background: "#000",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              position: "relative",
              padding: 32,
              paddingRight: 56,
              paddingLeft: 56,
              gap: 48,
              zIndex: 20,
            }}
          >
            {/* Left: Style information */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flex: 1,
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 20,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignContent: "center",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 54,
                        lineHeight: 1,
                        fontWeight: 500,
                        letterSpacing: "-3px",
                        fontFamily: heading,
                      }}
                    >
                      {style.title}
                    </div>

                    <span
                      style={{
                        fontSize: 54,
                        lineHeight: 1,
                        fontWeight: 300,
                        fontFamily: heading,
                        fontStyle: "italic",
                        opacity: 0.5,
                      }}
                    >
                      Style
                    </span>
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  marginTop: 12,
                  marginBottom: 12,
                }}
              >
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 500,
                  }}
                >
                  {/* YourBrand */}
                  {siteConfig.url.replace("https://", "")}
                </div>
              </div>
            </div>

            {/* Right: Actual style preview */}
          </div>

          {/* image */}
          {/* Background screenshot */}
          {captures.main && (
            <div
              style={{
                position: "relative",
                isolation: "isolate",
                display: "flex",
                width: "100%",
                height: "100%",
                paddingRight: 56,
                paddingLeft: 56,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: "100%",
                  maxWidth: "100%",
                  display: "flex",
                }}
              >
                {/* <div
                  style={{
                    background: gradientGlow,
                    opacity: 0.8,
                    width: "60%",
                    height: "256px",
                    borderRadius: "50%",
                    transform: "translateX(-50%) scale(2.5)",
                    position: "absolute",
                    left: "50%",
                  }}
                /> */}
                {/* <div
                  style={{
                    background: gradientGlow2,
                    opacity: 0.8,
                    width: "50%",
                    height: "128px",
                    borderRadius: "50%",
                    transform: "translateX(-50%) scale(2)",
                    position: "absolute",
                    left: "50%",
                  }}
                /> */}
                <div
                  style={{
                    background: gradientGlow2,
                    opacity: 0.9,
                    width: "50%",
                    height: "248px",
                    borderRadius: "50%",
                    transform: "translateX(-50%) scale(2)",
                    position: "absolute",
                    left: "50%",
                    zIndex: 2,
                  }}
                />
              </div>

              <img
                src={captures.main}
                width={1200}
                height={630}
                style={{
                  width: 1200,
                  height: 630,
                  objectFit: "cover",
                  objectPosition: "top left",
                  zIndex: 9,
                  border: "1px solid #232323",
                  borderRadius: radius,
                }}
              />
            </div>
          )}
        </div>
      </div>,
      {
        ...size,
        fonts: fonts.length > 0 ? fonts : undefined,
      }
    );
  } catch (err) {
    console.error("[opengraph-image] render failed", err);

    return brandedFallback();
  }
}
