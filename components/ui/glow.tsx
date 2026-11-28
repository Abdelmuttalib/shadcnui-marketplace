import { cva, VariantProps } from "class-variance-authority";
import React from "react";

import { cn } from "@/lib/utils";
import { getStyleByName } from "@/lib/services/presets";
import { StyleName } from "@/registry/styles";
import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params";

const glowVariants = cva("absolute w-full", {
  variants: {
    variant: {
      top: "top-0",
      above: "-top-[128px]",
      bottom: "bottom-0",
      below: "-bottom-[128px]",
      center: "top-[50%]",
    },
  },
  defaultVariants: {
    variant: "top",
  },
});

function Glow({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof glowVariants>) {
  return (
    <div
      data-slot="glow"
      className={cn(glowVariants({ variant }), className)}
      {...props}
    >
      <div
        className={cn(
          "from-brand-foreground/50 to-brand-foreground/0 absolute left-1/2 h-[256px] w-[60%] -translate-x-1/2 scale-[2.5] rounded-[50%] bg-radial from-10% to-60% opacity-40 sm:h-[512px] dark:opacity-100",
          variant === "center" && "-translate-y-1/2"
        )}
      />
      <div
        className={cn(
          "from-brand/30 to-brand-foreground/0 absolute left-1/2 h-[128px] w-[40%] -translate-x-1/2 scale-200 rounded-[50%] bg-radial from-10% to-60% opacity-40 sm:h-[256px] dark:opacity-100",
          variant === "center" && "-translate-y-1/2"
        )}
      />
    </div>
  );
}

export function StyleGlow({
  style,
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof glowVariants> & {
    style?: StyleName;
  }) {
  const [params] = useDesignSystemSearchParams();

  const currentStyle = getStyleByName(style ?? params.style);

  return (
    <div
      data-slot="glow"
      className={cn(glowVariants({ variant }), "max-w-full", className)}
      style={
        {
          "--brand": `var(--${currentStyle?.cssPrefix}-primary)`,
          "--brand-foreground": `var(--${currentStyle?.cssPrefix}-primary)`,
        } as React.CSSProperties
      }
      {...props}
    >
      <div
        className={cn(
          "from-brand-foreground/50 to-brand-foreground/0 absolute left-1/2 h-[256px] w-[60%] -translate-x-1/2 scale-[2.5] rounded-[50%] bg-radial from-10% to-60% opacity-80 sm:h-[512px] dark:to-50% dark:opacity-100",
          variant === "center" && "-translate-y-1/2"
        )}
      />
      <div
        className={cn(
          "absolute left-1/2 h-[128px] w-[40%] -translate-x-1/2 scale-200 rounded-[50%] bg-radial from-white/10 from-10% to-white/0 to-60% opacity-80 sm:h-[256px] dark:to-50% dark:opacity-100",
          variant === "center" && "-translate-y-1/2"
        )}
      />
    </div>
  );
}

{
  /* <div className="absolute inset-[35%] block rounded-full bg-white/15 blur-2xl"></div> */
}

export function AmbientBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      // style={
      //   {
      //     "--brand": `var(--brand-primary)`,
      //     "--brand-foreground": `var(--brand-foreground)`,
      //   } as React.CSSProperties
      // }
    >
      {/* Primary ambient light */}
      <div
        className="absolute -top-40 left-1/4 h-[500px] w-[500px] rounded-full blur-[120px]"
        style={{ background: "var(--ambient)" }}
      />

      {/* Secondary ambient light */}
      <div
        className="absolute top-40 -right-40 h-[400px] w-[400px] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(180,130,255,0.12), transparent 70%)",
        }}
      />

      {/* Subtle center light */}
      <div
        className="absolute top-[500px] left-1/3 h-[300px] w-[300px] rounded-full blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, rgba(100,180,255,0.08), transparent 70%)",
        }}
      />
    </div>
  );
}

export default Glow;
