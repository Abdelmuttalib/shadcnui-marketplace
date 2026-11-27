import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { getStyleFontClassname } from "@/registry/styles-components";
import { StyleWithColors } from "@/lib/services/presets";
import { getStyleFontFamilies } from "../[style]/_og-fonts";

interface StylePreviewTemplateProps {
  title: string;
  description: string;
  screenshot?: string;
  typography: string;
  radius: string;
  colors: StyleWithColors["colors"];
  website?: string;
  href?: string;
  className?: string;
  style: StyleWithColors;
}

function hexToRgba(hex: string, alpha: number) {
  const normalized = hex.replace("#", "");

  const full =
    normalized.length === 3
      ? normalized
          .split("")
          .map((char) => char + char)
          .join("")
      : normalized;

  const value = Number.parseInt(full, 16);

  if (!Number.isFinite(value)) {
    return `rgba(99, 102, 241, ${alpha})`;
  }

  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function blendHex(
  color1: string | undefined,
  color2: string | undefined,
  amount: number
) {
  const hex = (color: string) => color.replace("#", "");

  const d1 = "#fff";
  const d2 = "#212121";

  const c1 = hex(color1 ?? d1);
  const c2 = hex(color2 ?? d2);

  const result = [0, 2, 4].map((i) => {
    const a = parseInt(c1.slice(i, i + 2), 16);
    const b = parseInt(c2.slice(i, i + 2), 16);

    return Math.round(a + (b - a) * amount)
      .toString(16)
      .padStart(2, "0");
  });

  return `#${result.join("")}`;
}

export function StylePreviewTemplate({
  title,
  description,
  screenshot,
  typography,
  radius,
  colors,
  website = "shadcnmarketplace.com",
  href,
  className,
  style,
}: StylePreviewTemplateProps) {
  // const primary = colors[0] ?? "#6366f1";
  // const secondary = colors[1] ?? "#a1a1aa";

  const primary = colors?.primary;
  const secondary = colors?.secondary;

  const { sans, heading } = getStyleFontFamilies(style);

  const fontClass = getStyleFontClassname(style.name);

  const content = (
    <>
      {/* Preview surface */}
      <div
        className={cn(
          "group relative isolate flex flex-col overflow-hidden",
          "aspect-[1.55/1] min-h-[280px] w-full",
          "border-border/70 border",
          "bg-[#09090b] text-white",
          "shadow-[0_2px_8px_rgba(0,0,0,0.04)]",
          "transition-all duration-500 ease-out",
          "group-hover:border-border",
          "group-hover:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.22)]",
          fontClass,
          className
        )}
      >
        {/* Atmospheric background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Main style gradient */}
          <div
            className="absolute inset-0 z-10 opacity-80"
            style={{
              // background: `linear-gradient(90deg, ${colors.foreground} 0%, ${blendHex(colors.foreground, primary, 0.12)} 20%, ${blendHex(colors.foreground, primary, 0.28)} 35%, transparent 70%)`,
              background: `linear-gradient(135deg, ${colors?.foreground} 0%, ${blendHex(colors?.foreground, primary, 0.12)} 30%, ${blendHex(colors?.foreground, primary, 0.28)} 60%, ${colors?.foreground} 100%)`,
              // background: `
              //   radial-gradient(ellipse at 12% 15%, ${hexToRgba(primary, 0.3)} 0%, transparent 55%),
              //   radial-gradient(ellipse at 85% 90%, ${hexToRgba(secondary, 0.16)} 0%, transparent 50%),
              //   linear-gradient(135deg, #09090b 0%, #111114 55%, #09090b 100%)
              // `,
            }}
          />

          {/* Subtle top highlight */}
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/25 to-transparent" />
        </div>

        {/* Screenshot */}
        {screenshot && (
          <div className="absolute inset-y-0 right-0 w-[76%] overflow-hidden">
            <img
              src={screenshot}
              alt={`${title} design system interface preview`}
              loading="lazy"
              className={cn(
                "h-full w-full object-cover object-top-left",
                "transition-transform duration-700 ease-out"
              )}
            />

            {/* Left screenshot fade */}
            {/* <div
              className="absolute inset-0"
              style={{
                background: `
                  linear-gradient(
                    90deg,
                    #09090b 0%,
                    rgba(9,9,11,0.95) 5%,
                    rgba(9,9,11,0.65) 22%,
                    rgba(9,9,11,0.12) 55%,
                    transparent 100%
                  )
                `,
              }}
            /> */}

            {/* Bottom screenshot fade */}
            <div className="absolute inset-0 bg-linear-to-t from-[#09090b]/70 via-transparent to-[#09090b]/10" />
          </div>
        )}

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7">
          {/* Top section */}
          <div className="max-w-[65%]">
            {/* Title */}
            <h2 className="text-2xl leading-[1.05] tracking-[-0.045em] text-white">
              {title}
              <span className="ml-2 font-light text-white/40 italic">
                Style
              </span>
            </h2>
          </div>

          {/* Bottom section */}
          <div className="flex items-end justify-between gap-3">
            <div
              className={cn(
                "flex flex-wrap items-center gap-x-4 gap-y-2 lg:flex-col lg:items-start"
              )}
            >
              {" "}
              {/* Radius */}
              <div className="flex flex-col gap-1">
                <span
                  // className="size-10 border-t border-l border-white text-white/80"
                  className="border-muted-foreground bg-foreground/10 dark:bg-foreground/5 dark:border-foreground/80 size-5 border border-r-0 border-b-0"
                  style={{
                    borderRadius: `${style.defaultRadius} 0 0 0`,
                  }}
                ></span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[13px] font-medium text-white/80">
                  {sans}
                </span>
              </div>
              {/* Colors */}
              <div className="flex flex-col gap-1">
                {/* <div className="flex items-center gap-1">
                  {colors.slice(0, 5).map((color, index) => (
                    <span
                      key={`${color}-${index}`}
                      className="size-3 rounded-full border border-white/15"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div> */}
              </div>
            </div>

            {/* Explore indicator */}
            <div
              className={cn(
                "flex size-9 shrink-0 items-center justify-center",
                "rounded-full border border-white/15",
                "bg-white/6 text-white/70",
                "backdrop-blur-xl",
                "transition-all duration-300",
                "group-hover:border-white/30",
                "group-hover:bg-white/15",
                "group-hover:text-white"
              )}
            >
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </div>
        </div>
      </div>
    </>
  );

  if (!href) {
    return content;
  }

  return (
    <Link
      href={href}
      aria-label={`Explore ${title} style`}
      className="group focus-visible:ring-ring block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-offset-4"
    >
      {content}
    </Link>
  );
}
