import { type RegistryItem } from "shadcn/schema";

import { FONT_DEFINITIONS, type FontName } from "@/lib/font-definitions";
import { createFontItem } from "./fonts";

export function createStyleFontRegistryItem(
  name: FontName,
  role: "body" | "heading"
): RegistryItem {
  const definition = FONT_DEFINITIONS.find((font) => font.name === name);

  if (!definition) {
    throw new Error(`Unknown font: ${name}`);
  }

  return createFontItem(definition, role);
}
