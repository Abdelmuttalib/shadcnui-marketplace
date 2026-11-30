import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "outline-offset-transparent flex field-sizing-content min-h-16 w-full rounded-catalyst-md border border-catalyst-input bg-transparent px-3 py-2 text-base shadow-xs outline-offset-1 transition-[color,box-shadow] outline-none placeholder:text-catalyst-muted-foreground focus-visible:outline-2 focus-visible:outline-catalyst-ring focus-visible:outline-solid disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-catalyst-destructive aria-invalid:outline-2 aria-invalid:outline-catalyst-destructive/20 aria-invalid:outline-solid md:text-sm dark:bg-catalyst-input/50 dark:aria-invalid:border-catalyst-destructive/50 dark:aria-invalid:outline-catalyst-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
