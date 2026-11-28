import type { Style } from "@/registry/styles";
import { FONT_DEFINITIONS, type FontName } from "@/lib/font-definitions";

export type OgFont = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 500 | 600 | 700;
  style: "normal";
};

const OLD_SAFARI_UA =
  "Mozilla/5.0 (iPad; CPU OS 9_1 like Mac OS X) AppleWebKit/601.1.46 (KHTML, like Gecko) Version/9.0 Mobile/13B143 Safari/601.1";

const TARGET_WEIGHTS = [400, 500, 600, 700] as const;

const fontCache = new Map<string, Promise<OgFont[]>>();

function getFontTitle(name: string | undefined): string | null {
  if (!name) return null;

  return FONT_DEFINITIONS.find((font) => font.name === name)?.title ?? null;
}

function extractFontFaces(css: string) {
  const faces: {
    weight: string;
    url: string;
  }[] = [];

  const faceRegex = /@font-face\s*{([^}]+)}/g;

  let match: RegExpExecArray | null;

  while ((match = faceRegex.exec(css)) !== null) {
    const block = match[1];

    const weightMatch = block.match(
      /font-weight:\s*([\d]+)(?:\s+([\d]+))?\s*;/
    );

    const urlMatch = block.match(/src:\s*url\(["']?(https:\/\/[^)"']+)["']?\)/);

    if (!weightMatch || !urlMatch) continue;

    faces.push({
      weight: weightMatch[2]
        ? `${weightMatch[1]} ${weightMatch[2]}`
        : weightMatch[1],
      url: urlMatch[1],
    });
  }

  return faces;
}

function resolveWeight(
  declaredWeight: string,
  target: (typeof TARGET_WEIGHTS)[number]
) {
  const [min, max = min] = declaredWeight.split(" ").map(Number);

  if (target >= min && target <= max) {
    return true;
  }

  return false;
}

async function fetchFamilyTtf(family: string): Promise<OgFont[]> {
  const cached = fontCache.get(family);

  if (cached) return cached;

  const request = (async () => {
    const url = new URL(
      `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
        family
      )}:wght@400;500;600;700&display=swap`
    );

    const cssRes = await fetch(url, {
      headers: {
        "User-Agent": OLD_SAFARI_UA,
      },
      cache: "force-cache",
    });

    if (!cssRes.ok) {
      throw new Error(
        `Google Fonts CSS request failed: ${cssRes.status} (${family})`
      );
    }

    const css = await cssRes.text();

    const faces = extractFontFaces(css);

    if (faces.length === 0) {
      throw new Error(`No supported font faces found for ${family}`);
    }

    const selected = new Map<number, string>();

    for (const target of TARGET_WEIGHTS) {
      const face = faces.find((item) => {
        return resolveWeight(item.weight, target);
      });

      if (face) {
        selected.set(target, face.url);
      }
    }

    const fonts = await Promise.all(
      Array.from(selected.entries()).map(async ([weight, fontUrl]) => {
        const res = await fetch(fontUrl, {
          cache: "force-cache",
        });

        if (!res.ok) {
          throw new Error(`Font download failed: ${family} (${weight})`);
        }

        const data = await res.arrayBuffer();

        if (data.byteLength < 1000) {
          throw new Error(`Invalid font file: ${family} (${weight})`);
        }

        return {
          name: family,
          data,
          weight: weight as 400 | 500 | 600 | 700,
          style: "normal" as const,
        };
      })
    );

    if (fonts.length === 0) {
      throw new Error(`No font weights downloaded for ${family}`);
    }

    return fonts;
  })();

  fontCache.set(family, request);

  try {
    return await request;
  } catch (error) {
    fontCache.delete(family);
    throw error;
  }
}

/**
 * Loads fonts configured for a style.
 */
export async function loadStyleFonts(style: Style): Promise<OgFont[]> {
  const sansTitle = getFontTitle(style.font as FontName);

  const headingRaw =
    style.fontHeading === "inherit" ? style.font : style.fontHeading;

  const headingTitle = getFontTitle(headingRaw as FontName);

  const families = Array.from(
    new Set(
      [sansTitle, headingTitle].filter((value): value is string =>
        Boolean(value)
      )
    )
  );

  const groups = await Promise.all(
    families.map(async (family) => {
      try {
        return await fetchFamilyTtf(family);
      } catch (error) {
        console.error(`[og-fonts] Failed to load ${family}:`, error);
        return [];
      }
    })
  );

  return groups.flat();
}

