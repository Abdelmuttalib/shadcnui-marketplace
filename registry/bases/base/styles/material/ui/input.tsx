import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-material-md border-2 border-transparent bg-material-input/60 px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-8 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-material-foreground placeholder:text-material-muted-foreground focus-visible:border-material-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-material-destructive md:text-sm dark:aria-invalid:border-material-destructive/50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
