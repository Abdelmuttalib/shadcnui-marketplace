"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { ShuffleIcon } from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import { getRandomStyleName } from "@/lib/services/presets"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { StyleName } from "@/registry/styles"

type ButtonProps = React.ComponentProps<typeof Button>

type Props = Omit<ButtonProps, "onClick" | "disabled" | "children"> & {
  children?: React.ReactNode
  iconSize?: number
  hideIcon?: boolean
}

export function pickRandomStyleNameAction(
  input: { exclude?: string } = {}
): StyleName | null {
  return getRandomStyleName({ exclude: input.exclude })
}

export function RandomPresetButton({
  children = "Random preset",
  className,
  iconSize = 14,
  hideIcon = false,
  ...props
}: Props) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const go = () => {
    startTransition(() => {
      const styleName = pickRandomStyleNameAction({
        exclude: undefined,
      })
      if (styleName) router.push(`/customize/${styleName}`)
    })
  }

  return (
    <Button
      {...props}
      onClick={go}
      disabled={isPending}
      className={cn(isPending && "opacity-70", className)}
    >
      {!hideIcon ? (
        <HugeiconsIcon
          icon={ShuffleIcon}
          size={iconSize}
          strokeWidth={1.5}
          className={cn(isPending && "animate-spin")}
        />
      ) : null}
      {children}
    </Button>
  )
}
