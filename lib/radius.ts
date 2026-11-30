export type ThemeRadius =
  | "0rem"
  | "0.1rem"
  | "0.2rem"
  | "0.3rem"
  | "0.4rem"
  | "0.5rem"
  | "0.6rem"
  | "0.7rem"
  | "0.75rem"
  | "0.8rem"
  | "0.9rem"
  | "1rem";

export const RADIIS: ThemeRadius[] = [
  "0rem",
  "0.1rem",
  "0.2rem",
  "0.3rem",
  "0.4rem",
  "0.5rem",
  "0.6rem",
  "0.7rem",
  "0.75rem",
  "0.8rem",
  "0.9rem",
  "1rem",
];

export const DEFAULT_RADIUS = null;

export function isThemeRadius(value: string): value is ThemeRadius {
  return RADIIS.includes(value as ThemeRadius);
}

export function isRadius(value: string): value is ThemeRadius {
  return RADIIS.includes(value as ThemeRadius);
}
