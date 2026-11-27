import { ExamplePreview } from "./common/example-preview";

export function PreviewSurface() {
  return (
    <div className="h-full w-full">
      <ExamplePreview aspectRatio="2528 / 1440" rounded={false} />
    </div>
  );
}
