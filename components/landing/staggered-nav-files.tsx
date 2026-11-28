"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  setMobileNavigationView,
  useMobileNavigationView,
} from "@/lib/mobile-navigation";
import { cn } from "@/lib/utils";
import { Icons } from "../icons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import LogoContextMenu from "./logo-context-menu";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu02Icon, Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import { useTheme } from "next-themes";
import { siteConfig } from "@/config/site-config";

interface NavFileItem {
  name: string;
  href: string;
  path?: string;
  external?: boolean;
}

const navFiles: NavFileItem[] = [
  { name: "home", href: "/" },
  { name: "styles", href: "/styles" },
  { name: "colors", href: "/colors" },
];

interface MobileMenuSection {
  name: string;
  href?: string;
  children?: NavFileItem[];
}

const mobileMenuSections: MobileMenuSection[] = [
  { name: "blocks", href: "/blocks" },
];

/* -------------------------------------------------------------------------- */
/*                                Glass styles                               */
/* -------------------------------------------------------------------------- */

/**
 * Uses shadcn semantic tokens instead of hardcoded white backgrounds.
 *
 * This keeps the glass effect consistent in both light and dark themes.
 */
const glassIsland = cn(
  "",
  "px-3 md:px-4 lg:pe-0",
  // "glass-4",
  "dark:bg-white/[0.04]",
  "",
  "",
  //   "dark:shadow-[0_2px_12px_-4px_rgba(0,0,0,0.2)]",
  //   "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px",
  //   "before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent"
  "bg-background/80 backdrop-blur-sm",
  "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px",
  "before:bg-gradient-to-r before:from-transparent before:via-foreground/15 before:to-transparent",
  "dark:before:via-foreground/20",

  // "border-b",
  // "border-border/50 dark:border-white/50",
  // "dark:border-white/[0.10]",

  "bg-white/35 backdrop-saturate-150 supports-backdrop-filter:backdrop-blur-xl",
  // "shadow-[0_8px_30px_rgba(0,0,0,0.08)]",
  "dark:border-white/10 dark:bg-black/35",

  "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px",
  "before:via-foreground/15 before:bg-linear-to-r before:from-transparent before:to-transparent"
);

const glassButton = cn(
  "group relative flex items-center justify-center",
  "px-4",
  // "rounded-full",
  "text-sm capitalize",
  "text-muted-foreground",
  "transition-all duration-200",
  "hover:bg-accent/40 hover:text-accent-foreground",
  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
  "active:bg-accent/80"
);

const activeGlassButton = cn(
  "text-foreground font-medium",

  "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-1",
  "before:bg-gradient-to-r before:from-transparent before:via-foreground/15 before:to-transparent"

  // "border-b border-foreground/20",
  // "dark:border-foreground/25"

  // "border-primary/20 bg-primary/[0.08] text-foreground dark:border-primary/25"
);

// const glassIsland = cn(
//   "relative isolate",
//   "border border-white/20",
//   "bg-white/[0.12] backdrop-blur-xl",
//   "shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)]",
//   "dark:border-white/[0.12]",
//   "dark:bg-white/[0.045]",
//   "dark:shadow-[0_2px_12px_-4px_rgba(0,0,0,0.2)]",
//   "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px",
//   "before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent"
// );

// const glassButton = cn(
//   "group relative flex h-10 items-center justify-center",
//   "rounded-none border border-transparent",
//   "px-3.5 text-[13px] font-medium capitalize",
//   "text-foreground/80",
//   "transition-all duration-200",
//   "hover:border-primary/30 hover:bg-white/[0.18] hover:text-foreground",
//   "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary/20",
//   "dark:hover:border-primary/25 dark:hover:bg-white/[0.08]"
// );

/* -------------------------------------------------------------------------- */
/*                              Navigation                                   */
/* -------------------------------------------------------------------------- */

