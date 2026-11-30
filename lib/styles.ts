import { StyleName, STYLES } from "@/registry/styles";

export function isStyleName(value: string): value is StyleName {
  return STYLES.some((style) => style.name === value);
}
