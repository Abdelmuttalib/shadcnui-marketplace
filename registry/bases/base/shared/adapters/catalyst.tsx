"use client";

import * as React from "react";

import * as Components from "@/registry/bases/base/styles/_headless/components";

import { DesignSystemProvider } from "../components/design-system-provider";

import { DesignSystemEnvironment } from "../design-system/design-system-environment";

import { ThemeMode } from "@/lib/themes";

const style = "catalyst";

export function CatalystAdapter({
  children,
  theme,
  radius,
  themeMode,
}: {
  children: React.ReactNode;
  theme?: string;
  radius?: string;
  themeMode?: ThemeMode;
}) {
  return (
    <DesignSystemEnvironment
      style={style}
      theme={theme as any}
      radius={radius}
      themeMode={themeMode}
    >
      <DesignSystemProvider components={Components} style={style}>
        <div className="catalyst-style" data-design-system="catalyst">
          {children}
        </div>
      </DesignSystemProvider>
    </DesignSystemEnvironment>
  );
}