export function StaggeredNavFiles() {
  const pathname = usePathname() || "/";
  const mobileNavigationView = useMobileNavigationView();

  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const isActive = (href: string) => pathname === href;

  const isActivePrefix = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  /* ------------------------------------------------------------------------ */
  /*                              Mobile behavior                             */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    setMobileNavigationView("closed");
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow =
      mobileNavigationView === "closed" ? "" : "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileNavigationView("closed");
      }
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileNavigationView]);

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)");

    const handler = () => {
      if (mql.matches) {
        setMobileNavigationView("closed");
      }
    };

    mql.addEventListener("change", handler);

    return () => mql.removeEventListener("change", handler);
  }, []);

  return (
    <>
      {/* ================================================================== */}
      {/*                         DESKTOP NAVIGATION                         */}
      {/* ================================================================== */}

      <div
        className={cn(
          "pointer-events-none sticky top-0 right-0 left-0 z-100 hidden items-center justify-between px-4 lg:flex",
          "h-10",
          glassIsland
        )}
      >
        {/* ---------------------------------------------------------------- */}
        {/*                         Logo island                              */}
        {/* ---------------------------------------------------------------- */}

        <motion.div
          initial={{ opacity: 0, x: -16, y: -6 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className={cn("pointer-events-auto flex items-center")}
        >
          <Link
            href="/"
            className="flex h-full items-center gap-2.5 transition-opacity hover:opacity-75"
            aria-label="shadcn marketplace"
          >
            <LogoContextMenu
              logo={<Icons.shadcnMarketplaceWordmark className="h-auto w-8" />}
            />
          </Link>
        </motion.div>

        {/* ---------------------------------------------------------------- */}
        {/*                       Right navigation                           */}
        {/* ---------------------------------------------------------------- */}

        <motion.div
          initial={{ opacity: 0, x: 16, y: -6 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{
            duration: 0.3,
            delay: 0.05,
            ease: "easeOut",
          }}
          className="pointer-events-auto flex h-10 items-center gap-2"
        >
          {/* Navigation links island */}
          <nav
            aria-label="Main navigation"
            className={cn("flex h-full items-center")}
          >
            {/* README and STYLES */}

            {navFiles.map((item, index) => {
              const active = isActive(item.path || item.href);

              return (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.2,
                    delay: 0.1 + index * 0.04,
                  }}
                  className="h-full"
                >
                  <Link
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noreferrer" : undefined}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      glassButton,
                      "h-full",
                      active && activeGlassButton
                    )}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              );
            })}

            {/* Blocks */}

            <Link
              href="/blocks"
              aria-current={isActivePrefix("/blocks") ? "page" : undefined}
              className={cn(
                glassButton,
                "h-full",
                isActivePrefix("/blocks") && activeGlassButton
              )}
            >
              blocks
            </Link>

            {/* Divider */}

            <div className="bg-border mx-1 h-5 w-px" />

            {/* Theme toggle */}

            <button
              type="button"
              aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className={cn(
                "flex h-full w-11 items-center justify-center",
                "text-muted-foreground",
                "transition-all duration-200",
                "hover:bg-accent hover:text-accent-foreground",
                "focus-visible:ring-ring focus-visible:ring-1 focus-visible:outline-none"
              )}
            >
              <HugeiconsIcon
                icon={isDark ? Sun03Icon : Moon02Icon}
                size={18}
                strokeWidth={1.7}
              />
            </button>

            {/* GitHub */}
            <a
              href={siteConfig.githubLink}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className={cn(
                "flex h-full w-11 items-center justify-center",
                "text-muted-foreground",
                "transition-all duration-200",
                "hover:bg-accent hover:text-accent-foreground",
                "focus-visible:ring-ring focus-visible:ring-1 focus-visible:outline-none"
              )}
            >
              <Icons.gitHub className="size-4" />
            </a>

            {/* X / Twitter */}
            <a
              href={siteConfig.twitterUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="X / Twitter"
              className={cn(
                "flex h-full w-11 items-center justify-center",
                "text-muted-foreground",
                "transition-all duration-200",
                "hover:bg-accent hover:text-accent-foreground",
                "focus-visible:ring-ring focus-visible:ring-1 focus-visible:outline-none"
              )}
            >
              <Icons.xtwitter className="size-3.5" />
            </a>
          </nav>

          {/* Customize island */}
          <Link
            href="/customize"
            className={cn(
              "group flex h-10 items-center gap-2 px-4",
              "text-foreground text-[12px] font-medium",
              "transition-all duration-200",
              "hover:border-primary/30 hover:bg-accent",
              "focus-visible:ring-ring focus-visible:ring-1 focus-visible:outline-none",
              isActivePrefix("/customize") && activeGlassButton
            )}
          >
            <span className="font-mono tracking-wider uppercase">
              Customize UI
            </span>

            <svg
              className="text-muted-foreground group-hover:text-foreground size-2.5 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              viewBox="0 0 10 10"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M1 9L9 1M9 1H3M9 1V7"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
          </Link>
        </motion.div>
      </div>

      {/* ================================================================== */}
      {/*                           MOBILE HEADER                            */}
      {/* ================================================================== */}

      {/*
        IMPORTANT:
        This header is intentionally unconditional.
        It must appear on the homepage (/) as well as every other route.
      */}

      <motion.header
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className={cn(
          "fixed top-0 right-0 left-0 z-101",
          "flex h-(--landing-topbar-height) items-center justify-between",
          "border-border border-b",
          "bg-background/95 backdrop-blur-xl",
          "shadow-foreground/3 shadow-sm",
          "lg:hidden"
        )}
      >
        {/* Logo */}

        <Link
          href="/"
          aria-label="Home"
          className="flex h-full items-center gap-1 px-4"
        >
          <Icons.shadcnMarketplaceWordmark className="h-auto w-7" />
        </Link>

        {/* Mobile actions */}

        <div className="flex items-center gap-2 pr-3">
          {/* Theme toggle */}

          <div
            className={cn(
              "flex size-9 items-center justify-center",
              "[&_button]:text-muted-foreground"
            )}
          >
            <ThemeToggle className="size-full" />
          </div>

          {/* Menu trigger */}

          <button
            type="button"
            data-mobile-navigation-trigger=""
            aria-expanded={mobileNavigationView !== "closed"}
            aria-label={
              mobileNavigationView === "closed" ? "Open menu" : "Close menu"
            }
            onClick={() => {
              setMobileNavigationView(
                mobileNavigationView === "closed" ? "site" : "closed"
              );
            }}
            className={cn(
              "flex size-9 items-center justify-center",
              "rounded-md",
              "text-foreground",
              "hover:bg-accent hover:text-accent-foreground",
              "focus-visible:ring-ring focus-visible:ring-1 focus-visible:outline-none"
            )}
          >
            {mobileNavigationView !== "closed" ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fill="currentColor"
                  d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z"
                />
              </svg>
            ) : (
              <HugeiconsIcon icon={Menu02Icon} size={18} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </motion.header>

      {/* ================================================================== */}
      {/*                       MOBILE NAVIGATION                            */}
      {/* ================================================================== */}

      <AnimatePresence>
        {mobileNavigationView === "site" && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
            }}
            className={cn(
              "pointer-events-auto fixed inset-0 z-100",
              "w-full",
              "bg-background/95 backdrop-blur-2xl",
              "lg:hidden"
            )}
          >
            <div className="flex h-full flex-col pt-(--landing-topbar-height)">
              {/* Navigation content */}

              <div className="min-h-0 flex-1 overflow-y-auto">
                {/* Back to docs */}

                {/* Main navigation links */}

                {navFiles.map((item) => {
                  const active = isActive(item.path || item.href);

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileNavigationView("closed")}
                      className={cn(
                        "flex items-center gap-2.5",
                        "border-border border-b",
                        "px-5 py-4",
                        "font-mono text-sm tracking-wider uppercase",
                        "transition-colors duration-200",
                        active
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      )}
                    >
                      {item.name}
                    </Link>
                  );
                })}

                {/* Blocks */}

                <Link
                  href="/blocks"
                  onClick={() => setMobileNavigationView("closed")}
                  className={cn(
                    "flex items-center gap-2.5",
                    "border-border border-b",
                    "px-5 py-4",
                    "font-mono text-sm tracking-wider uppercase",
                    "transition-colors duration-200",
                    isActivePrefix("/blocks")
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )}
                >
                  blocks
                </Link>

                {/* Additional menu sections */}

                {/* <Accordion
                  defaultValue={mobileMenuSections
                    .filter((section) =>
                      section.children?.some((item) =>
                        isActivePrefix(item.path || item.href)
                      )
                    )
                    .map((section) => section.name)}
                  className="w-full"
                >
                  {mobileMenuSections.map((section) => (
                    <AccordionItem
                      key={section.name}
                      value={section.name}
                      className="border-border"
                    >
                      {section.children ? (
                        <>
                          <AccordionTrigger
                            className={cn(
                              "px-5 py-4",
                              "font-mono text-sm tracking-wider uppercase",
                              "text-muted-foreground",
                              "hover:text-foreground hover:no-underline"
                            )}
                          >
                            {section.name}
                          </AccordionTrigger>

                          <AccordionContent className="pb-0">
                            {section.children.map((item) => {
                              const active = isActivePrefix(
                                item.path || item.href
                              );

                              return (
                                <Link
                                  key={item.name}
                                  href={item.href}
                                  target={item.external ? "_blank" : undefined}
                                  rel={item.external ? "noreferrer" : undefined}
                                  onClick={() =>
                                    setMobileNavigationView("closed")
                                  }
                                  className={cn(
                                    "flex items-center gap-2.5",
                                    "py-3 pr-5 pl-9",
                                    "font-mono text-sm tracking-wider uppercase",
                                    "transition-colors",
                                    active
                                      ? "bg-accent text-accent-foreground"
                                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                  )}
                                >
                                  {item.name}
                                </Link>
                              );
                            })}
                          </AccordionContent>
                        </>
                      ) : (
                        <Link
                          href={section.href!}
                          onClick={() => setMobileNavigationView("closed")}
                          className={cn(
                            "flex items-center gap-2.5",
                            "px-5 py-4",
                            "font-mono text-sm tracking-wider uppercase",
                            "transition-colors",
                            isActive(section.href!)
                              ? "bg-accent text-accent-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-accent"
                          )}
                        >
                          {section.name}
                        </Link>
                      )}
                    </AccordionItem>
                  ))}
                </Accordion> */}
              </div>

              {/* Mobile CTA */}

              <div
                className={cn(
                  "border-border shrink-0 border-t",
                  "bg-card/90 px-5 py-4",
                  "backdrop-blur-xl"
                )}
              >
                <Link
                  href="/customize"
                  onClick={() => setMobileNavigationView("closed")}
                  className={cn(
                    "flex w-full items-center justify-center gap-2",
                    "border-primary border",
                    "bg-primary text-primary-foreground",
                    "py-3.5",
                    "font-mono text-xs tracking-wider uppercase",
                    "transition-opacity duration-200",
                    "hover:opacity-85"
                  )}
                >
                  Customize Your UI
                  <svg
                    className="size-3 opacity-60"
                    viewBox="0 0 10 10"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M1 9L9 1M9 1H3M9 1V7"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// "use client";

