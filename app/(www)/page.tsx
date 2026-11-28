import { HeroReadMe } from "@/components/landing/hero-readme";
import { HeroTitle } from "@/components/landing/hero-title";
import { SignatureMark } from "@/components/landing/signature-mark";
import { siteConfig } from "@/config/site-config";
import { cn } from "@/lib/utils";

export default async function HomePage() {
  return (
    <div id="hero" className="relative pt-[45px] lg:pt-0">
      <div className="text-foreground relative isolate" data-v="1">
        {/* <div className="pointer-events-none absolute inset-0 z-1 flex h-full min-h-screen w-full">
          {[...Array.from({ length: 30 })].map((s, idx) => {
            const d = idx;
            return (
              <div className="bg-background/7 h-full w-full border-s border-white/[0.07] backdrop-blur-3xl"></div>
            );
          })}
        </div> */}

        {/* <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div> */}

        <div className="z-2 mx-auto flex flex-col">
          {/* Left side — Hero title */}
          <div className="w-full px-5 sm:px-6">
            <HeroTitle />
            {/* <div className="absolute right-5 bottom-4 left-5 z-3 hidden lg:right-3 lg:left-7 lg:block">
              <SignatureMark compact />
            </div> */}
          </div>

          {/* Right side — Sign in */}
          <div className="w-full">
            <div className="flex items-start justify-center">
              <HeroReadMe />
            </div>
          </div>

          <div className="mt-10 pb-30">
            {" "}
            <div className="relative space-y-6">
              <div className="flex items-center justify-center gap-2">
                <a
                  href={siteConfig.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "flex flex-row rounded-full p-2 sm:items-center sm:px-3",
                    "border",
                    "dark:border-white/50",
                    "bg-white/35 backdrop-saturate-150 supports-backdrop-filter:backdrop-blur-xl",
                    "shadow-[0_8px_30px_rgba(0,0,0,0.08)]",
                    "dark:border-white/10 dark:bg-black/35",
                    "max-w-[calc(100vw-24px)]",

                    "hover:bg-foreground/4 text-foreground/50 dark:text-foreground/50 flex items-center gap-1.5 px-3 transition-colors",

                    "before:pointer-events-none before:absolute",
                    "before:inset-x-4 before:top-0 before:h-px",
                    "before:bg-linear-to-r",
                    "before:from-transparent before:via-white/20 before:to-transparent hover:before:via-white/40"

                    // "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px",
                    // "before:via-foreground/15 before:bg-linear-to-r before:from-transparent before:to-transparent",
                    // "bg-white/55 backdrop-blur-xl backdrop-saturate-150"
                  )}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="11"
                    height="11"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="size-[11px] -translate-y-px"
                  >
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  <span className="font-mono text-xs">2 stars</span>
                </a>
              </div>

              <div className="text-muted-foreground w-full px-1 text-center font-mono text-xs leading-loose sm:text-sm">
                Built by{" "}
                <a
                  href={siteConfig.links.creator.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:decoration-foreground hover:text-foreground decoration-foreground/40 font-medium underline underline-offset-4"
                >
                  Abdelmuttalib
                </a>{" "}
                . The source code is available on{" "}
                <a
                  href={siteConfig.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground hover:decoration-foreground decoration-foreground/40 font-medium underline underline-offset-4"
                >
                  GitHub
                </a>
                .
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

{
  /* <div data-variant="panel" className="color-tiles isolate overflow-hidden bg-background color-tiles-landing pointer-events-none absolute inset-x-0 top-0 h-full max-h-[1040px]" style="--tiles-l1: #a57f59; --tiles-l2: #9a826d; --tiles-r1: #a3805b; --tiles-r2: #9c8269;" aria-hidden="true"><div aria-hidden="true" className="color-tiles-glow pointer-events-none absolute inset-0 -z-10"></div><div aria-hidden="true" className="color-tiles-bars pointer-events-none absolute inset-0 -z-10 flex"><div data-side="left" className="flex flex-1"><div className="color-tiles-bar flex-1" style="opacity:1"></div><div className="color-tiles-bar flex-1" style="opacity:0.9"></div><div className="color-tiles-bar flex-1" style="opacity:0.8"></div><div className="color-tiles-bar flex-1" style="opacity:0.7000000000000001"></div><div className="color-tiles-bar flex-1" style="opacity:0.6000000000000001"></div><div className="color-tiles-bar flex-1" style="opacity:0.5"></div><div className="color-tiles-bar flex-1" style="opacity:0.40000000000000013"></div><div className="color-tiles-bar flex-1" style="opacity:0.30000000000000004"></div></div><div data-side="right" className="flex flex-1 flex-row-reverse"><div className="color-tiles-bar flex-1" style="opacity:1"></div><div className="color-tiles-bar flex-1" style="opacity:0.9"></div><div className="color-tiles-bar flex-1" style="opacity:0.8"></div><div className="color-tiles-bar flex-1" style="opacity:0.7000000000000001"></div><div className="color-tiles-bar flex-1" style="opacity:0.6000000000000001"></div><div className="color-tiles-bar flex-1" style="opacity:0.5"></div><div className="color-tiles-bar flex-1" style="opacity:0.40000000000000013"></div><div className="color-tiles-bar flex-1" style="opacity:0.30000000000000004"></div></div></div></div> */
}
