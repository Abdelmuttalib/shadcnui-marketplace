"use client";

import { StyleName } from "@/registry/styles";
import * as React from "react";

// export type DesignSystemComponents = Record<string, React.ComponentType<any>>;
export type DesignSystemComponents = Record<string, any>;

interface DesignSystemContextValue<TComponents extends DesignSystemComponents> {
  components: TComponents;
  style: StyleName;
}

const DesignSystemContext =
  React.createContext<DesignSystemContextValue<any> | null>(null);

interface DesignSystemProviderProps<
  TComponents extends DesignSystemComponents,
> {
  components: TComponents;
  style: StyleName;
  children: React.ReactNode;
}

export function DesignSystemProvider<
  TComponents extends DesignSystemComponents,
>({ components, style, children }: DesignSystemProviderProps<TComponents>) {
  const value = React.useMemo(
    () => ({ components, style }),
    [components, style]
  );

  return (
    <DesignSystemContext.Provider value={value}>
      {children}
    </DesignSystemContext.Provider>
  );
}

export function useDesignSystem() {
  const context = React.useContext(DesignSystemContext);

  if (!context) {
    throw new Error("useDesignSystem must be used inside DesignSystemProvider");
  }

  return {
    ...context.components,
    style: context.style,
  };
}

// "use client";

// import { StyleName } from "@/registry/styles";
// import * as React from "react";

// interface DesignSystemContextValue<
//   TComponents extends Record<string, React.ComponentType<any>>,
// > {
//   components: TComponents;
//   style: StyleName;
// }

// const DesignSystemContext =
//   React.createContext<DesignSystemContextValue<any> | null>(null);

// interface DesignSystemProviderProps<
//   TComponents extends Record<string, React.ComponentType<any>>,
// > {
//   components: TComponents;
//   style: StyleName;
//   children: React.ReactNode;
// }

// export function DesignSystemProvider<
//   TComponents extends Record<string, React.ComponentType<any>>,
// >({ components, style, children }: DesignSystemProviderProps<TComponents>) {
//   const value = React.useMemo(
//     () => ({ components, style }),
//     [components, style]
//   );

//   return (
//     <DesignSystemContext.Provider value={value}>
//       {children}
//     </DesignSystemContext.Provider>
//   );
// }

// export function useDesignSystem() {
//   const context = React.useContext(DesignSystemContext);

//   if (!context) {
//     throw new Error("useDesignSystem must be used inside DesignSystemProvider");
//   }

//   return {
//     ...context.components,
//     style: context.style,
//   };
// }

// "use client";

// import { StyleName } from "@/registry/styles";
// import * as React from "react";

// export type DesignSystemComponents = Record<string, React.ComponentType<any>>;

// interface DesignSystemContextValue {
//   components: DesignSystemComponents;
//   style: StyleName;
// }

// const DesignSystemContext =
//   React.createContext<DesignSystemContextValue | null>(null);

// interface DesignSystemProviderProps {
//   components: DesignSystemComponents;
//   style: StyleName;
//   children: React.ReactNode;
// }

// export function DesignSystemProvider({
//   components,
//   style,
//   children,
// }: DesignSystemProviderProps) {
//   const value = React.useMemo(
//     () => ({ components, style }),
//     [components, style]
//   );

//   return (
//     <DesignSystemContext.Provider value={value}>
//       {children}
//     </DesignSystemContext.Provider>
//   );
// }

// export function useDesignSystem() {
//   const context = React.useContext(DesignSystemContext);

//   if (!context) {
//     throw new Error("useDesignSystem must be used inside DesignSystemProvider");
//   }

//   return {
//     ...context.components,
//     style: context.style,
//   } as DesignSystemComponents & {
//     style: StyleName;
//   };
// }
