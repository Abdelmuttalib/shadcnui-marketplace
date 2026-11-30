import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, FileText, Palette } from "lucide-react"

import { getAuditStyleComparisons, getAuditStyles } from "@/lib/audit-docs"
import { AuditDocument } from "@/components/audit/audit-document"

type PageProps = {
  params: Promise<{
    style: string
  }>
}

export default async function AuditStylePage({ params }: PageProps) {
  const { style } = await params

  const styles = await getAuditStyles()

  if (!styles.some((item) => item.slug === style)) {
    notFound()
  }

  const comparisons = await getAuditStyleComparisons(style)

  const title = style.charAt(0).toUpperCase() + style.slice(1)

  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-12">
      <Link
        href="/audit/styles"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        All styles
      </Link>

      <header className="mt-8 border-b border-border pb-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Palette className="size-4" />
          Style comparison
        </div>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          {title} vs Default
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
          Browse every component comparison for the {title} design style. All
          comparisons are rendered directly from your Markdown files.
        </p>

        <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
          <FileText className="size-4" />
          {comparisons.length} component comparisons
        </div>
      </header>

      {comparisons.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-border p-10 text-center">
          <p className="font-medium">No comparisons found</p>
          <p className="mt-2 text-sm text-muted-foreground">
            No vs-default Markdown files were found for this style.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-border">
          {comparisons.map((comparison, index) => (
            <article
              key={comparison.relativePath}
              id={comparison.slug}
              className="scroll-mt-24 py-10 first:pt-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    Component {index + 1} of {comparisons.length}
                  </p>

                  <h2 className="mt-2 text-xl font-semibold tracking-tight">
                    {comparison.title}
                  </h2>
                </div>

                <Link
                  href={`/audit/components/${comparison.slug}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  Open document
                </Link>
              </div>

              <div className="rounded-xl border border-border bg-card p-5 sm:p-8">
                <AuditDocument content={comparison.content} />
              </div>
            </article>
          ))}
        </div>
      )}

      <footer className="mt-10 border-t border-border py-8">
        <Link
          href="/audit/styles"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Browse other styles
        </Link>
      </footer>
    </main>
  )
}
