import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-linear-md border border-linear-input bg-transparent px-3 py-2 text-base shadow-xs ring-offset-linear-background transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-linear-foreground placeholder:text-linear-muted-foreground focus-visible:ring-2 focus-visible:ring-linear-ring focus-visible:outline-none disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-2 aria-invalid:ring-linear-destructive md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Input }
