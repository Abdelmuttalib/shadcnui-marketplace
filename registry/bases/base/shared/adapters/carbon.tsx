"use client";

import * as React from "react";

import * as Components from "@/registry/bases/base/styles/carbon/components";

import { DesignSystemProvider } from "../components/design-system-provider";

import { DesignSystemEnvironment } from "../design-system/design-system-environment";
import { ThemeMode } from "@/registry/registry-palettes";

const style = "carbon";

export function CarbonAdapter({
  children,
  palette,
  radius,
  theme,
}: {
  children: React.ReactNode;
  palette?: string;
  radius?: string;
  theme?: ThemeMode;
}) {
  return (
    <DesignSystemEnvironment
      style={style}
      palette={palette as any}
      radius={radius}
      theme={theme}
    >
      <DesignSystemProvider components={Components} style={style}>
        <div className="carbon-style" data-design-system="carbon">
          {children}
        </div>
      </DesignSystemProvider>
    </DesignSystemEnvironment>
  );
}
