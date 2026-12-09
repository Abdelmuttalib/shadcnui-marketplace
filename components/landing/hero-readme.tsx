"use client"

import { Suspense } from "react"
import { motion } from "framer-motion"

import { ExamplePreview } from "../common/example-preview"
import { StyleGlow } from "../ui/glow"

export function HeroReadMe() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
      // whileHover={{ y: -3 }}
      // whileTap={{ scale: 0.985 }}
      // transition={{
      //   type: "spring",
      //   stiffness: 350,
      //   damping: 25,
      // }}
      className="relative flex w-full flex-col"
    >
      <div className="relative isolate w-full overflow-x-clip">
        <StyleGlow
          variant="top"
          className="animate-appear-zoom opacity-100 delay-1000"
        />
      </div>
      <div className="z-2 no-scrollbar flex-1 overflow-x-hidden">
        <div className="p-4 py-2 sm:px-6">
          <motion.article
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="no-scrollbar flex flex-col gap-4 fade-bottom pt-2 pb-0"
          >
            {/* <div className="flex flex-col justify-between gap-6 px-px py-2 md:flex-row md:items-center">
              <div className="flex flex-wrap items-center gap-1 backdrop-blur-2xl md:inline-flex md:flex-row">
                <div className="flex md:items-center">
                  <StyleSelectorInline />
                </div>

                <div className="flex md:items-center">
                  <ExampleSelectorInline />
                </div>

                <div className="flex md:items-center">
                  <PaletteSelectorInline />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div>
                  <InstallDialog />
                </div>
              </div>
            </div> */}

            <div className="relative overflow-hidden">
              <div className="overflow-hidden" suppressHydrationWarning>
                <div className="z-20 rounded-xl glass-4 p-1 sm:p-2">
                  <Suspense fallback={null}>
                    <ExamplePreview
                      aspectRatio="2528 / 1440"
                      className="min-h-[85svh] md:min-h-0"
                    />
                  </Suspense>
                </div>
              </div>
            </div>

            {/* <div className="border-border bg-card rounded-2xl border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="" /> <div className="" />
              <h1 className="relative z-10 text-[26px] leading-[1.35] font-medium tracking-[-0.035em] text-white">
                {" "}
                ai.com is on a mission to accelerate the arrival of AGI by
                building a decentralized network of autonomous, self-improving
                AI agents that perform real-world tasks for the good of
                humanity.{" "}
              </h1>
              <h2 className="relative z-10 text-[26px] leading-[1.35] font-medium tracking-[-0.035em] text-white/55">
                {" "}
                <a
                  className="dotted-underline text-white transition-colors hover:text-white/80"
                  href="/connect"
                >
                  {" "}
                  join now{" "}
                </a>{" "}
                to claim your unique ai.com/username{" "}
              </h2>{" "}
            </div>

            <div className="liquid-glass-card group relative flex h-[550px] w-[90%] flex-col items-start justify-between overflow-hidden rounded-[28px] p-6 md:w-[438px] md:pt-[120px]">
              {" "}
              <div className="liquid-glass-reflection" />{" "}
              <div className="liquid-glass-shine" />
              <h1 className="relative z-10 text-[26px] leading-[1.35] font-medium tracking-[-0.035em] text-white">
                {" "}
                ai.com is on a mission to accelerate the arrival of AGI by
                building a decentralized network of autonomous, self-improving
                AI agents that perform real-world tasks for the good of
                humanity.{" "}
              </h1>
              <h2 className="relative z-10 text-[26px] leading-[1.35] font-medium tracking-[-0.035em] text-white/55">
                {" "}
                <a
                  className="dotted-underline text-white transition-colors hover:text-white/80"
                  href="/connect"
                >
                  {" "}
                  join now{" "}
                </a>{" "}
                to claim your unique ai.com/username{" "}
              </h2>{" "}
            </div>

            <div className="glass-card relative flex h-[550px] w-[90%] flex-col items-start justify-between overflow-hidden rounded-[28px] p-6 md:w-[438px] md:pt-[120px]">
              <h1 className="relative z-10 text-[26px] leading-normal font-medium text-white">
                ai.com is on a mission to accelerate the arrival of AGI by
                building a decentralized network of autonomous, self-improving
                AI agents that perform real-world tasks for the good of
                humanity.
              </h1>

              <h2 className="relative z-10 text-[26px] leading-normal font-medium text-white/50">
                <a className="dotted-underline" href="/connect">
                  join now
                </a>{" "}
                to claim your unique ai.com/username
              </h2>
            </div>

            <div className="card h-[550px] w-[90%] items-start justify-between! bg-[#29292980]! p-6! backdrop-blur-[32px] md:w-[438px] md:pt-[120px]">
              <h1 className="text-[26px] leading-normal font-medium text-[#FFF]">
                ai.com is on a mission to accelerate the arrival of AGI by
                building a decentralized network of autonomous, self-improving
                AI agents that perform real-world tasks for the good of
                humanity.
              </h1>
              <h2 className="text-[26px] leading-normal font-medium text-[#ffffff80]">
                <a className="dotted-underline" href="/connect">
                  join now
                </a>{" "}
                to claim your unique ai.com/username
              </h2>
            </div> */}
          </motion.article>
        </div>
      </div>
    </motion.div>
  )
}
