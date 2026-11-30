import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const richBadgeVariants = cva(
  "inline-flex items-center rounded-none border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none",
  {
    variants: {
      variant: {
        default:
          "border-primary/30 bg-primary/10 text-primary dark:border-primary/40 dark:bg-primary/15",
        green:
          "border-green-600/20 bg-green-50 text-green-700 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-500",
        yellow:
          "border-yellow-600/20 bg-yellow-50 text-yellow-800 dark:border-yellow-500/30 dark:bg-yellow-500/10 dark:text-yellow-500",
        red: "border-red-600/20 bg-red-50 text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-500",
        blue: "border-blue-700/20 bg-blue-50 text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-500",
        neutral:
          "border-gray-500/20 bg-gray-50 text-gray-600 dark:border-gray-500/40 dark:bg-gray-500/20 dark:text-gray-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface RichBadgeProps
  extends
    React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof richBadgeVariants> {}

function RichBadge({ className, variant, ...props }: RichBadgeProps) {
  return (
    <span
      className={cn(richBadgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { RichBadge, richBadgeVariants }
