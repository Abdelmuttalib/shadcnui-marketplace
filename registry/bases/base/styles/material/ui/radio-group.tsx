"use client"

import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"
import { cn } from "cn"

function RadioGroup({ className, ...props }: RadioGroupPrimitive.Props) {
  return (
    <RadioGroupPrimitive
      data-slot="radio-group"
      className={cn("grid w-full gap-3", className)}
      {...props}
    />
  )
}

function RadioGroupItem({ className, ...props }: RadioPrimitive.Root.Props) {
  return (
    <RadioPrimitive.Root
      data-slot="radio-group-item"
      className={cn(
        "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-material-input outline-none group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-material-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-material-ring focus-visible:ring-3 focus-visible:ring-material-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-material-destructive aria-invalid:ring-3 aria-invalid:ring-material-destructive/20 aria-invalid:aria-checked:border-material-primary dark:aria-invalid:border-material-destructive/50 dark:aria-invalid:ring-material-destructive/40 data-checked:border-material-primary data-checked:bg-material-primary data-checked:text-material-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-material-primary dark:data-checked:bg-material-primary",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex size-4 items-center justify-center"
      >
        <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-material-primary-foreground" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem }
