import { Suspense } from "react";
import ColorsPageClient from "./components/colors-page-client";

export default function ColorsPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <ColorsPageClient />
    </Suspense>
  );
}
