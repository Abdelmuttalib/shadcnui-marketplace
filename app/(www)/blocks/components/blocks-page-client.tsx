"use client"

import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"
import { LineFieldBackground } from "@/components/landing/line-field-bg"

import { blocksData } from "./data"

export function BlocksPageClient() {
  return (
    <div className="relative min-h-dvh pt-14 lg:pt-0">
      <div className="relative text-foreground">
        <div className="flex flex-col lg:flex-row">
          {/* Left side — Community hero */}
          <div className="relative hidden w-full shrink-0 overflow-clip border-b border-foreground/6 px-5 sm:px-6 lg:sticky lg:top-0 lg:block lg:h-dvh lg:w-[30%] lg:border-r lg:border-b-0 lg:px-10">
            <div className="hidden lg:block">
              <LineFieldBackground />
            </div>
            <div className="relative flex w-full flex-col justify-center pt-6 pb-6 md:pt-10 lg:h-full lg:pb-0">
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5">
                    {/* <UsersIcon className="text-foreground/60 h-4 w-4" /> */}
                    <span className="text-sm text-foreground/60">Blocks</span>
                  </div>
                  <h1 className="text-2xl leading-tight tracking-tight text-neutral-800 md:text-3xl xl:text-4xl dark:text-neutral-200">
                    Block
                    <br />
                    <span className="text-foreground/50">Collection.</span>
                  </h1>
                  <p className="max-w-[260px] text-sm leading-relaxed text-foreground/70 dark:text-foreground/50">
                    Explore a collection of beautifully crafted shadcn/ui
                    blocks.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side — Stats & platforms */}
          <div className="relative no-scrollbar w-full overflow-x-hidden lg:w-[70%]">
            <div className="space-y-8 px-5 lg:p-8">
              {/* Mobile header */}
              <div className="relative -mx-5 mb-5 overflow-hidden border-b border-foreground/6 px-5 sm:-mx-6 sm:px-6 lg:hidden">
                <div className="relative space-y-2 py-16">
                  <h1 className="text-2xl leading-tight tracking-tight text-neutral-800 md:text-3xl xl:text-4xl dark:text-neutral-200">
                    Block{" "}
                    <span className="text-foreground/50">Collection.</span>
                  </h1>
                  <p className="text-sm leading-relaxed text-foreground/70 dark:text-foreground/50">
                    Explore a collection of beautifully crafted shadcn/ui
                    blocks.
                  </p>
                </div>
              </div>

              <h2 className="mb-4 flex items-center gap-3 font-mono text-sm text-neutral-900 sm:mb-5 sm:text-[15px] dark:text-neutral-100">
                Blocks
                <span className="h-px flex-1 bg-foreground/15" />
              </h2>

              {blocksData.length > 0 ? (
                <div className="relative mb-2 grid grid-cols-1 overflow-hidden border border-foreground/8 md:grid-cols-2 2xl:grid-cols-3">
                  {blocksData?.map((block, i) => (
                    <>
                      <Link
                        key={block.name}
                        href={"href" in block ? block.href : "#"}
                        className="contents"
                      >
                        <div
                          className={cn(
                            "group/card relative h-full min-h-[100px] border-foreground/8 p-4 transition-all duration-200 hover:z-10 hover:bg-foreground/2 hover:shadow-[inset_0_1px_0_0_rgba(128,128,128,0.1)] lg:p-5",
                            // Bottom border: all except last; 3-col last row starts at 6
                            i < 8 && "border-b",
                            i >= 6 && "md:border-b-0",
                            // Right border: none on mobile
                            // 2-col: left column (even indices) gets right border
                            i % 2 === 0 && i < 8 && "sm:border-r",
                            // 3-col: remove right border on 3rd column, add on odd indices that need it
                            i % 3 === 2 && "md:border-r-0",
                            i % 2 !== 0 && i % 3 !== 2 && "md:border-r"
                          )}
                        >
                          {/* Arrow icon — top right, visible on hover */}
                          <span className="absolute top-3 right-3 -translate-y-0.5 opacity-0 transition-all duration-200 group-hover/card:translate-y-0 group-hover/card:opacity-100 lg:top-4 lg:right-4">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="text-foreground/40 dark:text-foreground/50"
                            >
                              <line x1="7" y1="17" x2="17" y2="7" />
                              <polyline points="7 7 17 7 17 17" />
                            </svg>
                          </span>
                          <div className="mb-1 space-y-1">
                            <div className="text-[13px] font-medium text-foreground/80 capitalize transition-colors duration-200 dark:text-neutral-100">
                              {block.name}
                            </div>
                            <div className="font-mono text-[12px] tracking-wider text-foreground/45 transition-colors duration-200 group-hover/card:text-foreground/60 dark:text-foreground/30 dark:group-hover/card:text-foreground/40">
                              {block.count}{" "}
                              {block.count > 1 ? `Blocks` : `Block`}
                              {/* {String(i + 1).padStart(2, "0")} */}
                            </div>
                          </div>

                          <div className="mt-4 flex items-center gap-1 bg-foreground/1.5">
                            <Image
                              src={`${block.image}-light.png`}
                              width={1919 / 2}
                              height={963 / 2}
                              quality={100}
                              alt={block.name}
                              className="block border shadow-foreground/5 dark:hidden"
                            />
                            <Image
                              src={`${block.image}-dark.png`}
                              width={1919 / 2}
                              height={963 / 2}
                              quality={100}
                              alt={block.name}
                              className="hidden border shadow-foreground/5 dark:block"
                            />
                          </div>
                        </div>
                      </Link>

                      {/* + marks at grid intersections */}
                      <span className="absolute top-1/3 left-1/3 z-10 -mt-[1px] -ml-[.5px] hidden -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] text-foreground/35 select-none md:block dark:text-foreground/20">
                        +
                      </span>
                      <span className="absolute top-1/3 left-2/3 z-10 -mt-[1px] -ml-[.5px] hidden -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] text-foreground/35 select-none md:block dark:text-foreground/20">
                        +
                      </span>
                      <span className="absolute top-2/3 left-1/3 z-10 -mt-[1px] -ml-[.5px] hidden -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] text-foreground/35 select-none md:block dark:text-foreground/20">
                        +
                      </span>
                      <span className="absolute top-2/3 left-2/3 z-10 -mt-[1px] -ml-[.5px] hidden -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] text-foreground/35 select-none md:block dark:text-foreground/20">
                        +
                      </span>
                    </>
                  ))}
                </div>
              ) : (
                <div className="flex h-6 w-fit items-center gap-1 border border-foreground/6 bg-foreground/1.5 px-2.5 font-mono text-xs text-muted-foreground">
                  <p>0 Categories found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
