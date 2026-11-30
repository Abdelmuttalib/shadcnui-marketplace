import { ExampleName } from "@/registry/bases/base/shared/example-renderer";
import { EXAMPLES } from "@/registry/bases/base/shared/examples-registry";

export function isExampleName(value: string): value is ExampleName {
  return EXAMPLES.includes(value as ExampleName);
}
