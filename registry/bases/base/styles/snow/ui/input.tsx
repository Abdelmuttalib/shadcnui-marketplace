import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-snow-md border border-snow-input bg-transparent px-2.5 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-snow-foreground placeholder:text-snow-muted-foreground focus-visible:border-snow-ring focus-visible:ring-3 focus-visible:ring-snow-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-snow-destructive aria-invalid:ring-3 aria-invalid:ring-snow-destructive/20 md:text-sm dark:bg-snow-input/30 dark:aria-invalid:border-snow-destructive/50 dark:aria-invalid:ring-snow-destructive/40",
        className
      )}
      {...props}
    />
  )
}

export { Input }
