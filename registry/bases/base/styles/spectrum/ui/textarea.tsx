import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-spctm-md border-2 border-spctm-input/80 px-2.5 py-2 text-base shadow-xs outline-offset-2 transition-[color,box-shadow] outline-none placeholder:text-spctm-muted-foreground hover:border-spctm-input focus-visible:border-spctm-primary focus-visible:outline-2 focus-visible:outline-spctm-ring focus-visible:outline-solid disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-spctm-destructive aria-invalid:outline-2 aria-invalid:outline-spctm-destructive/20 aria-invalid:outline-solid md:text-sm dark:aria-invalid:border-spctm-destructive/50 dark:aria-invalid:outline-spctm-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
