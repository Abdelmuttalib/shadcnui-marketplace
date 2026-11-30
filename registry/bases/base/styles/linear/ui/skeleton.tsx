import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "animate-pulse rounded-linear-md bg-linear-muted",
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
