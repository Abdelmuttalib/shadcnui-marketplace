import { createStyleFontRegistryItem } from "@/registry/font-registry";
import { stylesData } from "@/registry/styles";
import { RegistryItem } from "shadcn/schema";

const style = stylesData.neon;

export const bodyFont = createStyleFontRegistryItem(style.font, "body");

export const headingFont = createStyleFontRegistryItem(
  style.fontHeading === "inherit" ? style.font : style.fontHeading,
  "heading"
);

export const fonts = [
  bodyFont,
  ...(headingFont ? [headingFont] : []),
] satisfies RegistryItem[];
