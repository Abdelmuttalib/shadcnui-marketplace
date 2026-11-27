import { encodePreset, type PresetConfig } from "shadcn/preset";

import { type DesignSystemConfig } from "@/registry/config";

type PresetCodeConfig = Pick<
  DesignSystemConfig,
  "style" | "theme" | "iconLibrary" | "font" | "fontHeading" | "radius"
>;

export function getPresetCode(config: PresetCodeConfig) {
  const presetConfig: Partial<PresetConfig> = {
    style: config.style as PresetConfig["style"],
    theme: config.theme as PresetConfig["theme"],
    iconLibrary: config.iconLibrary as PresetConfig["iconLibrary"],
    font: config.font as PresetConfig["font"],
    fontHeading: config.fontHeading as PresetConfig["fontHeading"],
    radius: config.radius as PresetConfig["radius"],
  };

  return encodePreset(presetConfig);
}
