"use client";

import * as React from "react";

import { STYLES, type StyleName } from "@/registry/styles";
import type { BaseName } from "@/registry/bases";

import type { ExampleName } from "@/registry/bases/base/shared/example-renderer";

import { DEFAULT_ACTIVE_EXAMPLE } from "@/registry/bases/base/shared/examples-config";

import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params";
import { EXAMPLES } from "@/registry/bases/base/shared/examples-registry";

export type PageExampleType = ExampleName;

export const pageExampleTypes = EXAMPLES;

export const stylesDataList = STYLES;

export type StyleState = {
  activeStyle: StyleName;
  style: StyleName;
  setStyle: (style: StyleName) => void;

  base: BaseName;
  setBase: (base: BaseName) => void;

  activeExample: ExampleName;
  setActiveExample: (name: ExampleName) => void;
};

export function useStyleStore(): StyleState {
  const [params, setParams] = useDesignSystemSearchParams();

  const setStyle = React.useCallback(
    (style: StyleName) => {
      void setParams({ style });
    },
    [setParams]
  );

  const setBase = React.useCallback(
    (base: BaseName) => {
      void setParams({ base });
    },
    [setParams]
  );

  const setActiveExample = React.useCallback(
    (example: ExampleName) => {
      void setParams({ example });
    },
    [setParams]
  );

  return React.useMemo(
    () => ({
      activeStyle: params.style,
      style: params.style,
      setStyle,

      base: params.base,
      setBase,

      activeExample: params.example ?? DEFAULT_ACTIVE_EXAMPLE,
      setActiveExample,
    }),
    [
      params.style,
      params.base,
      params.example,
      setStyle,
      setBase,
      setActiveExample,
    ]
  );
}

// "use client";

// import { create } from "zustand";

// import {
//   DEFAULT_STYLE,
//   DEFAULT_STYLE_NAME,
//   StyleName,
//   STYLES,
// } from "@/registry/styles";
// import { BaseName, DEFAULT_BASE_NAME } from "@/registry/bases";

// export const stylesDataList = STYLES;

// export const PAGE_EXAMPLE_TYPES: PageExampleType[] = [
//   // "charts",
//   // "board",
//   "mail",
//   "dashboard",
//   "cards",
//   // "tasks",
//   "playground",
//   "forms",
//   "music",
//   "authentication",
// ];

// export type PageExampleType =
//   | "charts"
//   | "board"
//   | "mail"
//   | "dashboard"
//   | "cards"
//   | "tasks"
//   | "playground"
//   | "forms"
//   | "music"
//   | "authentication";

// export type ExampleName =
//   | "authentication"
//   | "cards"
//   | "dashboard"
//   | "forms"
//   | "mail"
//   | "music"
//   | "playground"
//   | "tasks"
//   | "dashboard-01"
//   | "hero"
//   | "card-showcase"
//   | "login-01"
//   | "login-02"
//   | "login-03"
//   | "login-04"
//   | "login-05"
//   | "preview"
//   | "preview-02"
//   | "preview-03"
//   | "sidebar-01"
//   | "sidebar-02"
//   | "sidebar-03"
//   | "sidebar-04"
//   | "sidebar-05"
//   | "sidebar-06"
//   | "sidebar-07"
//   | "sidebar-08"
//   | "sidebar-09"
//   | "sidebar-10"
//   | "sidebar-11"
//   | "sidebar-12"
//   | "sidebar-13"
//   | "sidebar-14"
//   | "sidebar-15"
//   | "sidebar-16"
//   | "signup-01"
//   | "signup-02"
//   | "signup-03"
//   | "signup-04"
//   | "signup-05";

// const DEFAULT_PAGE_EXAMPLE_TYPE: PageExampleType = "cards";
// export const pageExampleTypes = PAGE_EXAMPLE_TYPES;

// export const DEFAULT_ACTIVE_EXAMPLE = "preview";

// type StyleState = {
//   style: StyleName;
//   setStyle: (style: StyleName) => void;

//   base: BaseName;
//   setBase: (base: BaseName) => void;

//   pageExampleType: PageExampleType;
//   setPageExampleType: (type: PageExampleType) => void;

//   activeExample: ExampleName;
//   setActiveExample: (name: ExampleName) => void;
// };

// export const useStyleStore = create<StyleState>((set) => ({
//   // Default to STYLES[7] as you had it
//   style: DEFAULT_STYLE_NAME,
//   setStyle: (style) => set({ style }),

//   base: DEFAULT_BASE_NAME,
//   setBase: (base) => set({ base }),

//   pageExampleType: DEFAULT_PAGE_EXAMPLE_TYPE,
//   setPageExampleType: (type) => set({ pageExampleType: type }),

//   activeExample: DEFAULT_ACTIVE_EXAMPLE,
//   setActiveExample: (name) => set({ activeExample: name }),
// }));
