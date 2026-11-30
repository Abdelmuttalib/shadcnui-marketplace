"use client"

import { MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"

import { cn } from "@/lib/utils"
import { useMounted } from "@/hooks/use-mounted"
import { Button, ButtonProps } from "@/components/ui/button"

export function ThemeToggle({
  className,
  variant,
}: {
  className?: string
  variant?: ButtonProps["variant"]
}) {
  const { theme, setTheme } = useTheme()

  const mounted = useMounted()

  if (!mounted) return null

  return (
    <Button
      type="button"
      size="icon-sm"
      variant={variant ?? "ghost"}
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      aria-label={
        theme === "light" ? "Switch to dark mode" : "Switch to light mode"
      }
      className={cn("text-muted-foreground sm:inline-flex", className)}
    >
      {theme === "light" ? (
        <SunIcon className="w-5" />
      ) : (
        <MoonIcon className="w-5" />
      )}
    </Button>
  )
}

const gButton = cn(
  "h-10 w-10 rounded-full text-muted-foreground sm:inline-flex",
  "group relativerounded-full",
  // "border border-white/60",
  "group relative overflow-hidden rounded-full",
  // "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:rounded-full",
  // "before:via-foreground/15 before:bg-linear-to-r before:from-transparent before:to-transparent",
  // "bg-white/55 backdrop-blur-xl backdrop-saturate-150",
  "text-sm font-medium text-foreground capitalize",
  "hover:border-white/90 hover:bg-white/80",
  "focus:ring-2 focus:ring-primary/15 focus:ring-offset-0",
  // "data-[state=open]:border-primary/20",
  // "data-[state=open]:bg-white/80",
  // "dark:border-white/[0.10]",
  // "dark:bg-white/[0.04]",
  "dark:text-foreground",
  "dark:hover:border-white/[0.16]",
  "dark:hover:bg-white/[0.08]",
  "dark:data-[state=open]:bg-white/[0.09]"
)
export function ThemeToggleInline({
  className,
  variant,
}: {
  className?: string
  variant?: ButtonProps["variant"]
}) {
  const { theme, setTheme } = useTheme()

  const mounted = useMounted()

  if (!mounted) return null

  // initial={{ opacity: 0 }}
  // animate={{ opacity: 1 }}
  // transition={{ duration: 0.4, delay: 0.3 }}

  return (
    <div className="flex gap-1 rounded-full border border-foreground/10 bg-foreground/5">
      <Button
        type="button"
        size="icon"
        variant={variant ?? "ghost"}
        onClick={() => setTheme("light")}
        aria-label={"Switch to light mode"}
        className={cn(
          gButton,
          {
            "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:rounded-full before:bg-linear-to-r before:from-transparent before:via-foreground/15 before:to-transparent":
              theme === "light",
          },
          {
            "border border-foreground/10 bg-white/55 backdrop-blur-xl backdrop-saturate-150 dark:border-background/[0.90] dark:bg-white/[0.04]":
              theme === "light",
          },
          className
        )}
      >
        <SunIcon className="w-5" />
      </Button>

      <Button
        type="button"
        size="icon"
        variant={variant ?? "ghost"}
        onClick={() => setTheme("dark")}
        aria-label={"Switch to dark mode"}
        className={cn(
          gButton,
          {
            "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:rounded-full before:bg-linear-to-r before:from-transparent before:via-foreground/15 before:to-transparent":
              theme === "dark",
          },
          {
            "border border-white/60 bg-white/55 backdrop-blur-xl backdrop-saturate-150 dark:border-white/[0.10] dark:bg-white/[0.04]":
              theme === "dark",
          },
          className
        )}
      >
        <MoonIcon className="w-5" />
      </Button>
    </div>
  )
}
