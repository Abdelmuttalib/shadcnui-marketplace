// carbon: "0rem",
// catalyst: "0.6rem",
// wedges: "0.5rem",
// snow: "0.4rem",
// neon: "0rem",
// material: "0.4rem",
// spectrum: "0.4rem",
// lucid: "0.5rem",
// moon: "0.6rem",
// default: "0.5rem",
// linear: "0.5rem",
// libelle: "0rem",

const stylesPath = "/styles";

export const styles = [
  {
    name: "default",
    label: "Default",
    title: "Default",
    description:
      "The default style is a versatile and widely used design that provides a clean and modern look for user interfaces. It features a balanced combination of colors, typography, and spacing, making it suitable for various applications and platforms.",
    iconLibrary: "lucide",
    defaultRadius: "0.5rem",
    // css prefix for the style, used for scoping css variables
    cssPrefix: "dft",
    font: "inter",
    fontHeading: "inherit",
    defaultPalette: "palette-default",
    styleSitePath: stylesPath + `/default`,
  },
  {
    name: "carbon",
    label: "Carbon",
    title: "Carbon",
    description:
      "IBM inspired design system with a focus on accessibility and usability.",
    iconLibrary: "lucide",
    defaultRadius: "0rem",
    cssPrefix: "cb",
    font: "ibm-plex-sans",
    fontHeading: "inherit",
    defaultPalette: "palette-carbon",
    styleSitePath: stylesPath + `/carbon`,
  },
  {
    name: "linear",
    label: "Linear",
    title: "Linear",
    description:
      "Linear inspired design system with a focus on minimalism and clarity.",
    iconLibrary: "lucide",
    defaultRadius: "0.5rem",
    cssPrefix: "linear",
    font: "inter",
    fontHeading: "inherit",
    defaultPalette: "palette-linear",
    styleSitePath: stylesPath + `/linear`,
  },
  {
    name: "catalyst",
    label: "Catalyst",
    title: "Catalyst",
    description:
      "Sleek and modern design system with a focus on simplicity and elegance.",
    iconLibrary: "lucide",
    defaultRadius: "0.6rem",
    cssPrefix: "catalyst",
    font: "inter",
    fontHeading: "inherit",
    defaultPalette: "palette-catalyst",
    styleSitePath: stylesPath + `/catalyst`,
  },
  {
    name: "material",
    label: "Material",
    title: "Material",
    description:
      "Material Design inspired design system with a focus on usability and consistency.",
    iconLibrary: "lucide",
    defaultRadius: "0.75rem",
    cssPrefix: "material",
    font: "roboto",
    fontHeading: "inherit",
    defaultPalette: "palette-material",
    styleSitePath: stylesPath + `/material`,
  },
  {
    name: "spectrum",
    label: "Spectrum",
    title: "Spectrum",
    description:
      "Adobe inspired design system with a focus on creativity and collaboration.",
    iconLibrary: "lucide",
    defaultRadius: "0.4rem",
    cssPrefix: "spctm",
    font: "ubuntu",
    fontHeading: "inherit",
    defaultPalette: "palette-spectrum",
    styleSitePath: stylesPath + `/spectrum`,
  },
  {
    name: "wedges",
    label: "Wedges",
    title: "Wedges",
    description:
      "Reach and visually appealing design system with a focus on user engagement and interaction.",
    iconLibrary: "lucide",
    defaultRadius: "0.5rem",
    cssPrefix: "wedges",
    font: "inter",
    fontHeading: "inherit",
    defaultPalette: "palette-wedges",
    styleSitePath: stylesPath + `/wedges`,
  },
  {
    name: "moon",
    label: "Moon",
    title: "Moon",
    description:
      "Elegant and modern design system with a focus on simplicity and clarity.",
    iconLibrary: "lucide",
    defaultRadius: "0.6rem",
    cssPrefix: "moon",
    font: "inter",
    fontHeading: "inherit",
    defaultPalette: "palette-moon",
    styleSitePath: stylesPath + `/moon`,
  },
  {
    name: "lucid",
    label: "Lucid",
    title: "Lucid",
    description:
      "Clear and intuitive design system with a focus on user experience and accessibility.",
    iconLibrary: "lucide",
    defaultRadius: "0.5rem",
    cssPrefix: "lucid",
    font: "inter",
    fontHeading: "inherit",
    defaultPalette: "palette-lucid",
    styleSitePath: stylesPath + `/lucid`,
  },
  {
    name: "snow",
    label: "Snow",
    title: "Snow",
    description:
      "Cool and refreshing design system with a focus on clarity and simplicity.",
    iconLibrary: "lucide",
    defaultRadius: "0.4rem",
    cssPrefix: "snow",
    font: "inter",
    fontHeading: "inherit",
    defaultPalette: "palette-snow",
    styleSitePath: stylesPath + `/snow`,
  },
  {
    name: "neon",
    label: "Neon",
    title: "Neon",
    description:
      "Vibrant and energetic design system with a focus on bold colors and dynamic visuals.",
    iconLibrary: "lucide",
    defaultRadius: "0rem",
    cssPrefix: "neon",
    font: "poppins",
    fontHeading: "inherit",
    defaultPalette: "palette-neon",
    styleSitePath: stylesPath + `/neon`,
  },
  {
    name: "libelle",
    label: "Libelle",
    title: "Libelle",
    description:
      "Lightweight and elegant design system with a focus on simplicity and clarity.",
    iconLibrary: "lucide",
    defaultRadius: "0rem",
    cssPrefix: "libelle",
    font: "outfit",
    fontHeading: "inherit",
    defaultPalette: "palette-libelle",
    styleSitePath: stylesPath + `/libelle`,
  },
] as const;

export const DEFAULT_STYLE = styles[2];
export const DEFAULT_STYLE_NAME = DEFAULT_STYLE.name;

export const STYLES = styles;

export const stylesData = Object.fromEntries(
  styles.map((style) => [style.name, style])
);

export type StyleRegistry = (typeof styles)[number];
export type Style = StyleRegistry;
export type StyleName = StyleRegistry["name"];
