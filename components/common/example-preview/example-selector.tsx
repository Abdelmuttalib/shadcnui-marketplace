"use client";

import { useStyleStore } from "@/hooks/use-style-store";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const EXAMPLES = [
  "authentication",
  "cards",
  "dashboard",
  "forms",
  "mail",
  "music",
  "playground",
  "tasks",
  "dashboard-01",
  "login-01",
  "login-02",
  "login-03",
  "login-04",
  "login-05",
  "preview",
  "preview-02",
  "preview-03",
  "sidebar-01",
  "sidebar-02",
  "sidebar-03",
  "sidebar-04",
  "sidebar-05",
  "sidebar-06",
  "sidebar-07",
  "sidebar-08",
  "sidebar-09",
  "sidebar-10",
  "sidebar-11",
  "sidebar-12",
  "sidebar-13",
  "sidebar-14",
  "sidebar-15",
  "sidebar-16",
  "signup-01",
  "signup-02",
  "signup-03",
  "signup-04",
  "signup-05",
] as const;

export function ExampleSelector() {
  const { activeExample, setActiveExample } = useStyleStore();

  return (
    <Select
      value={activeExample}
      onValueChange={(value) =>
        setActiveExample(value as (typeof EXAMPLES)[number])
      }
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select example" />
      </SelectTrigger>

      <SelectContent>
        <SelectGroup>
          <SelectLabel>Examples</SelectLabel>

          {EXAMPLES.map((example) => (
            <SelectItem key={example} value={example}>
              {example}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export function ExampleSelectorInline() {
  const { activeExample, setActiveExample } = useStyleStore();

  return (
    <Select
      value={activeExample}
      onValueChange={(value) =>
        setActiveExample(value as (typeof EXAMPLES)[number])
      }
    >
      <SelectTrigger
        aria-label="Select example"
        className={cn(
          "group relative min-w-[112px] rounded-full px-4 data-[size=default]:h-10",
          "border-border/60 border",
          "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px",
          "before:via-foreground/15 before:bg-linear-to-r before:from-transparent before:to-transparent",
          "bg-white/55 backdrop-blur-xl backdrop-saturate-150",
          "text-foreground text-sm font-medium capitalize",
          "shadow-[0_2px_10px_rgba(0,0,0,0.035)]",
          "transition-all duration-200",
          "hover:border-white/90 hover:bg-white/80",
          "focus:ring-primary/15 focus:ring-2 focus:ring-offset-0",
          "data-[state=open]:border-primary/20",
          "data-[state=open]:bg-white/80",
          "dark:border-white/[0.10]",
          "dark:bg-white/[0.04]",
          "dark:text-foreground",
          "dark:hover:border-white/[0.16]",
          "dark:hover:bg-white/[0.08]",
          "dark:data-[state=open]:bg-white/[0.09]",
          "[&>svg]:size-3.5",
          "[&>svg]:text-muted-foreground",
          "[&>svg]:opacity-70",
          "[&>svg]:transition-transform",
          "data-[state=open]:[&>svg]:rotate-180"
        )}
      >
        <SelectValue placeholder="Select example" />
      </SelectTrigger>

      <SelectContent className="w-full rounded-none">
        <SelectGroup>
          <SelectLabel>Examples</SelectLabel>

          {EXAMPLES.map((example) => (
            <SelectItem key={example} value={example}>
              {example}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
