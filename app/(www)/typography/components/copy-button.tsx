"use client"

import * as React from "react"
import copy from "copy-to-clipboard"
import { CheckIcon, CopyIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = React.useState(false)

  function onCopyCode() {
    copy(code.trim())
    // copy(typeof code === "string" ? code.trim() : "");
    setCopied(true)
    setTimeout(() => setCopied(false), 2000) // Reset after 2 seconds
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onCopyCode}
      className="absolute top-2 right-8 z-50 bg-card text-xs transition-transform duration-300 ease-in-out sm:right-12 dark:bg-card [&_svg]:size-3 [&_svg]:transition-transform"
    >
      {copied ? (
        <CheckIcon className="size-3" />
      ) : (
        <CopyIcon className="size-3" />
      )}{" "}
      {copied ? "Copied" : "Copy"}
    </Button>
  )
}