// import { AnimatePresence, motion } from "framer-motion";
// import { Search } from "lucide-react";
// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useEffect } from "react";
// import { ThemeToggle } from "@/components/theme-toggle";
// import {
//   setMobileNavigationView,
//   useMobileNavigationView,
// } from "@/lib/mobile-navigation";
// import { cn } from "@/lib/utils";
// import { Icons } from "../icons";
// import {
//   Accordion,
//   AccordionContent,
//   AccordionItem,
//   AccordionTrigger,
// } from "../ui/accordion";
// import LogoContextMenu from "./logo-context-menu";
// import { HugeiconsIcon } from "@hugeicons/react";
// import { Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
// import { useTheme } from "next-themes";
// import { siteConfig } from "@/config/site-config";

// interface NavFileItem {
//   name: string;
//   href: string;
//   path?: string;
//   external?: boolean;
// }

// const navFiles: NavFileItem[] = [
//   { name: "home", href: "/" },
//   { name: "styles", href: "/styles" },
// ];

// interface MobileMenuSection {
//   name: string;
//   href?: string;
//   children?: NavFileItem[];
// }

// const mobileMenuSections: MobileMenuSection[] = [
//   { name: "blocks", href: "/blocks" },
// ];

// export function StaggeredNavFiles() {
//   const pathname = usePathname() || "/";
//   const mobileNavigationView = useMobileNavigationView();

