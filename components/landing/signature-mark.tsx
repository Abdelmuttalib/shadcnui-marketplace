import Link from "next/link"

import { siteConfig } from "@/config/site-config"
import { Icons } from "@/components/icons"
import { ThemeToggleHeadless } from "@/components/theme-toggle"

export function SignatureMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-3 px-3 font-mono text-[11px] text-foreground/50 select-none md:px-4">
      {compact ? (
        <span className="text-[10px]">
          © {new Date().getFullYear()} {siteConfig.name}.
        </span>
      ) : (
        <div className="flex items-center gap-3">
          {/* <Link
            href="/community"
            className="hover:text-foreground/80 transition-colors"
          >
            Community
          </Link> */}
        </div>
      )}
      <div className="flex items-center gap-3">
        <a
          href={siteConfig.twitterUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Twitter/X"
          className="text-foreground/50 transition-colors hover:text-foreground/80"
        >
          <Icons.XIcon className="h-3.5 w-3.5" />
        </a>
        <a
          href={siteConfig.githubLink}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="text-foreground/50 transition-colors hover:text-foreground/80"
        >
          <Icons.gitHub className="h-3.5 w-3.5" />
        </a>
        <div className="flex items-center">
          <span className="mr-1 h-3 w-px bg-foreground/15" />
          <div className="-mx-2">
            <ThemeToggleHeadless />
          </div>
        </div>
      </div>
    </div>
  )
}
