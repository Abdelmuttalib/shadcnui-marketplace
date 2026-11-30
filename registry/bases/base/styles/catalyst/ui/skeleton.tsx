import { cn } from "cn"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "animate-pulse rounded-catalyst-md bg-catalyst-muted",
        className
      )}
      {...props}
    />
  )
}

export { Skeleton }