//   const { resolvedTheme, setTheme } = useTheme();
//   const isDark = resolvedTheme === "dark";

//   const isDocs = pathname.startsWith("/docs");

//   const isActive = (href: string) => pathname === href;

//   const isActivePrefix = (href: string) =>
//     pathname === href || pathname.startsWith(`${href}/`);

//   /* -------------------------------------------------------------------------- / / Mobile behavior / / -------------------------------------------------------------------------- */

//   useEffect(() => {
//     setMobileNavigationView("closed");
//   }, [pathname]);

//   useEffect(() => {
//     document.body.style.overflow =
//       mobileNavigationView === "closed" ? "" : "hidden";

//     function onKeyDown(event: KeyboardEvent) {
//       if (event.key === "Escape") {
//         setMobileNavigationView("closed");
//       }
//     }

//     document.addEventListener("keydown", onKeyDown);

//     return () => {
//       document.body.style.overflow = "";
//       document.removeEventListener("keydown", onKeyDown);
//     };
//   }, [mobileNavigationView]);

//   useEffect(() => {
//     const mql = window.matchMedia("(min-width: 1024px)");

//     const handler = () => {
//       if (mql.matches) {
//         setMobileNavigationView("closed");
//       }
//     };

//     mql.addEventListener("change", handler);

//     return () => mql.removeEventListener("change", handler);
//   }, []);

