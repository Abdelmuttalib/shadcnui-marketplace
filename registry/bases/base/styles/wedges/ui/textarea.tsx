import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-wedges-md border border-wedges-input bg-wedges-input/30 px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-wedges-muted-foreground focus-visible:border-wedges-ring focus-visible:ring-3 focus-visible:ring-wedges-ring/30 disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-wedges-destructive aria-invalid:ring-3 aria-invalid:ring-wedges-destructive/20 md:text-sm dark:aria-invalid:border-wedges-destructive/50 dark:aria-invalid:ring-wedges-destructive/30",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
