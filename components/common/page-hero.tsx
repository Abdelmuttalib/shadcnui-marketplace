"use client";

import { motion } from "framer-motion";

interface PageHeroProps {
  tag?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  actions?: React.ReactNode;
}

export function PageHero({
  tag,
  title,
  subtitle,
  description,
  actions,
}: PageHeroProps) {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative flex w-full flex-col justify-center pt-6 pb-6 md:pt-10 lg:h-full lg:pb-0"
    >
      <div className="space-y-6">
        <div className="space-y-2">
          {tag && (
            <div className="flex items-center gap-1.5">
              {/* <UsersIcon className="text-foreground/60 h-4 w-4" /> */}
              <span className="text-foreground/60 text-sm">{tag}</span>
            </div>
          )}
          {title && (
            <h1 className="text-2xl leading-tight tracking-tight text-neutral-800 md:text-3xl xl:text-4xl dark:text-neutral-200">
              {title}
              {subtitle && (
                <>
                  <br />
                  <span className="text-foreground/50">{subtitle}</span>
                </>
              )}
            </h1>
          )}
          {description && (
            <p className="text-foreground/70 dark:text-foreground/50 max-w-[260px] text-sm leading-relaxed">
              {description}
            </p>
          )}
          <div className="relative w-full py-2">{actions}</div>
        </div>
      </div>
    </motion.div>
  );
}
