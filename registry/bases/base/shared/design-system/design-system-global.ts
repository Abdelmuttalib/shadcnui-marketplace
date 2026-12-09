const GLOBAL_THEME_STYLE_ID = "design-system-global-theme"

const MANAGED_BODY_CLASS_PREFIXES = ["style-"] as const

const MANAGED_ROOT_ATTRIBUTES = [
  "data-design-system",
  "data-theme",
  "data-theme-mode",
] as const

const MANAGED_ROOT_CLASSES = ["dark", "light"] as const

const MANAGED_GLOBAL_VARIABLES = ["--font-sans", "--font-heading"] as const

export interface GlobalEnvironmentConfig {
  style: string
  theme?: string
  themeMode: "light" | "dark"
  variables: Record<string, string>
  themeCss?: string

  // Actual CSS font-family values, not registry identifiers.
  font?: string
  fontHeading?: string
}

export interface OriginalEnvironment {
  attributes: Map<string, string | null>
  rootClasses: string[]
  bodyClasses: string[]
  variables: Map<string, string>
  styleElement: HTMLStyleElement | null
  styleElementText: string | null
}

function removeManagedBodyClasses(body: HTMLElement) {
  for (const className of Array.from(body.classList)) {
    if (
      MANAGED_BODY_CLASS_PREFIXES.some((prefix) => className.startsWith(prefix))
    ) {
      body.classList.remove(className)
    }
  }
}

function getManagedVariables(variables: Record<string, string>) {
  return [...new Set([...Object.keys(variables), ...MANAGED_GLOBAL_VARIABLES])]
}

export function captureGlobalEnvironment(
  variables: Record<string, string>
): OriginalEnvironment {
  const root = document.documentElement
  const body = document.body

  const attributes = new Map<string, string | null>()

  MANAGED_ROOT_ATTRIBUTES.forEach((attribute) => {
    attributes.set(attribute, root.getAttribute(attribute))
  })

  const rootClasses = MANAGED_ROOT_CLASSES.filter((className) =>
    root.classList.contains(className)
  )

  const bodyClasses = Array.from(body.classList).filter((className) =>
    MANAGED_BODY_CLASS_PREFIXES.some((prefix) => className.startsWith(prefix))
  )

  const previousVariables = new Map<string, string>()

  getManagedVariables(variables).forEach((key) => {
    previousVariables.set(key, root.style.getPropertyValue(key))
  })

  const styleElement = document.getElementById(
    GLOBAL_THEME_STYLE_ID
  ) as HTMLStyleElement | null

  return {
    attributes,
    rootClasses,
    bodyClasses,
    variables: previousVariables,
    styleElement,
    styleElementText: styleElement?.textContent ?? null,
  }
}

export function applyGlobalFonts({
  font,
  fontHeading,
}: {
  font?: string
  fontHeading?: string
}) {
  const root = document.documentElement

  if (font) {
    root.style.setProperty("--font-sans", font)
  }

  if (fontHeading) {
    root.style.setProperty("--font-heading", fontHeading)
  } else if (font) {
    root.style.setProperty("--font-heading", font)
  }
}

export function applyGlobalDesignSystem(config: GlobalEnvironmentConfig) {
  const root = document.documentElement
  const body = document.body

  // 1. Global metadata.

  root.dataset.designSystem = config.style

  if (config.theme) {
    root.dataset.theme = config.theme
  } else {
    delete root.dataset.theme
  }

  root.dataset.themeMode = config.themeMode

  // 2. Global theme classes.

  root.classList.remove(...MANAGED_ROOT_CLASSES)
  root.classList.add(config.themeMode)

  // 3. Global body classes.

  removeManagedBodyClasses(body)
  body.classList.add(`style-${config.style}`)

  // 4. Global CSS variables.

  Object.entries(config.variables).forEach(([key, value]) => {
    root.style.setProperty(key, value)
  })

  // 5. Global fonts.

  applyGlobalFonts({
    font: config.font,
    fontHeading: config.fontHeading,
  })

  // 6. Global theme stylesheet.

  let styleElement = document.getElementById(
    GLOBAL_THEME_STYLE_ID
  ) as HTMLStyleElement | null

  if (!styleElement) {
    styleElement = document.createElement("style")
    styleElement.id = GLOBAL_THEME_STYLE_ID
    document.head.appendChild(styleElement)
  }

  styleElement.textContent = config.themeCss ?? ""
}

export function restoreGlobalEnvironment(original: OriginalEnvironment) {
  const root = document.documentElement
  const body = document.body

  // 1. Restore attributes.

  original.attributes.forEach((value, attribute) => {
    if (value === null) {
      root.removeAttribute(attribute)
    } else {
      root.setAttribute(attribute, value)
    }
  })

  // 2. Restore root classes.

  root.classList.remove(...MANAGED_ROOT_CLASSES)

  original.rootClasses.forEach((className) => {
    root.classList.add(className)
  })

  // 3. Restore body classes.

  removeManagedBodyClasses(body)

  original.bodyClasses.forEach((className) => {
    body.classList.add(className)
  })

  // 4. Restore CSS variables and fonts.

  original.variables.forEach((value, key) => {
    if (value) {
      root.style.setProperty(key, value)
    } else {
      root.style.removeProperty(key)
    }
  })

  // 5. Restore previous stylesheet.

  const currentStyleElement = document.getElementById(GLOBAL_THEME_STYLE_ID)

  if (original.styleElement) {
    original.styleElement.textContent = original.styleElementText ?? ""
  } else {
    currentStyleElement?.remove()
  }
}
