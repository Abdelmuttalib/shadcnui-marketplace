"use client"

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox"
import { cn } from "cn"
import { DotIcon } from "lucide-react"

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer outline-offset-transparent relative flex size-4 shrink-0 items-center justify-center rounded-neon-sm border border-neon-input bg-neon-input/40 shadow-xs outline-offset-2 transition-shadow outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:outline-0 group-has-[:focus-visible]/field-label:not-data-checked:border-neon-input after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-ring focus-visible:outline-solid disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-neon-destructive aria-invalid:outline-2 aria-invalid:outline-neon-destructive aria-invalid:outline-solid aria-invalid:aria-checked:border-neon-primary data-checked:border-neon-primary data-checked:bg-neon-primary data-checked:text-neon-primary-foreground group-has-[:focus-visible]/field-label:data-checked:border-neon-primary",
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-1.5"
      >
        <DotIcon className="bg-neon-primary-foreground" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