//   return (
//     <>
//       {" "}
//       {/* ================================================================== /} {/ DESKTOP NAVIGATION /} {/ ================================================================== */}
//       <div className="pointer-events-none fixed top-4 right-0 left-0 z-[100] hidden items-center justify-between px-6 lg:flex xl:px-10">
//         {/* Logo */}

//         <motion.div
//           initial={{ opacity: 0, x: -16, y: -6 }}
//           animate={{ opacity: 1, x: 0, y: 0 }}
//           transition={{ duration: 0.4, ease: "easeOut" }}
//           className="pointer-events-auto"
//         >
//           <Link
//             href="/"
//             className={cn(
//               "group flex h-12 items-center gap-2.5 rounded-full px-4",
//               "border border-white/50 bg-white/65",
//               "shadow-[0_4px_24px_rgba(0,0,0,0.045)]",
//               "backdrop-blur-2xl backdrop-saturate-150",
//               "transition-all duration-300",
//               "hover:bg-white/85 hover:shadow-[0_8px_30px_rgba(0,0,0,0.07)]",
//               "dark:border-white/[0.09] dark:bg-zinc-900/65",
//               "dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)]",
//               "dark:hover:bg-zinc-800/80"
//             )}
//           >
//             <LogoContextMenu
//               logo={
//                 <Icons.shadcnMarketplaceWordmark className="h-auto w-7 transition-transform duration-300 group-hover:scale-105" />
//               }
//             />

//             <span className="text-foreground text-[13px] font-medium tracking-tight whitespace-nowrap">
//               shadcn marketplace
//             </span>
//           </Link>
//         </motion.div>

//         {/* Right navigation */}

//         <motion.div
//           initial={{ opacity: 0, x: 16, y: -6 }}
//           animate={{ opacity: 1, x: 0, y: 0 }}
//           transition={{
//             duration: 0.4,
//             delay: 0.05,
//             ease: "easeOut",
//           }}
//           className="pointer-events-auto flex items-center gap-2.5"
//         >
//           {/* Main navigation island */}

//           <nav
//             aria-label="Main navigation"
//             className={cn(
//               "relative flex h-12 items-center gap-0.5 rounded-full p-1.5",
//               "border border-white/60",
//               "bg-white/65 backdrop-blur-2xl backdrop-saturate-150",
//               "shadow-[0_4px_24px_rgba(0,0,0,0.045)]",
//               "dark:border-white/[0.09] dark:bg-zinc-900/65",
//               "dark:shadow-[0_4px_24px_rgba(0,0,0,0.2)]"
//             )}
//           >
//             {/* Home and Styles */}

//             {navFiles.map((item, index) => {
//               const active =
//                 isActive(item.path || item.href) ||
//                 (item.href === "/docs" && isDocs);

//               return (
//                 <motion.div
//                   key={item.name}
//                   initial={{ opacity: 0, y: -4 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{
//                     duration: 0.25,
//                     delay: 0.1 + index * 0.05,
//                   }}
//                   className="h-full"
//                 >
//                   <Link
//                     href={item.href}
//                     target={item.external ? "_blank" : undefined}
//                     rel={item.external ? "noreferrer" : undefined}
//                     aria-current={active ? "page" : undefined}
//                     className={cn(
//                       "relative flex h-full items-center justify-center rounded-full px-4",
//                       "text-[12px] font-medium tracking-tight",
//                       "transition-colors duration-200",
//                       active
//                         ? "text-foreground bg-black/[0.06] dark:bg-white/[0.10]"
//                         : "text-muted-foreground hover:text-foreground hover:bg-black/[0.035] dark:hover:bg-white/[0.06]"
//                     )}
//                   >
//                     {item.name}
//                   </Link>
//                 </motion.div>
//               );
//             })}

//             {/* Blocks */}

//             <Link
//               href="/blocks"
//               aria-current={isActivePrefix("/blocks") ? "page" : undefined}
//               className={cn(
//                 "flex h-full items-center justify-center rounded-full px-4",
//                 "text-[12px] font-medium tracking-tight",
//                 "transition-colors duration-200",
//                 isActivePrefix("/blocks")
//                   ? "text-foreground bg-black/[0.06] dark:bg-white/[0.10]"
//                   : "text-muted-foreground hover:text-foreground hover:bg-black/[0.035] dark:hover:bg-white/[0.06]"
//               )}
//             >
//               blocks
//             </Link>

//             {/* Divider */}

//             <div className="bg-border/70 mx-1.5 h-5 w-px" />

//             {/* Theme toggle */}

