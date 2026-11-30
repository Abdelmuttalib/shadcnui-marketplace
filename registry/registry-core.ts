import { type Registry } from "shadcn/schema"

import { hooks } from "@/registry/registry-hooks"
import { ui } from "@/registry/registry-ui"
import { THEMES as themes } from "@/registry/themes"

export const registry = {
  name: "shadcnmarketplace",
  homepage: "https://shadcnmarketplace.com",
  items: [
    ...ui,
    ...hooks,
    ...themes,

    // Internal use only.
    // ...internal,
    // ...examples,
  ],
} satisfies Registry
