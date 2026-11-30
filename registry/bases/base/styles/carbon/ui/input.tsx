import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-cb-md border border-transparent bg-cb-input/40 px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-cb-foreground placeholder:text-cb-muted-foreground focus-visible:border-cb-ring focus-visible:ring-1 focus-visible:ring-cb-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-cb-destructive aria-invalid:ring-1 aria-invalid:ring-cb-destructive md:text-sm",
        "border-b-cb-foreground/40",
        className
      )}
      {...props}
    />
  )
}

export { Input }
