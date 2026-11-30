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
        "group/radio-group-item peer relative flex aspect-square size-4 shrink-0 rounded-full border border-snow-input outline-none group-has-[:focus-visible]/field-label:ring-0 group-has-[:focus-visible]/field-label:not-data-checked:border-snow-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-snow-ring focus-visible:ring-3 focus-visible:ring-snow-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-snow-destructive aria-invalid:ring-3 aria-invalid:ring-snow-destructive/20 aria-invalid:aria-checked:border-snow-primary dark:bg-snow-input/30 dark:aria-invalid:border-snow-destructive/50 dark:aria-invalid:ring-snow-destructive/40 data-checked:border-snow-primary data-checked:bg-snow-primary data-checked:text-snow-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-snow-primary dark:data-checked:bg-snow-primary",
        className
      )}
      {...props}
    >
      <RadioPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="flex size-4 items-center justify-center"
      >
        <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-snow-primary-foreground" />
      </RadioPrimitive.Indicator>
    </RadioPrimitive.Root>
  )
}

export { RadioGroup, RadioGroupItem }
