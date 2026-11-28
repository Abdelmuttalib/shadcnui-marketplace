import { Registry } from "shadcn/schema";
import { themePalettes } from "./registry-palettes";

export const themes: Registry["items"] = Object.entries(themePalettes).map(
  ([k, v]) => ({
    name: k,
    type: "registry:theme",
    cssVars: {
      light: v.light,
      dark: v.dark,
    },
  })
);
