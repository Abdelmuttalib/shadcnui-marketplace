import type { Metadata } from "next"
import { Activity, FileSearch, Layers3 } from "lucide-react"

import { getAuditDocuments } from "@/lib/audit-docs"
import { AuditBrowser } from "@/components/audit/audit-browser"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Audit Explorer",
  description:
    "Browse component audits, compare design systems, and review implementation findings.",
}

export default async function AuditPage() {
  const documents = await getAuditDocuments()

  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
      {/* Page heading */}
      <header className="mb-9">
        <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
          <Activity className="size-4" />
          <span>Workspace</span>
          <span>/</span>
          <span className="text-foreground">Overview</span>
        </div>

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Audit Explorer
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              Explore component comparisons, inspect design differences, and
              navigate your project audit documentation from one place.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <FileSearch className="size-4" />
            <span>
              {documents.length}{" "}
              {documents.length === 1 ? "document" : "documents"}
            </span>
          </div>
        </div>
      </header>

      {/* Quick navigation */}
      <section className="mb-10 grid gap-3 sm:grid-cols-2">
        <a
          href="/audit/COMPONENT_INVENTORY"
          className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:bg-accent/50"
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
            <Layers3 className="size-5 text-foreground" />
          </div>

          <div className="min-w-0">
            <h2 className="font-medium tracking-tight group-hover:text-primary">
              Component inventory
            </h2>

            <p className="mt-1 text-sm leading-5 text-muted-foreground">
              Browse the complete component catalog and locate individual
              audits.
            </p>
          </div>
        </a>

        <a
          href="/audit/COMPONENT_COMPARISON_INDEX"
          className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:bg-accent/50"
        >
          <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
            <FileSearch className="size-5 text-foreground" />
          </div>

          <div className="min-w-0">
            <h2 className="font-medium tracking-tight group-hover:text-primary">
              Component comparisons
            </h2>

            <p className="mt-1 text-sm leading-5 text-muted-foreground">
              Find reports such as button-vs-default across Neon, Linear,
              Carbon, and other styles.
            </p>
          </div>
        </a>
      </section>

      {/* Existing document browser */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-semibold tracking-tight">
            All documentation
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Browse and search your available audit documents.
          </p>
        </div>

        <AuditBrowser documents={documents} />
      </section>
    </main>
  )
}
