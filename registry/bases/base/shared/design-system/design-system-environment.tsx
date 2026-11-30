"use client";

import {
  CSSProperties,
  ReactNode,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useTheme } from "next-themes";

import { getDesignSystemClasses } from "./design-system-utils";

import { cn } from "cn";

import {
  DesignSystemTheme,
  DesignSystemThemeMode as ThemeMode,
  getDesignSystemVariables,
} from "./design-system-utils";

import { DesignSystemPortalContext } from "./design-system-context";
import { StyleName } from "@/registry/styles";
import { getResolvedTheme } from "@/lib/registry";
import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params";
import { getStyleThemeCss } from "@/lib/styles-palette";

interface DesignSystemEnvironmentProps {
  children: ReactNode;

  style: StyleName;

  theme?: DesignSystemTheme;

  radius?: string;

  themeMode?: ThemeMode;

  className?: string;
}

function applyEnvironmentAttributes(
  element: HTMLElement,
  style: StyleName,
  themeMode: ThemeMode,
  variables: Record<string, string>
) {
  element.dataset.designSystem = style;
  element.dataset.theme = themeMode;

  element.classList.toggle("dark", themeMode === "dark");
  element.classList.toggle("light", themeMode === "light");

  // Remove previously applied environment variables.
  const previousVariables =
    element.dataset.environmentVariables?.split(" ").filter(Boolean) ?? [];

  previousVariables.forEach((variable) => {
    element.style.removeProperty(variable);
  });

  // Apply current variables.
  Object.entries(variables).forEach(([key, value]) => {
    element.style.setProperty(key, value);
  });

  element.dataset.environmentVariables = Object.keys(variables).join(" ");
}

