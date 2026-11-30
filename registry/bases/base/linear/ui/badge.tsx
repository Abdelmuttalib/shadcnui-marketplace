import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:ring-2 focus:ring-linear-ring focus:ring-offset-2 focus:outline-none",
  {
    variants: {
      variant: {
        default:
          "dark:text-linear-primary-500 dark:bg-linear-primary-500/10 border-linear-primary/10 border-transparent bg-linear-primary/15 text-linear-primary",
        secondary:
          "border-secondary border-transparent bg-linear-secondary/70 text-linear-foreground/80 dark:text-linear-foreground/80",
        destructive:
          "border-linear-destructive/10 border-transparent bg-linear-destructive/15 text-linear-destructive",
        outline: "text-linear-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
