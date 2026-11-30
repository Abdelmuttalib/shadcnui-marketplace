import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "animate-pulse rounded-wedges-md bg-wedges-muted",
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
