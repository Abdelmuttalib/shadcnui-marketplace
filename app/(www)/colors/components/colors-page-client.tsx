"use client"

import { motion } from "framer-motion"

import Footer from "@/components/landing/footer"
import { LineFieldBackground } from "@/components/landing/line-field-bg"
import { SignatureMark } from "@/components/landing/signature-mark"

import { StylesColors } from "./style-colors"
import { StylesColorsNav } from "./styles-colors-nav"

export default function ColorsPageClient() {
  return (
    <div className="relative min-h-dvh pt-14 lg:pt-0">
      <div className="relative text-foreground">
        <div className="flex flex-col lg:flex-row">
          {/* Left side — Community hero */}
          <div className="relative hidden w-full shrink-0 overflow-clip border-b border-foreground/6 px-5 sm:px-6 lg:sticky lg:top-0 lg:block lg:h-dvh lg:w-[30%] lg:border-r lg:border-b-0 lg:px-10">
            <div className="hidden lg:block">
              <LineFieldBackground />
            </div>
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative flex w-full flex-col justify-center pt-6 pb-6 md:pt-10 lg:h-full lg:pb-0"
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <h1 className="text-2xl leading-tight tracking-tight text-neutral-800 md:text-3xl xl:text-4xl dark:text-neutral-200">
                    Colors
                  </h1>

                  <div className="relative w-full py-2">
                    <StylesColorsNav />
                  </div>
                </div>
              </div>
            </motion.div>
            <div className="absolute right-6 bottom-4 left-10 z-3">
              <SignatureMark compact />
            </div>
          </div>

          {/* Right side — Stats & platforms */}
          <div className="relative no-scrollbar w-full overflow-x-hidden lg:w-[70%]">
            <div className="space-y-8 px-5 lg:p-8">
              {/* Mobile header */}
              <div className="relative -mx-5 mb-5 overflow-hidden border-b border-foreground/6 px-5 sm:-mx-6 sm:px-6 lg:hidden">
                <div className="relative space-y-2 py-16">
                  <h1 className="text-2xl leading-tight tracking-tight text-neutral-800 md:text-3xl xl:text-4xl dark:text-neutral-200">
                    Colors{" "}
                    {/* <span className="text-foreground/50">& Design Systems</span> */}
                  </h1>
                  {/* <p className="text-foreground/70 dark:text-foreground/50 text-sm leading-relaxed">
                    Explore a collection of beautifully crafted shadcn/ui
                    blocks.
                  </p> */}
                </div>
                <div className="relative w-full py-2">
                  <StylesColorsNav />
                </div>
              </div>

              <h2 className="mb-4 flex items-center gap-3 font-mono text-sm text-neutral-900 sm:mb-5 sm:text-[15px] dark:text-neutral-100">
                Colors
                <span className="h-px flex-1 bg-foreground/15" />
              </h2>
              <div className="grid gap-16">
                <StylesColors hideVariables />
              </div>
              <div className="relative w-full py-2"></div>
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
