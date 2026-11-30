import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-linear-md border border-linear-input bg-transparent px-3 py-2 text-base shadow-xs ring-offset-background transition-[color,box-shadow] outline-none placeholder:text-linear-muted-foreground focus-visible:ring-2 focus-visible:ring-linear-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-2 aria-invalid:ring-linear-destructive/60 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