//             <button
//               type="button"
//               aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
//               onClick={() => setTheme(isDark ? "light" : "dark")}
//               className={cn(
//                 "group flex size-9 items-center justify-center rounded-full",
//                 "text-muted-foreground",
//                 "transition-all duration-200",
//                 "hover:text-foreground hover:bg-black/[0.05]",
//                 "focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none",
//                 "dark:hover:bg-white/[0.08]"
//               )}
//             >
//               <HugeiconsIcon
//                 icon={isDark ? Sun03Icon : Moon02Icon}
//                 size={17}
//                 strokeWidth={1.7}
//                 className="transition-transform duration-300 group-hover:rotate-12"
//               />
//             </button>

//             {/* GitHub */}

//             <a
//               href={siteConfig.githubLink}
//               target="_blank"
//               rel="noreferrer"
//               aria-label="GitHub"
//               className={cn(
//                 "flex size-9 items-center justify-center rounded-full",
//                 "text-muted-foreground",
//                 "transition-all duration-200",
//                 "hover:text-foreground hover:bg-black/[0.05]",
//                 "focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none",
//                 "dark:hover:bg-white/[0.08]"
//               )}
//             >
//               <Icons.gitHub className="size-4" />
//             </a>
//           </nav>

//           {/* Customize CTA */}

//           <Link
//             href="/customize"
//             className={cn(
//               "group relative flex h-12 items-center gap-2 overflow-hidden rounded-full px-5",
//               "border border-white/60",
//               "bg-foreground text-background",
//               "shadow-[0_4px_20px_rgba(0,0,0,0.10)]",
//               "transition-all duration-300",
//               "hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(0,0,0,0.15)]",
//               "active:translate-y-0 active:scale-[0.98]",
//               "dark:border-white/15"
//             )}
//           >
//             <span className="relative z-10 text-[12px] font-medium tracking-tight">
//               Customize UI
//             </span>

//             <svg
//               className="relative z-10 size-3 opacity-60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
//               viewBox="0 0 10 10"
//               fill="none"
//               aria-hidden="true"
//             >
//               <path
//                 d="M1 9L9 1M9 1H3M9 1V7"
//                 stroke="currentColor"
//                 strokeWidth="1.2"
//               />
//             </svg>

//             {/* Subtle highlight */}

//             <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
//           </Link>
//         </motion.div>
//       </div>
//       {/* ================================================================== */}
//       {/*                           MOBILE HEADER                            */}
//       {/* ================================================================== */}
//       <motion.header
//         initial={{ opacity: 0, y: -5 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.3 }}
//         className={cn(
//           "fixed top-0 right-0 left-0 z-[101]",
//           "flex h-(--landing-topbar-height) items-center justify-between",
//           "border-b border-white/50",
//           "bg-white/75 backdrop-blur-2xl backdrop-saturate-150",
//           "shadow-[0_2px_20px_rgba(0,0,0,0.035)]",
//           "dark:border-white/[0.08] dark:bg-zinc-950/75",
//           "lg:hidden"
//         )}
//       >
//         {/* Logo */}

//         <Link
//           href="/"
//           aria-label="Home"
//           className="flex h-full items-center gap-1 px-4"
//         >
//           <Icons.shadcnMarketplaceWordmark className="h-auto w-7" />
//         </Link>

//         {/* Mobile actions */}

//         <div className="flex items-center gap-1.5 pr-3">
//           {/* Search */}

//           {isDocs && (
//             <button
//               type="button"
//               onClick={() => {
//                 window.dispatchEvent(
//                   new KeyboardEvent("keydown", {
//                     key: "k",
//                     metaKey: true,
//                     bubbles: true,
//                   })
//                 );
//               }}
//               aria-label="Search documentation"
//               className={cn(
//                 "flex size-9 items-center justify-center rounded-full",
//                 "text-muted-foreground transition-colors",
//                 "hover:text-foreground hover:bg-black/[0.05]",
//                 "dark:hover:bg-white/[0.08]"
//               )}
//             >
//               <Search className="size-4" />
//             </button>
//           )}

//           {/* Theme toggle */}

//           <div
//             className={cn(
//               "flex size-9 items-center justify-center rounded-full",
//               "hover:bg-black/[0.05] dark:hover:bg-white/[0.08]",
//               "[&_button]:text-muted-foreground",
//               "[&_button]:rounded-full"
//             )}
//           >
//             <ThemeToggle />
//           </div>

//           {/* Menu trigger */}

