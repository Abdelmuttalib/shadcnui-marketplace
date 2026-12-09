import { FONTS } from "@/lib/fonts-meta"
import { StyleName, stylesData } from "@/registry/styles"

function resolveFontFamily(fontName: string) {
  const font = FONTS.find((fontOption) => fontOption.value === fontName)

  return font?.font.style.fontFamily
}

export function getStyleFonts(style: StyleName) {
  const styleConfig = stylesData[style]

  const font = resolveFontFamily(styleConfig.font)

  const headingFont =
    styleConfig.fontHeading === "inherit"
      ? font
      : resolveFontFamily(styleConfig.fontHeading)

  return {
    font,
    fontHeading: headingFont ?? font,
  }
}
