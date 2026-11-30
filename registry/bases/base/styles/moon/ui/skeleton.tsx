import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-moon-md bg-moon-muted", className)}
      {...props}
    />
  )
}

export { Skeleton }
