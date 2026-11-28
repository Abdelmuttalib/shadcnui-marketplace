import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";

// --------------------------------------------------
// Configuration
// --------------------------------------------------

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

const OUTPUT_DIR = path.resolve(
  process.env.OUTPUT_DIR || "public/example-captures"
);

const VIEWPORT = {
  width: 1440,
  height: 1000,
};

const DEVICE_SCALE_FACTOR = 1;

// Wait after the example has mounted.
const SETTLE_TIME = 700;

// Maximum time to wait for an example.
const TIMEOUT = 60000;

// Capture a specific element when available.
// Otherwise, capture the entire page.
const CAPTURE_SELECTOR = '[data-slot="capture-target"]';

// --------------------------------------------------
// Styles
// --------------------------------------------------

const STYLES = [
  "default",
  "carbon",
  "neon",
  "linear",
  "catalyst",
  "material",
  "spectrum",
  "wedges",
  "moon",
  "lucid",
  "snow",
  "libelle",
];

// --------------------------------------------------
// Examples
// --------------------------------------------------

const EXAMPLES = [
  "authentication",
  "cards",
  "dashboard",
  // "forms",
  "mail",
  "music",
  "playground",
  // "tasks",
  "hero",
  "card-showcase",

  "dashboard-01",

  "login-01",
  "login-02",
  "login-03",
  "login-04",
  "login-05",

  "preview",
  "preview-02",
  "preview-03",

  // "sidebar-01",
  // "sidebar-02",
  // "sidebar-03",
  // "sidebar-04",
  // "sidebar-05",
  // "sidebar-06",
  // "sidebar-07",
  // "sidebar-08",
  // "sidebar-09",
  // "sidebar-10",
  // "sidebar-11",
  // "sidebar-12",
  // "sidebar-13",
  // "sidebar-14",
  // "sidebar-15",
  // "sidebar-16",

  "signup-01",
  "signup-02",
  "signup-03",
  "signup-04",
  "signup-05",
];

const THEMES = ["light", "dark"];

// --------------------------------------------------
// Palettes
// --------------------------------------------------

/**
 * Use null for the default palette.
 *
 * Replace the example palette IDs below with the actual
 * palette identifiers supported by your design systems.
 *
 * You can also configure different palettes per style.
 */

const PALETTES_BY_STYLE = {
  default: [null],
  carbon: [null],
  neon: [null],
  linear: [null],
  catalyst: [null],
  material: [null],
  spectrum: [null],
  wedges: [null],
  moon: [null],
  lucid: [null],
  snow: [null],
  libelle: [null],
};

// Example:
// carbon: [null, "blue", "violet", "emerald"],
// spectrum: [null, "blue", "rose", "orange"],

// --------------------------------------------------
// Command-line arguments
// --------------------------------------------------

function getArg(name, fallback) {
  const index = process.argv.indexOf(`--${name}`);

  if (index === -1) return fallback;

  return process.argv[index + 1] ?? fallback;
}

function parseList(value, fallback) {
  if (!value) return fallback;

  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

const selectedStyles = parseList(getArg("styles", null), STYLES);

const selectedExamples = parseList(getArg("examples", null), EXAMPLES);

const selectedPalettes = parseList(getArg("palettes", null), []);

const CUSTOM_SELECTOR = getArg("selector", CAPTURE_SELECTOR);

// --------------------------------------------------
// Helpers
// --------------------------------------------------

function safeName(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "-");
}

function getPalettes(style) {
  // Explicit CLI palettes override per-style configuration.
  if (selectedPalettes.length > 0) {
    return selectedPalettes.map((palette) =>
      palette === "default" ? null : palette
    );
  }

  return PALETTES_BY_STYLE[style] ?? [null];
}

function getExampleUrl(style, example, palette) {
  const url = new URL(`/example/${style}/${example}`, BASE_URL);

  if (palette) {
    url.searchParams.set("palette", palette);
  }

  return url.toString();
}

function getOutputPath(style, example, palette, theme) {
  const paletteName = palette ?? "default";

  return path.join(
    OUTPUT_DIR,
    safeName(style),
    safeName(paletteName),
    theme,
    `${safeName(example)}.png`
  );
}

// function getOutputPath(style, example, palette) {
//   const paletteName = palette ?? "default";

//   return path.join(
//     OUTPUT_DIR,
//     safeName(style),
//     safeName(paletteName),
//     `${safeName(example)}.png`
//   );
// }

async function ensureDirectory(filePath) {
  await fs.mkdir(path.dirname(filePath), {
    recursive: true,
  });
}

// --------------------------------------------------
// Wait for example rendering
// --------------------------------------------------

async function waitForExample(page) {
  // Wait until the dynamic example has mounted.
  await page.waitForFunction(
    () => document.documentElement.dataset.exampleReady === "true",
    null,
    {
      timeout: TIMEOUT,
    }
  );

  // Wait for fonts.
  await page.evaluate(async () => {
    await document.fonts.ready;
  });

  // Wait for images.
  await page.evaluate(async () => {
    const images = Array.from(document.images);

    await Promise.all(
      images.map((image) => {
        if (image.complete) return Promise.resolve();

        return new Promise((resolve) => {
          image.addEventListener("load", resolve, {
            once: true,
          });

          image.addEventListener("error", resolve, {
            once: true,
          });
        });
      })
    );
  });

  // Make content-visibility sections render before capture.
  await page.addStyleTag({
    content: `
      *,
      *::before,
      *::after {
        animation: none !important;
        transition: none !important;
        caret-color: transparent !important;
      }

      [content-visibility] {
        content-visibility: visible !important;
      }

      html {
        scroll-behavior: auto !important;
      }

      ::-webkit-scrollbar {
        display: none !important;
      }
    `,
  });

  // Allow layout and styles to settle.
  await page.waitForTimeout(SETTLE_TIME);
}

