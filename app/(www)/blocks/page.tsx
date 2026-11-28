import { Suspense } from "react";
import { BlocksPageClient } from "./components/blocks-page-client";

export default function BlocksPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <BlocksPageClient />
    </Suspense>
  );
}
