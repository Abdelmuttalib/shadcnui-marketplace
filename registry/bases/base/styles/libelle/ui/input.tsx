import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-10 w-full min-w-0 rounded-libelle-md border-b border-libelle-input border-b-libelle-primary bg-libelle-input/50 px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-8 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-libelle-foreground placeholder:text-libelle-muted-foreground focus-visible:border-libelle-ring focus-visible:ring-3 focus-visible:ring-libelle-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-libelle-destructive aria-invalid:ring-3 aria-invalid:ring-libelle-destructive/20 md:text-base dark:aria-invalid:border-libelle-destructive/50 dark:aria-invalid:ring-libelle-destructive/40",
        className
      )}
      {...props}
    />
  )
}

export { Input }
