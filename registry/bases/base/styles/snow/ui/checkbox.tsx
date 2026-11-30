"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "cn"
import { CheckIcon } from "lucide-react"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-snow-input shadow-xs transition-shadow outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-snow-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-snow-ring focus-visible:ring-3 focus-visible:ring-snow-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-snow-destructive aria-invalid:ring-3 aria-invalid:ring-snow-destructive/20 aria-invalid:aria-checked:border-snow-primary dark:bg-snow-input/30 dark:aria-invalid:border-snow-destructive/50 dark:aria-invalid:ring-snow-destructive/40 data-checked:border-snow-primary data-checked:bg-snow-primary data-checked:text-snow-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-snow-primary dark:data-checked:bg-snow-primary",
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
