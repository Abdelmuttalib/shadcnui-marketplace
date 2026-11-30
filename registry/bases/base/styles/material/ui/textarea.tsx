import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-material-md border border-material-input bg-transparent px-2.5 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-material-muted-foreground focus-visible:border-material-ring focus-visible:ring-3 focus-visible:ring-material-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-material-destructive aria-invalid:ring-3 aria-invalid:ring-material-destructive/20 md:text-sm dark:aria-invalid:border-material-destructive/50 dark:aria-invalid:ring-material-destructive/40",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
