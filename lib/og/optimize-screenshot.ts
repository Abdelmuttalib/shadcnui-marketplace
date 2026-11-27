import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const CACHE_DIR = path.join(
  process.cwd(),
  "public",
  "example-captures-optimized"
);

export async function getOptimizedScreenshot(
  style: string,
  palette: string,
  theme: string,
  example: string
) {
  const filename = `${example}.jpg`;

  const source = path.join(
    process.cwd(),
    "public",
    "example-captures",
    style,
    palette,
    theme,
    `${example}.png`
  );

  const destination = path.join(CACHE_DIR, style, palette, theme, filename);

  try {
    await fs.access(destination);
    return await fs.readFile(destination);
  } catch {
    // Generate optimized image.
  }

  try {
    const input = await fs.readFile(source);

    const output = await sharp(input)
      .resize({
        width: 900,
        height: 600,
        fit: "inside",
        withoutEnlargement: true,
      })
      .jpeg({
        quality: 80,
        mozjpeg: true,
      })
      .toBuffer();

    await fs.mkdir(path.dirname(destination), {
      recursive: true,
    });

    await fs.writeFile(destination, output);

    console.log(
      `[OG] Optimized ${example}:`,
      `${(output.length / 1024).toFixed(1)} KB`
    );

    return output;
  } catch (error) {
    console.error(`[OG] Failed to optimize ${example}`, error);

    return null;
  }
}
