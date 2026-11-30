import { notFound } from "next/navigation"

import { getAuditDocument } from "@/lib/audit-studio"
import { MarkdownViewer } from "@/components/audit-studio/markdown-viewer"

type PageProps = {
  params: Promise<{
    slug: string[]
  }>
}

export default async function AuditDocumentPage({ params }: PageProps) {
  const { slug } = await params

  const document = await getAuditDocument(slug)

  if (!document) {
    notFound()
  }

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-6 py-12 lg:px-12">
      <nav className="mb-8 text-sm text-muted-foreground">
        <a
          href="/audit-studio"
          className="transition-colors hover:text-foreground"
        >
          Audit Studio
        </a>

        <span className="mx-2">/</span>

        <span>{document.title}</span>
      </nav>

      <MarkdownViewer content={document.content} />
    </main>
  )
}
