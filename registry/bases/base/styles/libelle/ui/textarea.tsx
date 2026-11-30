import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-16 w-full rounded-libelle-md border-b border-libelle-input border-b-libelle-primary bg-libelle-input/50 px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none placeholder:text-libelle-muted-foreground focus-visible:border-libelle-ring focus-visible:ring-3 focus-visible:ring-libelle-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-libelle-destructive aria-invalid:ring-3 aria-invalid:ring-libelle-destructive/20 md:text-base dark:aria-invalid:border-libelle-destructive/50 dark:aria-invalid:ring-libelle-destructive/40",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
