"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";

import type { StyleName } from "@/registry/styles";
import type { ExampleName } from "@/registry/bases/base/shared/example-renderer";
import { ThemeMode } from "@/registry/registry-palettes";

export interface PreviewConfig {
  style: StyleName;
  example: ExampleName;
  palette?: string;
  radius?: string;
  theme?: ThemeMode;
}

export interface ExamplePreviewFrameHandle {
  refresh: () => void;
  postMessage: (message: unknown) => void;
}

interface ExamplePreviewFrameProps {
  src: string;
  config: PreviewConfig;
  className?: string;
  style?: React.CSSProperties;
  onLoad?: () => void;
}

export const ExamplePreviewFrame = forwardRef<
  ExamplePreviewFrameHandle,
  ExamplePreviewFrameProps
>(function ExamplePreviewFrame(
  { src, config, className, style, onLoad },
  forwardedRef
) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const isLoadedRef = useRef(false);

  const configRef = useRef(config);
  configRef.current = config;

  const onLoadRef = useRef(onLoad);
  onLoadRef.current = onLoad;

  // --------------------------------------------------
  // Initial URL
  // --------------------------------------------------

  // This URL is intentionally created only once.
  // Subsequent configuration changes must NOT navigate
  // the iframe.
  const initialSrcRef = useRef<string | null>(null);

  if (initialSrcRef.current === null) {
    const url = new URL(src, "http://localhost");

    const initialConfig = configRef.current;

    if (initialConfig.palette) {
      url.searchParams.set("palette", initialConfig.palette);
    }

    if (initialConfig.radius) {
      url.searchParams.set("radius", initialConfig.radius);
    }

    if (initialConfig.theme) {
      url.searchParams.set("theme", initialConfig.theme);
    }

    initialSrcRef.current = `${url.pathname}${url.search}`;
  }

  // --------------------------------------------------
  // Send configuration
  // --------------------------------------------------

  const sendConfig = useCallback(() => {
    const iframe = iframeRef.current;

    if (!iframe?.contentWindow || !isLoadedRef.current) {
      return;
    }

    iframe.contentWindow.postMessage(
      {
        type: "PREVIEW_UPDATE",
        config: configRef.current,
      },
      window.location.origin
    );
  }, []);

  // --------------------------------------------------
  // Imperative API
  // --------------------------------------------------

  useImperativeHandle(
    forwardedRef,
    () => ({
      refresh() {
        const iframe = iframeRef.current;

        if (!iframe) return;

        isLoadedRef.current = false;

        iframe.src = initialSrcRef.current!;
      },

      postMessage(message) {
        iframeRef.current?.contentWindow?.postMessage(
          message,
          window.location.origin
        );
      },
    }),
    []
  );

  // --------------------------------------------------
  // Synchronize configuration
  // --------------------------------------------------

  useEffect(() => {
    sendConfig();
  }, [
    config.style,
    config.example,
    config.palette,
    config.radius,
    config.theme,
    sendConfig,
  ]);

  // --------------------------------------------------
  // Initial iframe load
  // --------------------------------------------------

  const handleLoad = () => {
    isLoadedRef.current = true;

    // Send the latest configuration.
    // This also handles updates that happened while
    // the iframe was loading.
    sendConfig();

    onLoadRef.current?.();
  };

  return (
    <>
      <iframe
        ref={iframeRef}
        src={initialSrcRef.current!}
        onLoad={handleLoad}
        title="Design system preview"
        className={className}
        style={style}
      />
    </>
  );
});

ExamplePreviewFrame.displayName = "ExamplePreviewFrame";

// "use client";

// import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params";
// import { ThemePaletteName } from "@/registry/registry-palettes";
// import {
//   forwardRef,
//   useCallback,
//   useEffect,
//   useImperativeHandle,
//   useMemo,
//   useRef,
// } from "react";

// export interface ExamplePreviewFrameHandle {
//   refresh: () => void;
//   postMessage: (message: unknown) => void;
// }

// interface ExamplePreviewFrameProps {
//   src: string;
//   palette?: ThemePaletteName;
//   radius?: string;
//   theme?: string;
//   className?: string;
//   style?: React.CSSProperties;
//   onLoad?: () => void;
// }

