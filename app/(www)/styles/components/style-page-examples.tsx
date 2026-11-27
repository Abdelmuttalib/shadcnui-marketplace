"use client";

import { StylePageExamplePreview } from "@/components/views/styles/style-page-example-preview";
import { pageExampleTypes } from "@/hooks/use-style-store";
import { EXAMPLES } from "@/registry/bases/base/shared/examples-registry";
import { StyleName } from "@/registry/styles";

export function StylePageExamples({ style = "carbon" }: { style?: StyleName }) {
  return (
    <>
      {EXAMPLES.map((example) => (
        <StylePageExamplePreview
          key={`${style}-style-page-example-type-${example}`}
          id={example}
          styleProp={style}
          activeExample={example as any}
          hideBadge={true}
          // className="w-[70vw] max-w-[70vw]"
        />
      ))}
    </>
  );
}
