import { StyleName } from "@/registry/styles"

export const ComponentStyle = {
  CSS: "css",
  COMPONENT: "component",
  HYBRID: "hybrid",
} as const

export type ComponentStyleType =
  (typeof ComponentStyle)[keyof typeof ComponentStyle]

const components = {
  accordion: ComponentStyle.CSS,
  "alert-dialog": ComponentStyle.CSS,
  alert: ComponentStyle.CSS,
  "aspect-ratio": ComponentStyle.CSS,
  attachment: ComponentStyle.CSS,
  avatar: ComponentStyle.CSS,
  badge: ComponentStyle.CSS,
  breadcrumb: ComponentStyle.CSS,
  bubble: ComponentStyle.CSS,
  "button-group": ComponentStyle.CSS,
  button: ComponentStyle.CSS,
  calendar: ComponentStyle.CSS,
  card: ComponentStyle.CSS,
  carousel: ComponentStyle.CSS,
  chart: ComponentStyle.CSS,
  checkbox: ComponentStyle.CSS,
  "code-block": ComponentStyle.CSS,
  collapsible: ComponentStyle.CSS,
  combobox: ComponentStyle.CSS,
  command: ComponentStyle.CSS,
  "context-menu": ComponentStyle.CSS,
  dialog: ComponentStyle.CSS,
  direction: ComponentStyle.CSS,
  drawer: ComponentStyle.CSS,
  "dropdown-menu": ComponentStyle.CSS,
  empty: ComponentStyle.CSS,
  field: ComponentStyle.CSS,
  "hover-card": ComponentStyle.CSS,
  "input-group": ComponentStyle.CSS,
  "input-otp": ComponentStyle.CSS,
  input: ComponentStyle.CSS,
  item: ComponentStyle.CSS,
  kbd: ComponentStyle.CSS,
  label: ComponentStyle.CSS,
  marker: ComponentStyle.CSS,
  menubar: ComponentStyle.CSS,
  "message-scroller": ComponentStyle.CSS,
  message: ComponentStyle.CSS,
  "native-select": ComponentStyle.CSS,
  "navigation-menu": ComponentStyle.CSS,
  pagination: ComponentStyle.CSS,
  popover: ComponentStyle.CSS,
  progress: ComponentStyle.CSS,
  questionnaire: ComponentStyle.CSS,
  "radio-group": ComponentStyle.CSS,
  resizable: ComponentStyle.CSS,
  "scroll-area": ComponentStyle.CSS,
  select: ComponentStyle.CSS,
  separator: ComponentStyle.CSS,
  sheet: ComponentStyle.CSS,
  sidebar: ComponentStyle.CSS,
  skeleton: ComponentStyle.CSS,
  slider: ComponentStyle.CSS,
  sonner: ComponentStyle.CSS,
  spinner: ComponentStyle.CSS,
  switch: ComponentStyle.CSS,
  table: ComponentStyle.CSS,
  tabs: ComponentStyle.CSS,
  textarea: ComponentStyle.CSS,
  toast: ComponentStyle.CSS,
  "toggle-group": ComponentStyle.CSS,
  toggle: ComponentStyle.CSS,
  tooltip: ComponentStyle.CSS,
}

export const stylesComponentsTypes = {
  default: { ...components },

  carbon: {
    ...components,
  },

  catalyst: { ...components },

  libelle: { ...components },

  linear: { ...components },

  lucid: { ...components },

  material: { ...components },

  moon: { ...components },

  neon: { ...components, checkbox: ComponentStyle.COMPONENT },

  snow: { ...components },

  spectrum: { ...components },

  wedges: { ...components },

  _headless: { ...components },
} satisfies Record<
  StyleName,
  Record<keyof typeof components, ComponentStyleType>
>
