import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-snow-md border border-snow-input bg-transparent px-2.5 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-snow-muted-foreground focus-visible:border-snow-ring focus-visible:ring-3 focus-visible:ring-snow-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-snow-destructive aria-invalid:ring-3 aria-invalid:ring-snow-destructive/20 md:text-sm dark:bg-snow-input/30 dark:aria-invalid:border-snow-destructive/50 dark:aria-invalid:ring-snow-destructive/40",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
