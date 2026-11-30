import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-cb-md border border-transparent bg-cb-input/40 px-3 py-2 text-base shadow-xs ring-offset-cb-background transition-[color,box-shadow] outline-none placeholder:text-cb-muted-foreground focus-visible:border-cb-ring focus-visible:ring-1 focus-visible:ring-cb-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-cb-destructive aria-invalid:ring-1 aria-invalid:ring-cb-destructive md:text-sm",
        "border-b-cb-foreground/40",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
