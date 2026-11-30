import { atom } from "jotai"

import { StyleName } from "@/registry/styles"

export type CurrentPreset = {
  styleName: StyleName
  presetId: string
  prev: string | null
  next: string | null
}

export const currentPresetAtom = atom<CurrentPreset | null>(null)
