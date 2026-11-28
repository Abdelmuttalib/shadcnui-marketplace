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

type TypographyVariant = `${TypographyFontSize}/${TypographyFontWeight}`;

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
      `${size}/${weight}`,
      cn(RESPONSIVE_FONT_SIZES[size], FONT_WEIGHT_CLASSES[weight]),
    ])
  )
) as Record<TypographyVariant, string>;

const typographyVariants = cva("font-normal text-foreground", {
  variants: { variant: typographyVariantsMap },
  defaultVariants: { variant: "md/normal" },
});

type TypographyProps<T extends React.ElementType = "p"> = {
  // as?: T;
  as?: React.ElementType;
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

// import { cva, type VariantProps } from "class-variance-authority";

// import { cn } from "@/lib/utils";

// type TypographyFontSize =
//   | "xs"
//   | "sm"
//   | "base"
//   | "md"
//   | "lg"
//   | "xl"
//   | "2xl"
//   | "3xl"
//   | "4xl"
//   | "5xl"
//   | "6xl"
//   | "7xl";

// type TypographyFontWeight =
//   "normal" | "medium" | "semibold" | "bold" | "extrabold";

// // extend type of props to include html attributes for the element
// interface TypographyProps
//   extends
//     React.HTMLAttributes<HTMLElement>,
//     VariantProps<typeof typographyVariants> {
//   as?: React.ElementType;
//   variant?: `${TypographyFontSize}/${TypographyFontWeight}`;
// }

// const typographyVariants = cva("font-normal text-foreground", {
//   variants: {
//     variant: {
//       // xs
//       "xs/normal": "text-xs font-normal",
//       "xs/medium": "text-xs font-medium",
//       "xs/semibold": "text-xs font-semibold",
//       "xs/bold": "text-xs font-bold",
//       "xs/extrabold": "text-xs font-extrabold",

//       // sm
//       "sm/normal": "text-xs font-normal sm:text-sm",
//       "sm/medium": "text-xs font-medium sm:text-sm",
//       "sm/semibold": "text-xs font-semibold sm:text-sm",
//       "sm/bold": "text-xs font-bold sm:text-sm",
//       "sm/extrabold": "text-xs font-extrabold sm:text-sm",

//       // base
//       "base/normal": "text-sm font-normal sm:text-md",
//       "base/medium": "text-sm font-medium sm:text-md",
//       "base/semibold": "text-sm font-semibold sm:text-md",
//       "base/bold": "text-sm font-bold sm:text-md",
//       "base/extrabold": "text-sm font-extrabold sm:text-md",

//       // md
//       "md/normal": "text-sm font-normal md:text-md",
//       "md/medium": "text-sm font-medium md:text-md",
//       "md/semibold": "text-sm font-semibold md:text-md",
//       "md/bold": "text-sm font-bold md:text-md",
//       "md/extrabold": "text-sm font-extrabold md:text-md",

//       // lg
//       "lg/normal": "text-md font-normal md:text-lg",
//       "lg/medium": "text-md font-medium md:text-lg",
//       "lg/semibold": "text-md font-semibold md:text-lg",
//       "lg/bold": "text-md font-bold md:text-lg",
//       "lg/extrabold": "text-md font-extrabold md:text-lg",

//       // xl
//       "xl/normal": "text-lg font-normal md:text-xl",
//       "xl/medium": "text-lg font-medium md:text-xl",
//       "xl/semibold": "text-lg font-semibold md:text-xl",
//       "xl/bold": "text-lg font-bold md:text-xl",
//       "xl/extrabold": "text-lg font-extrabold md:text-xl",

//       // 2xl
//       "2xl/normal": "text-lg font-normal sm:text-xl md:text-2xl",
//       "2xl/medium": "text-lg font-medium sm:text-xl md:text-2xl",
//       "2xl/semibold": "text-lg font-semibold sm:text-xl md:text-2xl",
//       "2xl/bold": "text-lg font-bold sm:text-xl md:text-2xl",
//       "2xl/extrabold": "text-lg font-extrabold sm:text-xl md:text-2xl",

//       // 3xl
//       "3xl/normal": "text-xl font-normal sm:text-2xl md:text-3xl",
//       "3xl/medium": "text-xl font-medium sm:text-2xl md:text-3xl",
//       "3xl/semibold": "text-xl font-semibold sm:text-2xl md:text-3xl",
//       "3xl/bold": "text-xl font-bold sm:text-2xl md:text-3xl",
//       "3xl/extrabold": "text-xl font-extrabold sm:text-2xl md:text-3xl",

//       // 4xl
//       "4xl/normal": "text-2xl font-normal sm:text-3xl md:text-4xl",
//       "4xl/medium": "text-2xl font-medium sm:text-3xl md:text-4xl",
//       "4xl/semibold": "text-2xl font-semibold sm:text-3xl md:text-4xl",
//       "4xl/bold": "text-2xl font-bold sm:text-3xl md:text-4xl",
//       "4xl/extrabold": "text-2xl font-extrabold sm:text-3xl md:text-4xl",

//       // 5xl
//       "5xl/normal": "text-3xl font-normal sm:text-4xl md:text-5xl",
//       "5xl/medium": "text-3xl font-medium sm:text-4xl md:text-5xl",
//       "5xl/semibold": "text-3xl font-semibold sm:text-4xl md:text-5xl",
//       "5xl/bold": "text-3xl font-bold sm:text-4xl md:text-5xl",
//       "5xl/extrabold": "text-3xl font-extrabold sm:text-4xl md:text-5xl",

//       // 6xl
//       "6xl/normal": "text-4xl font-normal sm:text-5xl md:text-6xl",
//       "6xl/medium": "text-4xl font-medium sm:text-5xl md:text-6xl",
//       "6xl/semibold": "text-4xl font-semibold sm:text-5xl md:text-6xl",
//       "6xl/bold": "text-4xl font-bold sm:text-5xl md:text-6xl",
//       "6xl/extrabold": "text-4xl font-extrabold sm:text-5xl md:text-6xl",

//       // 7xl
//       "7xl/normal": "text-5xl font-normal sm:text-6xl md:text-7xl",
//       "7xl/medium": "text-5xl font-medium sm:text-6xl md:text-7xl",
//       "7xl/semibold": "text-5xl font-semibold sm:text-6xl md:text-7xl",
//       "7xl/bold": "text-5xl font-bold sm:text-6xl md:text-7xl",
//       "7xl/extrabold": "text-5xl font-extrabold sm:text-6xl md:text-7xl",
//     },
//   },
//   defaultVariants: {
//     variant: "md/normal",
//   },
// });

// function Typography({
//   as = "p",
//   variant = "base/normal",
//   className,
//   ...props
// }: TypographyProps) {
//   const Comp = as;

//   return (
//     <Comp
//       className={cn("text-balance", typographyVariants({ variant }), className)}
//       {...props}
//     />
//   );
// }

// export { Typography, type TypographyProps, typographyVariants };