// --------------------------------------------------
// Capture screenshot
// --------------------------------------------------

async function captureScreenshot(page, outputPath, example) {
  await ensureDirectory(outputPath);

  const target = page.locator(CUSTOM_SELECTOR).first();

  const targetExists = await target.count();

  if (targetExists > 0) {
    // Special handling for intentionally wide examples.
    if (["preview", "preview-02"].includes(example)) {
      const box = await target.boundingBox();

      if (!box) {
        throw new Error("Could not determine capture target dimensions");
      }

      const viewportWidth = page.viewportSize().width;

      await page.screenshot({
        path: outputPath,
        animations: "disabled",
        caret: "hide",
        scale: "css",
        clip: {
          x: Math.max(0, box.x),
          y: Math.max(0, box.y),
          width: Math.min(box.width, viewportWidth),
          height: box.height,
        },
        timeout: TIMEOUT,
      });

      return "visible-portion";
    }

    await target.screenshot({
      path: outputPath,
      animations: "disabled",
      caret: "hide",
      scale: "css",
      timeout: TIMEOUT,
    });

    return "element";
  }

  await page.screenshot({
    path: outputPath,
    fullPage: true,
    animations: "disabled",
    caret: "hide",
    scale: "css",
    timeout: TIMEOUT,
  });

  return "full-page";
}

// async function captureScreenshot(page, outputPath) {
//   await ensureDirectory(outputPath);

//   const target = page.locator(CUSTOM_SELECTOR).first();

//   const targetExists = await target.count();

//   if (targetExists > 0) {
//     await target.screenshot({
//       path: outputPath,
//       animations: "disabled",
//       caret: "hide",
//       scale: "css",
//       timeout: TIMEOUT,
//     });

//     return "element";
//   }

//   // Fallback: capture the entire page.
//   await page.screenshot({
//     path: outputPath,
//     fullPage: true,
//     animations: "disabled",
//     caret: "hide",
//     scale: "css",
//     timeout: TIMEOUT,
//   });

//   return "full-page";
// }

// --------------------------------------------------
// Main capture process
// --------------------------------------------------

async function main() {
  const browser = await chromium.launch({
    headless: true,
  });

  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: DEVICE_SCALE_FACTOR,
    colorScheme: "light",
    reducedMotion: "reduce",
  });

  const page = await context.newPage();

  page.setDefaultTimeout(TIMEOUT);

  const results = [];

  let total = 0;
  let successful = 0;
  let failed = 0;

  for (const style of selectedStyles) {
    for (const palette of getPalettes(style)) {
      for (const theme of THEMES) {
        for (const example of selectedExamples) {
          total++;

          const url = getExampleUrl(style, example, palette);

          const outputPath = getOutputPath(style, example, palette, theme);

          const label = [style, palette ?? "default", theme, example].join(
            " / "
          );

          console.log(`\n[${total}] Capturing: ${label}`);

          try {
            await page.emulateMedia({
              colorScheme: theme,
            });

            await page.addInitScript((theme) => {
              localStorage.setItem("theme", theme);
            }, theme);

            const response = await page.goto(url, {
              waitUntil: "domcontentloaded",
              timeout: TIMEOUT,
            });

            if (!response || !response.ok()) {
              throw new Error(`HTTP ${response?.status() ?? "No response"}`);
            }

            await waitForExample(page);

            await page.evaluate((theme) => {
              document.documentElement.classList.toggle(
                "dark",
                theme === "dark"
              );

              document.documentElement.classList.toggle(
                "light",
                theme === "light"
              );

              localStorage.setItem("theme", theme);
            }, theme);

            const captureMode = await captureScreenshot(
              page,
              outputPath,
              example
            );
            // const captureMode = await captureScreenshot(page, outputPath);

            successful++;

            console.log(`  ✓ Saved: ${outputPath}`);
            console.log(`  Mode: ${captureMode}`);

            results.push({
              style,
              palette: palette ?? "default",
              theme,
              example,
              url,
              outputPath,
              captureMode,
              status: "success",
            });
          } catch (error) {
            failed++;

            console.error(`  ✗ Failed: ${label}`);
            console.error(`  ${error.message}`);

            results.push({
              style,
              palette: palette ?? "default",
              example,
              url,
              outputPath,
              status: "failed",
              error: error.message,
            });
          }
        }
      }
    }
  }

  await browser.close();

  // --------------------------------------------------
  // Generate report
  // --------------------------------------------------

  const report = {
    generatedAt: new Date().toISOString(),

    baseUrl: BASE_URL,

    summary: {
      total,
      successful,
      failed,
    },

    results,
  };

  await fs.mkdir(OUTPUT_DIR, {
    recursive: true,
  });

  await fs.writeFile(
    path.join(OUTPUT_DIR, "capture-report.json"),
    JSON.stringify(report, null, 2)
  );

  console.log("\n================================");
  console.log("Screenshot generation completed");
  console.log("================================");

  console.log(`Total:      ${total}`);
  console.log(`Successful: ${successful}`);
  console.log(`Failed:     ${failed}`);

  console.log(`\nOutput: ${OUTPUT_DIR}`);

  if (failed > 0) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error("Screenshot generation failed:", error);
  process.exitCode = 1;
});