//           <button
//             type="button"
//             data-mobile-navigation-trigger=""
//             aria-expanded={mobileNavigationView !== "closed"}
//             aria-label={
//               mobileNavigationView === "closed" ? "Open menu" : "Close menu"
//             }
//             onClick={() => {
//               setMobileNavigationView(
//                 mobileNavigationView === "closed"
//                   ? isDocs
//                     ? "docs"
//                     : "site"
//                   : "closed"
//               );
//             }}
//             className={cn(
//               "flex size-9 items-center justify-center rounded-full",
//               "border-border/70 border",
//               "bg-background/60 text-foreground",
//               "shadow-sm transition-all duration-200",
//               "hover:bg-accent",
//               "focus-visible:ring-ring focus-visible:ring-2 focus-visible:outline-none"
//             )}
//           >
//             <AnimatePresence mode="wait" initial={false}>
//               {mobileNavigationView !== "closed" ? (
//                 <motion.svg
//                   key="close"
//                   initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
//                   animate={{ opacity: 1, rotate: 0, scale: 1 }}
//                   exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
//                   transition={{ duration: 0.15 }}
//                   width="18"
//                   height="18"
//                   viewBox="0 0 24 24"
//                   aria-hidden="true"
//                 >
//                   <path
//                     fill="currentColor"
//                     d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z"
//                   />
//                 </motion.svg>
//               ) : (
//                 <motion.svg
//                   key="menu"
//                   initial={{ opacity: 0, rotate: 45, scale: 0.8 }}
//                   animate={{ opacity: 1, rotate: 0, scale: 1 }}
//                   exit={{ opacity: 0, rotate: -45, scale: 0.8 }}
//                   transition={{ duration: 0.15 }}
//                   width="18"
//                   height="18"
//                   viewBox="0 0 24 24"
//                   aria-hidden="true"
//                 >
//                   <path
//                     fill="currentColor"
//                     d="M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"
//                   />
//                 </motion.svg>
//               )}
//             </AnimatePresence>
//           </button>
//         </div>
//       </motion.header>
//       {/* ================================================================== */}
//       {/*                       MOBILE NAVIGATION                            */}
//       {/* ================================================================== */}
//       <AnimatePresence>
//         {mobileNavigationView === "site" && (
//           <motion.div
//             role="dialog"
//             aria-modal="true"
//             aria-label="Site navigation"
//             initial={{ opacity: 0, y: -12 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -12 }}
//             transition={{
//               duration: 0.25,
//               ease: [0.22, 1, 0.36, 1],
//             }}
//             className={cn(
//               "pointer-events-auto fixed inset-0 z-[100]",
//               "w-full",
//               "bg-white/80 backdrop-blur-3xl backdrop-saturate-150",
//               "dark:bg-zinc-950/85",
//               "lg:hidden"
//             )}
//           >
//             <div className="flex h-full flex-col pt-(--landing-topbar-height)">
//               {/* Navigation content */}

//               <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-5">
//                 {/* Back to docs */}

//                 {isDocs && (
//                   <button
//                     type="button"
//                     onClick={() => setMobileNavigationView("docs")}
//                     className={cn(
//                       "mb-3 flex w-full items-center gap-2 rounded-xl",
//                       "border-border/60 bg-background/50 border",
//                       "px-4 py-3",
//                       "text-muted-foreground transition-colors",
//                       "hover:bg-accent hover:text-accent-foreground"
//                     )}
//                   >
//                     <svg width="12" height="12" viewBox="0 0 24 24">
//                       <path
//                         fill="currentColor"
//                         d="M20 11H7.83l5.59-5.59L12 4l-8 8l8 8l1.41-1.41L7.83 13H20z"
//                       />
//                     </svg>

//                     <span className="font-mono text-[10px] tracking-wider uppercase">
//                       Docs
//                     </span>
//                   </button>
//                 )}

//                 {/* Main navigation links */}

//                 <div className="border-border/60 bg-background/55 overflow-hidden rounded-2xl border shadow-sm">
//                   {navFiles.map((item) => {
//                     const active =
//                       isActive(item.path || item.href) ||
//                       (item.href === "/docs" && isDocs);

//                     return (
//                       <Link
//                         key={item.name}
//                         href={item.href}
//                         onClick={() => setMobileNavigationView("closed")}
//                         className={cn(
//                           "flex items-center gap-2.5",
//                           "border-border/50 border-b px-5 py-4 last:border-0",
//                           "text-sm font-medium tracking-tight",
//                           "transition-colors duration-200",
//                           active
//                             ? "bg-accent/80 text-foreground"
//                             : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
//                         )}
//                       >
//                         {item.name}

