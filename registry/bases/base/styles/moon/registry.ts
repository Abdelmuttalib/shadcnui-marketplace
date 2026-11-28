import { type Registry, registryItemSchema } from "shadcn/schema";

import { components } from "./components/_registry";
import { hooks } from "./hooks/_registry";
import { internal } from "./internal/_registry";
import { lib } from "./lib/_registry";
import { ui } from "./ui/_registry";
import { fonts } from "./fonts";

// Shared between index and style.
const BASE_STYLE = {
  type: "registry:style",
  dependencies: [
    "class-variance-authority",
    "cn",
    "lucide-react",
    "@base-ui/react",
  ],
  devDependencies: ["tw-animate-css", "shadcn"],
  registryDependencies: ["utils"],
  css: {
    '@import "tw-animate-css"': {},
    '@import "shadcn/tailwind.css"': {},
    "@layer base": {
      "*": {
        "@apply border-border outline-ring/50": {},
      },
      body: {
        "@apply bg-background text-foreground": {},
      },
    },
  },
  cssVars: {},
  files: [],
};

export const registry = {
  name: "shadcn/ui",
  homepage: "https://ui.shadcn.com",
  items: registryItemSchema.array().parse([
    {
      name: "index",
      ...BASE_STYLE,
    },
    {
      name: "style",
      ...BASE_STYLE,
    },
    ...ui,
    ...lib,
    ...components,
    ...hooks,
    ...internal,
    ...fonts,
  ]),
} satisfies Registry;