// export const ExamplePreviewFrame = forwardRef<
//   ExamplePreviewFrameHandle,
//   ExamplePreviewFrameProps
// >(function ExamplePreviewFrame(
//   { src, palette, radius, theme, className, style, onLoad },
//   forwardedRef
// ) {
//   const iframeRef = useRef<HTMLIFrameElement>(null);
//   const isLoadedRef = useRef(false);

//   // Keep track of whether the iframe document has loaded.
//   // const isLoadedRef = useRef(false);

//   // Always keep the latest configuration available.
//   const configRef = useRef({ palette, radius, theme });
//   configRef.current = { palette, radius, theme };

//   const onLoadRef = useRef(onLoad);
//   onLoadRef.current = onLoad;

//   // Include the current configuration in the initial navigation.
//   // const buildSrc = useCallback((url: string) => {
//   //   // const result = new URL(url, window.location.origin);

//   //   // const { palette, radius, theme } = configRef.current;

//   //   // if (typeof palette === "string") {
//   //   //   result.searchParams.set("palette", palette);
//   //   // }

//   //   // if (radius) {
//   //   //   result.searchParams.set("radius", radius);
//   //   // }

//   //   // if (theme) {
//   //   //   result.searchParams.set("theme", theme);
//   //   // }

//   //   // return result.toString();
//   //   const params = new URLSearchParams();

//   //   const { palette, radius, theme } = configRef.current;

//   //   if (palette) params.set("palette", palette);
//   //   if (radius) params.set("radius", radius);
//   //   if (theme) params.set("theme", theme);

//   //   return `${url}?${params.toString()}`;
//   // }, []);

//   // Build the initial iframe URL.
//   // Only recompute when the example/style URL changes.
//   const buildSrc = useCallback((url: string) => {
//     const result = new URL(url, window.location.origin);
//     const [params, setParams] = useDesignSystemSearchParams();

//     const { palette, radius, theme } = configRef.current;

//     if (palette) result.searchParams.set("palette", palette);
//     if (radius) result.searchParams.set("radius", radius);
//     if (theme) result.searchParams.set("theme", theme);

//     return result.toString();
//   }, []);

//   const iframeSrc = useMemo(() => buildSrc(src), [src, buildSrc]);

//   const sendTheme = useCallback(() => {
//     const iframe = iframeRef.current;

//     if (!iframe?.contentWindow || !isLoadedRef.current) return;

//     iframe?.contentWindow?.postMessage(
//       {
//         type: "THEME_UPDATE",
//         palette,
//         radius,
//         theme,
//       },
//       window.location.origin
//     );
//   }, [palette, radius, theme]);

//   // useImperativeHandle(
//   //   forwardedRef,
//   //   () => ({
//   //     refresh() {
//   //       isLoadedRef.current = false;

//   //       if (iframeRef.current) {
//   //         iframeRef.current.src = src;
//   //       }
//   //     },

//   //     postMessage(message) {
//   //       iframeRef.current?.contentWindow?.postMessage(
//   //         message,
//   //         window.location.origin
//   //       );
//   //     },
//   //   }),
//   //   [src]
//   // );

//   useImperativeHandle(
//     forwardedRef,
//     () => ({
//       refresh() {
//         isLoadedRef.current = false;

//         if (iframeRef.current) {
//           iframeRef.current.src = buildSrc(src);
//         }
//       },

//       postMessage(message) {
//         iframeRef.current?.contentWindow?.postMessage(
//           message,
//           window.location.origin
//         );
//       },
//     }),
//     [src, buildSrc]
//   );

//   // Navigate whenever the example or style changes.
//   // useEffect(() => {
//   //   const iframe = iframeRef.current;

//   //   if (!iframe) return;

//   //   isLoadedRef.current = false;
//   //   iframe.src = buildSrc(src);
//   // }, [src, buildSrc]);

//   // Synchronize theme and palette without reloading.
//   useEffect(() => {
//     sendTheme();
//   }, [sendTheme]);

//   const handleLoad = () => {
//     isLoadedRef.current = true;

//     sendTheme();
//     onLoad?.();
//   };

//   return (
//     <iframe
//       src={iframeSrc}
//       ref={iframeRef}
//       onLoad={handleLoad}
//       title="Design system preview"
//       className={className}
//       style={style}
//     />
//   );
// });

// ExamplePreviewFrame.displayName = "ExamplePreviewFrame";
