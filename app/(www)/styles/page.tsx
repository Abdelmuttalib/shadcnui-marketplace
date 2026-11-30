"use client"

import { motion } from "framer-motion"

import { ExampleSelectorInline } from "@/components/common/example-preview/example-selector"
import Footer from "@/components/landing/footer"
import { HalftoneBackground } from "@/components/landing/halftone-bg"
import { LineFieldBackground } from "@/components/landing/line-field-bg"
import { SignatureMark } from "@/components/landing/signature-mark"

import { StylesPreviews } from "./components/styles-preview-cards"

function StylesHero() {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative flex w-full flex-col justify-center pt-6 pb-6 md:pt-10 lg:h-full lg:pb-0"
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl leading-tight tracking-tight text-neutral-800 md:text-3xl xl:text-4xl dark:text-neutral-200">
            Styles
          </h1>
          {/* <p className="text-foreground/70 dark:text-foreground/50 max-w-[260px] text-sm leading-relaxed">
            Explore a collection of beautifully crafted shadcn/ui blocks.
          </p> */}
          <div className="relative w-full py-2">
            <ExampleSelectorInline />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function StylesPageClient() {
  return (
    <div className="relative min-h-dvh pt-14 lg:pt-0">
      <div className="relative text-foreground">
        <div className="flex flex-col lg:flex-row">
          {/* Left side — Community hero */}
          <div className="relative hidden w-full shrink-0 overflow-clip border-b border-foreground/6 px-5 sm:px-6 lg:sticky lg:top-0 lg:block lg:h-dvh lg:w-[30%] lg:border-r lg:border-b-0 lg:px-10">
            <div className="hidden lg:block">
              <LineFieldBackground />
            </div>
            <StylesHero />
            <div className="absolute right-6 bottom-4 left-10 z-3">
              <SignatureMark compact />
            </div>
          </div>

          {/* Right side — Stats & platforms */}
          <div className="relative no-scrollbar w-full overflow-x-hidden bg-accent/60 lg:w-[70%] dark:bg-background">
            <div className="space-y-8 px-5 lg:p-8">
              {/* Mobile header */}
              <div className="relative -mx-5 mb-5 overflow-hidden border-b border-foreground/6 px-5 sm:-mx-6 sm:px-6 lg:hidden">
                <div className="relative space-y-2 py-16">
                  <h1 className="text-2xl leading-tight tracking-tight text-neutral-800 md:text-3xl xl:text-4xl dark:text-neutral-200">
                    Styles{" "}
                  </h1>
                  {/* <p className="text-foreground/70 dark:text-foreground/50 text-sm leading-relaxed">
                    Explore a collection of beautifully crafted shadcn/ui
                    blocks.
                  </p> */}
                </div>
                <div className="relative w-full py-2">
                  <ExampleSelectorInline />
                </div>
              </div>

              <h2 className="mb-4 flex items-center gap-3 font-mono text-sm text-neutral-900 sm:mb-5 sm:text-[15px] dark:text-neutral-100">
                Styles
                <span className="h-px flex-1 bg-foreground/15" />
              </h2>

              <div className="relative w-full py-2">
                <StylesPreviews className="md:grid-cols-1 xl:grid-cols-1" />
              </div>
            </div>
            <div className="lg:hidden">
              <Footer />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
