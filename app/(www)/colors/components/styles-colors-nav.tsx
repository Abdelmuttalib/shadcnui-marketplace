"use client"

import Link from "next/link"

import { STYLES } from "@/registry/styles"

export function StylesColorsNav() {
  return (
    <div className="flex h-fit w-full flex-wrap gap-2">
      {STYLES.map((style) => (
        <Link
          href={`#${style.name}-colors`}
          className="rounded-md border bg-accent/20 p-1.5 px-2.5 text-sm backdrop-blur-xl"
        >
          <span className="capitalize">{style.name}</span> colors
        </Link>
      ))}
    </div>
  )
}
