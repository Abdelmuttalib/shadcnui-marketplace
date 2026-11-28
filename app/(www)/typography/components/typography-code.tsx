export const typographyComponentCode = String.raw`
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const FONT_SIZES = [
  "xs",
  "sm",
  "base",
  "md",
  "lg",
  "xl",
  "2xl",
  "3xl",
  "4xl",
  "5xl",
  "6xl",
  "7xl",
] as const;

const FONT_WEIGHTS = [
  "normal",
  "medium",
  "semibold",
  "bold",
  "extrabold",
] as const;

type TypographyFontSize = (typeof FONT_SIZES)[number];
type TypographyFontWeight = (typeof FONT_WEIGHTS)[number];

type TypographyVariant = \`\${TypographyFontSize}/\${TypographyFontWeight}\`;

/**

Responsive font-size configuration.
Each size defines:
Mobile: default font size
Tablet: sm breakpoint
Desktop: md breakpoint

*/ const RESPONSIVE_FONT_SIZES: Record<TypographyFontSize, string> = {
  xs: "text-xs",
  sm: "text-xs sm:text-sm",
  base: "text-sm sm:text-base",
  md: "text-sm md:text-base",
  lg: "text-base md:text-lg",
  xl: "text-lg md:text-xl",
  "2xl": "text-lg sm:text-xl md:text-2xl",
  "3xl": "text-xl sm:text-2xl md:text-3xl",
  "4xl": "text-2xl sm:text-3xl md:text-4xl",
  "5xl": "text-3xl sm:text-4xl md:text-5xl",
  "6xl": "text-4xl sm:text-5xl md:text-6xl",
  "7xl": "text-5xl sm:text-6xl md:text-7xl",
};

const FONT_WEIGHT_CLASSES: Record<TypographyFontWeight, string> = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
  extrabold: "font-extrabold",
};

/**

Generate all supported typography combinations.
Keeping the generated classes in this object allows Tailwind
to detect the class names at build time. */
const typographyVariantsMap = Object.fromEntries(
  FONT_SIZES.flatMap((size) =>
    FONT_WEIGHTS.map((weight) => [
      \`\${size}/\${weight}\`,
      cn(RESPONSIVE_FONT_SIZES[size], FONT_WEIGHT_CLASSES[weight]),
    ])
  )
) as Record<TypographyVariant, string>;

const typographyVariants = cva("font-normal text-foreground", {
  variants: { variant: typographyVariantsMap },
  defaultVariants: { variant: "md/normal" },
});

type TypographyProps<T extends React.ElementType = "p"> = {
  as?: T;
  variant?: TypographyVariant;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className"> & {
    className?: string;
  };

function Typography<T extends React.ElementType = "p">({
  as,
  variant = "base/normal",
  className,
  ...props
}: TypographyProps<T>) {
  const Component = as ?? "p";

  return (
    <Component
      className={cn("text-balance", typographyVariants({ variant }), className)}
      {...props}
    />
  );
}

export {
  Typography,
  typographyVariants,
  type TypographyProps,
  type TypographyFontSize,
  type TypographyFontWeight,
  type TypographyVariant,
};

`;
