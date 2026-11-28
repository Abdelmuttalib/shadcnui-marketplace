"use client";

import * as React from "react";

import * as Components from "@/registry/bases/base/styles/wedges/components";

import { DesignSystemProvider } from "../components/design-system-provider";

import { DesignSystemEnvironment } from "../design-system/design-system-environment";
import { ThemeMode } from "@/registry/registry-palettes";

const style = "wedges";

export function WedgesAdapter({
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
        <div className="wedges-style" data-design-system="wedges">
          {children}
        </div>
      </DesignSystemProvider>
    </DesignSystemEnvironment>
  );
}
