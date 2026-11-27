import { StyleSelectorInline } from "@/components/common/style-select";

import { PaletteSelectorInline } from "./theme-palette-select";
import { ThemeToggleInline } from "./theme";
import { PreviewStyleSwitcher } from "./preview-style-switcher";
import { ExampleSelectorInline } from "./example-preview/example-selector";
import { InstallDialog } from "@/app/(www)/customize/components/install-dialog";
import { cn } from "@/lib/utils";

export function Customizer() {
  return (
    <div
      // className="glass-1 bg-foreground/5 fixed right-auto bottom-8 left-1/2 z-9 flex -translate-x-1/2 items-end gap-2 rounded-full border p-3 px-4 text-sm shadow-2xl backdrop-blur-xl hover:bottom-9"

      className={cn(
        // "glass-1 bg-foreground/5 fixed right-auto bottom-8 left-1/2 z-9 flex -translate-x-1/2 items-end gap-2 rounded-full border p-3 px-4 text-sm shadow-2xl backdrop-blur-xl",

        "fixed bottom-6 left-1/2 z-20 -translate-x-1/2",
        "flex flex-col gap-2 rounded-2xl p-2 sm:flex-row sm:items-center sm:gap-3 sm:rounded-full sm:p-2.5",
        "border",
        "dark:border-white/50",
        "bg-white/35 backdrop-saturate-150 supports-backdrop-filter:backdrop-blur-xl",
        "shadow-[0_8px_30px_rgba(0,0,0,0.08)]",
        "dark:border-white/10 dark:bg-black/35",
        "max-w-[calc(100vw-24px)]"

        // "fixed bottom-6 left-1/2 z-[999]",
        // "-translate-x-1/2",

        // // Layout
        // "flex items-center gap-2",
        // "rounded-full p-2",

        // // Glass background
        // "relative isolate",
        // "border border-white/50",
        // "bg-white/35",
        // "backdrop-blur-2xl backdrop-saturate-150",

        // // Subtle depth
        // "shadow-[0_8px_30px_rgba(0,0,0,0.08)]",
        // "ring-1 ring-black/[0.025]",

        // // Top glass reflection
        // "before:pointer-events-none before:absolute",
        // "before:inset-x-4 before:top-0 before:h-px",
        // "before:bg-gradient-to-r",
        // "before:from-transparent before:via-white/80 before:to-transparent",

        // // Interaction
        // "transition-shadow duration-300",
        // "hover:shadow-[0_10px_35px_rgba(0,0,0,0.11)]",

        // // Dark mode
        // "dark:border-white/[0.10]",
        // "dark:bg-black/35",
        // "dark:ring-white/[0.04]",
        // "dark:shadow-[0_8px_30px_rgba(0,0,0,0.25)]",

        // // Responsive
        // "max-w-[calc(100vw-24px)]"
      )}
    >
      <div className="flex w-full items-center gap-2 overflow-x-auto">
        <StyleSelectorInline />
        <PaletteSelectorInline />
        <ExampleSelectorInline />
        <PreviewStyleSwitcher />
        <ThemeToggleInline />
      </div>
      <div className="bg-border/60 my-1 h-px w-full sm:mx-1 sm:my-0 sm:h-6 sm:w-px" />
      <div className="w-full sm:w-auto">
        <InstallDialog />
      </div>
    </div>
  );
}
