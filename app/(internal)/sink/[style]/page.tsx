import { notFound } from "next/navigation"

import { isSinkStyle } from "../lib/style-registry"

import "@/app/style-registry.css"

import { SinkPage } from "../components/sink-page"

export const revalidate = false
export const dynamic = "force-static"
export const dynamicParams = true

type SinkStylePageProps = {
  params: Promise<{
    style: string
  }>
}

export default async function SinkStylePage({ params }: SinkStylePageProps) {
  const { style } = await params

  if (!isSinkStyle(style)) {
    notFound()
  }

  return (
    <>
      <SinkPage style={style} />
    </>
  )
}