//                         {active && (
//                           <motion.span
//                             layoutId="mobile-active-indicator"
//                             className="bg-primary ml-auto size-1.5 rounded-full"
//                           />
//                         )}
//                       </Link>
//                     );
//                   })}

//                   {/* Blocks */}

//                   <Link
//                     href="/blocks"
//                     onClick={() => setMobileNavigationView("closed")}
//                     className={cn(
//                       "flex items-center gap-2.5",
//                       "border-border/50 border-t px-5 py-4",
//                       "text-sm font-medium tracking-tight",
//                       "transition-colors duration-200",
//                       isActivePrefix("/blocks")
//                         ? "bg-accent/80 text-foreground"
//                         : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
//                     )}
//                   >
//                     blocks
//                     {isActivePrefix("/blocks") && (
//                       <span className="bg-primary ml-auto size-1.5 rounded-full" />
//                     )}
//                   </Link>
//                 </div>

//                 {/* Additional menu sections */}

//                 <Accordion
//                   defaultValue={mobileMenuSections
//                     .filter((section) =>
//                       section.children?.some((item) =>
//                         isActivePrefix(item.path || item.href)
//                       )
//                     )
//                     .map((section) => section.name)}
//                   className="border-border/60 bg-background/55 mt-3 overflow-hidden rounded-2xl border px-4 shadow-sm"
//                 >
//                   {mobileMenuSections.map((section) => (
//                     <AccordionItem
//                       key={section.name}
//                       value={section.name}
//                       className="border-border/50"
//                     >
//                       {section.children ? (
//                         <>
//                           <AccordionTrigger
//                             className={cn(
//                               "py-4",
//                               "text-sm font-medium tracking-tight",
//                               "text-muted-foreground",
//                               "hover:text-foreground hover:no-underline"
//                             )}
//                           >
//                             {section.name}
//                           </AccordionTrigger>

//                           <AccordionContent className="pb-2">
//                             {section.children.map((item) => {
//                               const active = isActivePrefix(
//                                 item.path || item.href
//                               );

//                               return (
//                                 <Link
//                                   key={item.name}
//                                   href={item.href}
//                                   target={item.external ? "_blank" : undefined}
//                                   rel={item.external ? "noreferrer" : undefined}
//                                   onClick={() =>
//                                     setMobileNavigationView("closed")
//                                   }
//                                   className={cn(
//                                     "flex items-center gap-2.5 rounded-lg",
//                                     "px-3 py-3",
//                                     "text-sm font-medium",
//                                     "transition-colors",
//                                     active
//                                       ? "bg-accent text-foreground"
//                                       : "text-muted-foreground hover:bg-accent hover:text-foreground"
//                                   )}
//                                 >
//                                   {item.name}
//                                 </Link>
//                               );
//                             })}
//                           </AccordionContent>
//                         </>
//                       ) : (
//                         <Link
//                           href={section.href!}
//                           onClick={() => setMobileNavigationView("closed")}
//                           className={cn(
//                             "flex items-center gap-2.5 py-4",
//                             "text-sm font-medium tracking-tight",
//                             "transition-colors",
//                             isActive(section.href!)
//                               ? "text-foreground"
//                               : "text-muted-foreground hover:text-foreground"
//                           )}
//                         >
//                           {section.name}
//                         </Link>
//                       )}
//                     </AccordionItem>
//                   ))}
//                 </Accordion>
//               </div>

//               {/* Mobile CTA */}

//               <div className="border-border/50 bg-background/60 shrink-0 border-t px-5 py-5 backdrop-blur-2xl">
//                 <Link
//                   href="/customize"
//                   onClick={() => setMobileNavigationView("closed")}
//                   className={cn(
//                     "group flex w-full items-center justify-center gap-2",
//                     "bg-foreground rounded-full px-5 py-3.5",
//                     "text-background text-sm font-medium",
//                     "shadow-[0_4px_20px_rgba(0,0,0,0.10)]",
//                     "transition-all duration-200",
//                     "hover:-translate-y-0.5 hover:shadow-lg",
//                     "active:scale-[0.98]"
//                   )}
//                 >
//                   Customize Your UI
//                   <svg
//                     className="size-3 opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
//                     viewBox="0 0 10 10"
//                     fill="none"
//                     aria-hidden="true"
//                   >
//                     <path
//                       d="M1 9L9 1M9 1H3M9 1V7"
//                       stroke="currentColor"
//                       strokeWidth="1.2"
//                     />
//                   </svg>
//                 </Link>
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }
