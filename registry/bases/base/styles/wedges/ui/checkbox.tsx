"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "cn"
import { CheckIcon } from "lucide-react"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-4.5 shrink-0 items-center justify-center rounded-wedges-md border-2 border-wedges-input shadow-xs transition-shadow outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-wedges-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-wedges-ring focus-visible:ring-3 focus-visible:ring-wedges-ring/30 disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-wedges-destructive aria-invalid:ring-3 aria-invalid:ring-wedges-destructive/20 aria-invalid:aria-checked:border-wedges-primary dark:bg-wedges-input/30 dark:aria-invalid:border-wedges-destructive/50 dark:aria-invalid:ring-wedges-destructive/30 data-checked:border-wedges-primary data-checked:bg-wedges-primary data-checked:text-wedges-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-wedges-primary dark:data-checked:bg-wedges-primary",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      >
        <CheckIcon />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
