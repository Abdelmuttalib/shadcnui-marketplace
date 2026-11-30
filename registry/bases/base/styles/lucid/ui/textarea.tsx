import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-lucid-md border border-lucid-foreground/40 bg-transparent px-2.5 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-lucid-muted-foreground focus-visible:outline-2 focus-visible:outline-lucid-ring disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-lucid-destructive aria-invalid:ring-lucid-destructive/20 aria-invalid:outline-2 md:text-sm",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
