import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-8.5 w-full min-w-0 rounded-spctm-md border-2 border-spctm-input/80 px-2.5 py-1 text-base shadow-xs outline-offset-2 transition-[color,box-shadow] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-spctm-foreground placeholder:text-spctm-muted-foreground hover:border-spctm-input focus-visible:border-spctm-primary focus-visible:outline-2 focus-visible:outline-spctm-ring focus-visible:outline-solid disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-spctm-destructive aria-invalid:outline-2 aria-invalid:outline-spctm-destructive/20 aria-invalid:outline-solid md:text-sm dark:aria-invalid:border-spctm-destructive/50 dark:aria-invalid:outline-spctm-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