/**
 * Returns the font families configured for a style.
 */
export function getStyleFontFamilies(style: Style): {
  sans: string;
  heading: string;
} {
  const sans = getFontTitle(style.font as FontName) ?? "sans-serif";

  const headingRaw =
    style.fontHeading === "inherit" ? style.font : style.fontHeading;

  const heading = getFontTitle(headingRaw as FontName) ?? sans;

  return {
    sans,
    heading,
  };
}

// import type { PresetConfig } from "shadcn/preset";
// import { FONT_DEFINITIONS, type FontName } from "@/lib/font-definitions";

// export type OgFont = {
//   name: string;
//   data: ArrayBuffer;
//   weight: 400 | 500 | 600 | 700;
//   style: "normal";
// };

// // iOS 9 Safari UA tricks Google Fonts css2 into serving TTF instead of woff2.
// // Satori can't parse woff2.
// const OLD_SAFARI_UA =
//   "Mozilla/5.0 (iPad; CPU OS 9_1 like Mac OS X) AppleWebKit/601.1.46 (KHTML, like Gecko) Version/9.0 Mobile/13B143 Safari/601.1";

// const fontCache = new Map<string, OgFont[]>();

// function getFontTitle(name: string | undefined): string | null {
//   if (!name) return null;
//   const def = FONT_DEFINITIONS.find((f) => f.name === name);
//   return def ? def.title : null;
// }

// async function fetchFamilyTtf(family: string): Promise<OgFont[]> {
//   const cached = fontCache.get(family);
//   if (cached) return cached;

//   const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
//     family
//   )}:wght@400;500;600;700&display=swap`;

//   const cssRes = await fetch(url, {
//     headers: { "User-Agent": OLD_SAFARI_UA },
//   });
//   if (!cssRes.ok) {
//     fontCache.set(family, []);
//     return [];
//   }
//   const css = await cssRes.text();

//   const faceRegex = /@font-face\s*{([^}]+)}/g;
//   const targetWeights: Array<400 | 500 | 600 | 700> = [400, 500, 600, 700];
//   const collected = new Map<400 | 500 | 600 | 700, string>();

//   let faceMatch: RegExpExecArray | null;
//   while ((faceMatch = faceRegex.exec(css)) !== null) {
//     const block = faceMatch[1];
//     const weightMatch = block.match(/font-weight:\s*(\d+)(?:\s+\d+)?\s*;/);
//     const urlMatch = block.match(/src:\s*url\((https:\/\/[^)]+?\.ttf)\)/);
//     if (!weightMatch || !urlMatch) continue;
//     const w = Number.parseInt(weightMatch[1], 10);
//     const weight = targetWeights.find((t) => t === w);
//     if (!weight) continue;
//     if (!collected.has(weight)) collected.set(weight, urlMatch[1]);
//   }

//   const fonts: OgFont[] = await Promise.all(
//     Array.from(collected.entries()).map(async ([weight, ttfUrl]) => {
//       const res = await fetch(ttfUrl);
//       if (!res.ok) throw new Error(`TTF fetch failed: ${ttfUrl}`);
//       const data = await res.arrayBuffer();
//       return { name: family, data, weight, style: "normal" as const };
//     })
//   );

//   fontCache.set(family, fonts);
//   return fonts;
// }

// export async function loadPresetFonts(preset: PresetConfig): Promise<OgFont[]> {
//   const sansTitle = getFontTitle(preset.font as FontName);
//   const headingRaw =
//     preset.fontHeading === "inherit" ? preset.font : preset.fontHeading;
//   const headingTitle = getFontTitle(headingRaw as FontName);

//   const families = Array.from(
//     new Set([sansTitle, headingTitle].filter((v): v is string => Boolean(v)))
//   );

//   const groups = await Promise.all(
//     families.map((family) =>
//       fetchFamilyTtf(family).catch((err) => {
//         console.error(`[og-fonts] failed to load ${family}`, err);
//         return [] as OgFont[];
//       })
//     )
//   );

//   return groups.flat();
// }

// export function getPresetFontFamilies(preset: PresetConfig): {
//   sans: string;
//   heading: string;
// } {
//   const sans = getFontTitle(preset.font as FontName) ?? "sans-serif";
//   const headingRaw =
//     preset.fontHeading === "inherit" ? preset.font : preset.fontHeading;
//   const heading = getFontTitle(headingRaw as FontName) ?? sans;
//   return { sans, heading };
// }