export function DesignSystemEnvironment({
  children,
  style,
  theme,
  radius,
  themeMode: themeProp,
  className,
}: DesignSystemEnvironmentProps) {
  const { resolvedTheme } = useTheme();

  // Explicit theme prop takes priority.
  // Otherwise, use next-themes resolvedTheme.
  // const theme: ThemeMode = themeProp ?? (resolvedTheme as ThemeMode) ?? "light";
  // const theme: ThemeMode =
  //   themeProp ?? previewTheme ?? (resolvedTheme as ThemeMode) ?? "light";
  // const theme: ThemeMode =
  //   themeProp ?? previewTheme ?? (resolvedTheme as ThemeMode) ?? "light";

  const [portalContainer, setPortalContainer] = useState<HTMLElement | null>(
    null
  );

  const portalContainerRef = useRef<HTMLElement | null>(null);

  const [params] = useDesignSystemSearchParams();

  const activeTheme = params.theme;

  const activeRadius = params.radius;

  // Props from ExampleRenderer are authoritative.
  const selectedTheme = theme ?? activeTheme;
  const selectedRadius = radius ?? activeRadius;

  const themeMode: ThemeMode = themeProp ?? getResolvedTheme(resolvedTheme);

  // Regular design system variables.
  // const variables = useMemo(
  //   () =>
  //     getDesignSystemVariables({
  //       style,
  //       theme: selectedTheme,
  //       radius: selectedRadius,
  //       theme: theme,
  //     }),
  //   [style, selectedRadius, theme, resolvedTheme, selectedTheme]
  // );
  const variables = useMemo(
    () =>
      getDesignSystemVariables({
        style,
        theme: selectedTheme,
        radius: selectedRadius,
        themeMode,
      }),
    [style, selectedTheme, selectedRadius, themeMode]
  );

  // Create a dedicated portal root for this environment.
  useEffect(() => {
    const element = document.createElement("div");

    element.className = cn(
      "design-system-portal-root",
      getDesignSystemClasses(style)
    );

    document.body.appendChild(element);

    portalContainerRef.current = element;

    setPortalContainer(element);

    return () => {
      element.remove();

      portalContainerRef.current = null;

      setPortalContainer(null);
    };
  }, []);

  // Keep portal root classes synchronized with the design system.
  useEffect(() => {
    const element = portalContainerRef.current;

    if (!element) return;

    element.className = cn(
      "design-system-portal-root",
      getDesignSystemClasses(style)
    );
  }, [style]);

  // const environmentVariables = useMemo(
  //   () => ({
  //     ...variables,
  //     ...paletteVariables,
  //     ...(activeRadius
  //       ? {
  //           [`--${getStyleVariablesPrefix(style)}-radius`]: activeRadius,
  //         }
  //       : {}),
  //   }),
  //   [variables, paletteVariables, activeRadius, style]
  // );

  // const environmentVariables = useMemo(() => {
  //   return {
  //     ...variables,
  //     ...getStylePaletteVariables({
  //       style,
  //       theme: theme ?? activeTheme,
  //       theme,
  //       radius: radius ?? activeRadius ?? undefined,
  //     }),
  //   };
  // }, [variables, style, theme, activeTheme, theme, radius, activeRadius]);

  // const paletteVariables = useMemo(() => {
  //   if (!selectedTheme) return {};

  //   return getStylePaletteVariables({
  //     style,
  //     theme: selectedTheme,
  //     theme,
  //     radius: selectedRadius,
  //   });
  // }, [style, selectedTheme, theme, selectedRadius]);

  // const themeCss = useMemo(() => {
  //   if (!selectedTheme) return "";

  //   console.log("selectedTheme", selectedTheme);

  //   return getStyleThemeCss({
  //     style,
  //     theme: selectedTheme,
  //     selector: ".design-system-environment",
  //   });
  // }, [style, selectedTheme]);

  const themeCss = useMemo(() => {
    if (!selectedTheme) return "";

    const themeCss = getStyleThemeCss({
      style,
      theme: selectedTheme,
      selector: ".design-system-environment",
    });
    console.log("paletteVariables", themeCss, "selectedTheme", selectedTheme);

    return themeCss;
  }, [style, selectedTheme]);

  const environmentVariables = variables;

  // const environmentVariables = useMemo(
  //   () => ({
  //     ...variables,
  //   }),
  //   [variables]
  // );

  // useEffect(() => {
  //   function handleMessage(event: MessageEvent) {
  //     if (event.origin !== window.location.origin) return;

  //     if (event.data?.type !== "THEME_UPDATE") return;

  //     const { theme, radius } = event.data;

  //     // Update your theme store here.
  //     // Or directly update the environment CSS variables.
  //   }

  //   window.addEventListener("message", handleMessage);

  //   return () => {
  //     window.removeEventListener("message", handleMessage);
  //   };
  // }, []);

  // useEffect(() => {
  //   function handleMessage(event: MessageEvent) {
  //     if (event.origin !== window.location.origin) return;

  //     if (event.data?.type !== "THEME_UPDATE") return;

  //     const { theme, radius, theme } = event.data;

  //     if (theme !== undefined) {
  //       setPreviewPalette(theme);
  //     }

  //     if (radius !== undefined) {
  //       setPreviewRadius(radius);
  //     }

  //     // Inside handleMessage:
  //     if (theme) {
  //       setPreviewTheme(theme);
  //     }
  //   }

  //   window.addEventListener("message", handleMessage);

  //   return () => {
  //     window.removeEventListener("message", handleMessage);
  //   };
  // }, []);

  // useEffect(() => {
  //   function handleMessage(event: MessageEvent) {
  //     if (event.origin !== window.location.origin) return;

  //     if (event.data?.type !== "THEME_UPDATE") return;

  //     const { theme, radius, theme } = event.data;

  //     if (theme !== undefined) {
  //       setPreviewPalette(theme);
  //     }

  //     if (radius !== undefined) {
  //       setPreviewRadius(radius);
  //     }

  //     if (theme !== undefined) {
  //       setPreviewTheme(theme);
  //     }
  //   }

  //   window.addEventListener("message", handleMessage);

  //   return () => {
  //     window.removeEventListener("message", handleMessage);
  //   };
  // }, []);

  // useEffect(() => {
  //   function handleMessage(event: MessageEvent) {
  //     if (event.origin !== window.location.origin) return;

  //     if (event.source !== window.parent) return;

  //     if (event.data?.type !== "PREVIEW_UPDATE") return;

  //     const config = event.data.config;

  //     if (!config || typeof config !== "object") return;

  //     const { theme, radius, theme } = config;

  //     if (theme !== undefined) {
  //       setPreviewPalette(theme);
  //     }

  //     if (radius !== undefined) {
  //       setPreviewRadius(radius);
  //     }

  //     if (theme === "light" || theme === "dark") {
  //       setPreviewTheme(theme);
  //     }
  //   }

  //   window.addEventListener("message", handleMessage);

  //   return () => {
  //     window.removeEventListener("message", handleMessage);
  //   };
  // }, []);

  // Keep the portal root synchronized with the environment.
  useLayoutEffect(() => {
    const element = portalContainerRef.current;

    if (!element) return;

    applyEnvironmentAttributes(element, style, themeMode, environmentVariables);

    element.style.colorScheme = themeMode;
  }, [style, themeMode, environmentVariables]);

  // const environmentStyle = {
  //   ...environmentVariables,
  //   colorScheme: theme,
  // } as CSSProperties;

  const c = `style-${style}`;

  return (
    <>
      <div
        data-design-system={style}
        data-theme={theme}
        data-theme-mode={themeMode}
        data-style-class={c}
        className={cn(
          "design-system-environment",
          "design-system-portal-root",
          getDesignSystemClasses(style),
          c,
          themeMode,
          className
        )}
        style={
          {
            ...environmentVariables,
            colorScheme: themeMode,
          } as CSSProperties
        }
        // style={environmentStyle}
      >
        {themeCss && <style dangerouslySetInnerHTML={{ __html: themeCss }} />}

        <DesignSystemPortalContext.Provider value={portalContainer}>
          {children}
        </DesignSystemPortalContext.Provider>
      </div>
    </>
  );
}
