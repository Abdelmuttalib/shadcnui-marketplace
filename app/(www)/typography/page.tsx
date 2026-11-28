"use client";

import { Check } from "lucide-react";

import { RichBadge } from "@/components/ui/rich-badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Typography, TypographyProps } from "@/components/ui/typography";

import { StringCode } from "@/components/common/string-code";
import { ScrollArea } from "@/components/ui/scroll-area";

import { motion } from "framer-motion";
import Footer from "@/components/landing/footer";
import { HalftoneBackground } from "@/components/landing/halftone-bg";
import { SignatureMark } from "@/components/landing/signature-mark";

import { LineFieldBackground } from "@/components/landing/line-field-bg";
import { typographyComponentCode } from "./components/typography-code";
import { CodeBlock } from "@/components/common/code-block";

const typographyVariantsList: TypographyProps["variant"][] = [
  "7xl/extrabold",
  "7xl/bold",
  "7xl/semibold",
  "7xl/medium",
  "7xl/normal",
  "6xl/extrabold",
  "6xl/bold",
  "6xl/semibold",
  "6xl/medium",
  "6xl/normal",
  "5xl/extrabold",
  "5xl/bold",
  "5xl/semibold",
  "5xl/medium",
  "5xl/normal",
  "4xl/extrabold",
  "4xl/bold",
  "4xl/semibold",
  "4xl/medium",
  "4xl/normal",
  "3xl/extrabold",
  "3xl/bold",
  "3xl/semibold",
  "3xl/medium",
  "3xl/normal",
  "2xl/extrabold",
  "2xl/bold",
  "2xl/semibold",
  "2xl/medium",
  "2xl/normal",
  "xl/extrabold",
  "xl/bold",
  "lg/medium",
  "xl/medium",
  "xl/normal",
  "lg/extrabold",
  "lg/bold",
  "lg/semibold",
  "lg/medium",
  "lg/normal",
  "md/extrabold",
  "md/bold",
  "md/semibold",
  "md/medium",
  "md/normal",
  "base/extrabold",
  "base/bold",
  "base/semibold",
  "base/medium",
  "base/normal",
  "sm/extrabold",
  "sm/bold",
  "sm/semibold",
  "sm/medium",
  "sm/normal",
  "xs/extrabold",
  "xs/bold",
  "xs/semibold",
  "xs/medium",
  "xs/normal",
];

function TypographyHero() {
  return (
    <motion.div
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="relative flex w-full flex-col justify-center pt-6 pb-6 md:pt-10 lg:h-full lg:pb-0"
    >
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            {/* <UsersIcon className="text-foreground/60 h-4 w-4" /> */}
            {/* <span className="text-foreground/60 text-sm">Styles</span> */}
          </div>
          <h1 className="text-2xl leading-tight tracking-tight text-neutral-800 md:text-3xl xl:text-4xl dark:text-neutral-200">
            Typography
          </h1>
          <p className="text-foreground/70 dark:text-foreground/50 text-sm leading-relaxed">
            A collection of typography styles for your web applications.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function TypographyPageClient() {
  return (
    <div className="relative min-h-dvh pt-14 lg:pt-0">
      <div className="text-foreground relative">
        <div className="flex flex-col lg:flex-row">
          {/* Left side — Community hero */}
          <div className="border-foreground/6 relative hidden w-full shrink-0 overflow-clip border-b px-5 sm:px-6 lg:sticky lg:top-0 lg:block lg:h-dvh lg:w-[30%] lg:border-r lg:border-b-0 lg:px-10">
            <div className="hidden lg:block">
              <LineFieldBackground />
            </div>
            <TypographyHero />
            <div className="absolute right-6 bottom-4 left-10 z-3">
              <SignatureMark compact />
            </div>
          </div>

          {/* Right side — Stats & platforms */}
          <div className="no-scrollbar relative w-full overflow-x-hidden lg:w-[70%]">
            <div className="space-y-8 px-5 lg:p-8 lg:pt-20">
              {/* Mobile header */}
              <div className="border-foreground/6 relative -mx-5 mb-5 overflow-hidden border-b px-5 sm:-mx-6 sm:px-6 lg:hidden">
                <HalftoneBackground />
                <div className="relative space-y-2 py-16">
                  <div className="flex items-center gap-1.5">
                    {/* <UsersIcon className="text-foreground/60 h-4 w-4" /> */}
                    {/* <span className="text-foreground/60 text-sm">Styles</span> */}
                  </div>
                  <h1 className="text-2xl leading-tight tracking-tight text-neutral-800 md:text-3xl xl:text-4xl dark:text-neutral-200">
                    Typography
                  </h1>
                  <p className="text-foreground/70 dark:text-foreground/50 text-sm leading-relaxed">
                    A collection of typography styles for your web applications.
                  </p>
                </div>
              </div>

              <h2 className="mb-4 flex items-center gap-3 font-mono text-sm text-neutral-900 sm:mb-5 sm:text-[15px] dark:text-neutral-100">
                Typography
                <span className="bg-foreground/15 h-px flex-1" />
              </h2>

              <div className="w-full space-y-8 py-2">
                <div>
                  <div className="grid grid-cols-1 gap-12">
                    <div className="">
                      <div>
                        <div>
                          <Tabs defaultValue="preview">
                            <TabsList className="">
                              <TabsTrigger
                                value="preview"
                                className="rounded-none"
                              >
                                Preview
                              </TabsTrigger>
                              <TabsTrigger
                                value="code"
                                className="rounded-none"
                              >
                                Code
                              </TabsTrigger>
                            </TabsList>

                            <TabsContent
                              value="preview"
                              className="rounded-none"
                            >
                              <ScrollArea className="relative h-[45rem]">
                                <div className="from-accent/60 absolute top-0 right-0 left-0 z-10 h-6 w-full bg-linear-to-b to-transparent"></div>
                                <div className="from-accent/60 absolute right-0 bottom-0 left-0 z-10 h-6 w-full bg-linear-to-t to-transparent"></div>
                                <div className="bg-card p-4 py-8">
                                  <div className="flex flex-col gap-8">
                                    {typographyVariantsList.map((variant) => (
                                      <div
                                        key={variant}
                                        className="flex flex-col gap-2"
                                      >
                                        <div className="flex flex-col gap-2">
                                          <div>
                                            <RichBadge
                                              variant={"neutral"}
                                              className="text-sm"
                                            >
                                              {variant}
                                              {/* {variant.split("/")[0]} */}
                                            </RichBadge>
                                          </div>
                                          <Typography
                                            as={"p"}
                                            variant={variant}
                                            className="text-foreground"
                                          >
                                            The quick brown fox jumps over the
                                            lazy dog.
                                          </Typography>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </ScrollArea>
                            </TabsContent>
                            <TabsContent value="code">
                              <div>
                                <CodeBlock code={typographyComponentCode} />
                              </div>
                            </TabsContent>
                          </Tabs>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div>
                        <div className="prose max-w-none space-y-10 py-10">
                          <div className="space-y-8">
                            <Typography
                              as="h2"
                              variant="lg/medium"
                              className=""
                            >
                              Typography Component
                            </Typography>
                            <p className="text-foreground/70">
                              The <code>Typography</code> component provides a
                              consistent way to apply text styles across your
                              application using a combination of TailwindCSS
                              utility classes and variant-driven props. It
                              supports responsive font sizing and weight control
                              with a simple API.
                            </p>
                            <div className="space-y-4">
                              <ul className="text-foreground/70 flex flex-wrap gap-3">
                                <li className="flex items-center gap-2">
                                  <RichBadge
                                    variant="neutral"
                                    className="space-x-2 rounded-none px-1 py-1 text-sm"
                                  >
                                    <Check className="size-4" />
                                    <span>
                                      Supports all Tailwind typography sizes (
                                      <code>xs</code> to <code>7xl</code>)
                                    </span>
                                  </RichBadge>
                                </li>
                                <li className="flex items-center gap-2">
                                  <RichBadge
                                    variant="neutral"
                                    className="space-x-2 rounded-none px-1 py-1 text-sm"
                                  >
                                    <Check className="size-4" />
                                    <span>
                                      Font weight variants (<code>normal</code>{" "}
                                      to <code>extrabold</code>)
                                    </span>
                                  </RichBadge>
                                </li>
                                <li className="flex items-center gap-2">
                                  <RichBadge
                                    variant="neutral"
                                    className="space-x-2 rounded-none px-1 py-1 text-sm"
                                  >
                                    <Check className="size-4" />
                                    <span>
                                      Responsive scaling built in{" "}
                                      <code>(sm, md, etc.)</code>
                                    </span>
                                  </RichBadge>
                                </li>

                                <li className="flex items-center gap-2">
                                  <RichBadge
                                    variant="neutral"
                                    className="space-x-2 rounded-none px-1 py-1 text-sm"
                                  >
                                    <Check className="size-4" />
                                    <span>
                                      Flexible <code>as</code> prop to render
                                      any HTML element
                                    </span>
                                  </RichBadge>
                                </li>

                                <li className="flex items-center gap-2">
                                  <RichBadge
                                    variant="neutral"
                                    className="space-x-2 rounded-none px-1 py-1 text-sm"
                                  >
                                    <Check className="size-4" />
                                    <span>
                                      Built using{" "}
                                      <code>class-variance-authority</code> and{" "}
                                      <code>cn()</code>
                                    </span>
                                  </RichBadge>
                                </li>
                              </ul>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <Typography
                              as="h3"
                              variant="lg/medium"
                              className=""
                            >
                              Usage
                            </Typography>
                            <pre className="bg-accent/60">
                              <code className="language-tsx">
                                {`<Typography variant="2xl/semibold" as="h1">
  Elegant Headings
</Typography>
<Typography variant="base/normal">
  This is body text using the base font size and normal weight.
</Typography>
<Typography variant="sm/extrabold" as="span">
  Small but bold!
</Typography>`}
                              </code>
                            </pre>
                          </div>

                          <div className="space-y-4">
                            <Typography
                              as="h3"
                              variant="lg/medium"
                              className=""
                            >
                              Variants
                            </Typography>
                            <p className="text-foreground/70">
                              You can control the text size and weight using the{" "}
                              <code>variant</code> prop. It uses a string
                              format:{" "}
                              <code>&lt;fontSize&gt;/&lt;fontWeight&gt;</code>{" "}
                              (e.g. <code>&quot;xl/bold&quot;</code>,
                              <code>&quot;sm/medium&quot;</code>).
                            </p>

                            <div className="mt-4 overflow-x-auto border">
                              <table className="min-w-full text-left text-sm">
                                <thead className="bg-accent">
                                  <tr>
                                    <th className="px-4 py-2 whitespace-nowrap">
                                      Font Size
                                    </th>
                                    <th className="px-4 py-2 whitespace-nowrap">
                                      Variant Example
                                    </th>
                                  </tr>
                                </thead>
                                <tbody className="bg-accent/40">
                                  <tr className="">
                                    <td className="px-4 py-3">xs</td>
                                    <td className="px-4 py-3">
                                      <code className="bg-accent mr-1 border px-1 py-0.5 italic">
                                        variant=&quot;xs/bold&quot;
                                      </code>
                                      → text-xs font-bold
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="px-4 py-3">base</td>
                                    <td className="px-4 py-3">
                                      <code className="bg-accent mr-1 border px-1 py-0.5 italic">
                                        variant=&quot;base/medium&quot;
                                      </code>
                                      → text-sm font-medium
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="px-4 py-3">4xl</td>
                                    <td className="px-4 py-3">
                                      <code className="bg-accent mr-1 border px-1 py-0.5 italic">
                                        variant=&quot;4xl/semibold&quot;
                                      </code>
                                      → text-2xl font-semibold
                                    </td>
                                  </tr>
                                  <tr>
                                    <td className="px-4 py-3">7xl</td>
                                    <td className="px-4 py-3">
                                      <code className="bg-accent mr-1 border px-1 py-0.5 italic">
                                        variant=&quot;7xl/extrabold&quot;
                                      </code>
                                      → text-5xl sm:text-6xl md:text-7xl
                                      font-extrabold
                                    </td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <Typography
                              as="h3"
                              variant="lg/medium"
                              className=""
                            >
                              Props
                            </Typography>
                            <table className="mt-4 min-w-full overflow-hidden border text-left text-sm">
                              <thead className="bg-accent">
                                <tr>
                                  <th className="px-4 py-3">Prop</th>
                                  <th className="px-4 py-3">Type</th>
                                  <th className="px-4 py-3">Description</th>
                                </tr>
                              </thead>
                              <tbody className="bg-accent/40">
                                <tr>
                                  <td className="px-4 py-3">variant</td>
                                  <td className="px-4 py-3">
                                    <code className="bg-accent border px-1 py-0.5 italic">
                                      &quot;xs/normal&quot; |
                                      &quot;2xl/bold&quot;
                                    </code>
                                  </td>
                                  <td className="px-4 py-3">
                                    Controls font size and weight
                                  </td>
                                </tr>
                                <tr>
                                  <td className="px-4 py-3">as</td>
                                  <td className="px-4 py-3">
                                    <code className="bg-accent border px-1 py-0.5 italic">
                                      React.ElementType
                                    </code>
                                  </td>
                                  <td className="px-4 py-3">
                                    Element to render (e.g. p, h2, span)
                                  </td>
                                </tr>
                                <tr>
                                  <td className="px-4 py-3">className</td>
                                  <td className="px-4 py-3">
                                    <code className="bg-accent border px-1 py-0.5 italic">
                                      string
                                    </code>
                                  </td>
                                  <td className="px-4 py-3">
                                    Additional classes to merge
                                  </td>
                                </tr>
                                <tr>
                                  <td className="px-4 py-3">...props</td>
                                  <td className="px-4 py-3">
                                    <code className="bg-accent border px-1 py-0.5 italic">
                                      HTMLAttributes
                                    </code>
                                  </td>
                                  <td className="px-4 py-3">
                                    All valid HTML props
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>

                          <div className="space-y-4">
                            <Typography
                              as="h3"
                              variant="lg/medium"
                              className=""
                            >
                              Example Showcase
                            </Typography>
                            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                              <div className="bg-card space-y-2 border p-4">
                                <Typography variant="xl/bold">
                                  Typography: xl/bold
                                </Typography>
                                {/* <code className="mt-1 block w-fit rounded border bg-accent px-1 py-0.5 text-xs">
                            &lt;Typography variant="xl/bold" /&gt;
                          </code> */}
                                <StringCode
                                  c={`<Typography variant="xl/bold" />`}
                                  disableCopyButton
                                />
                              </div>
                              <div className="bg-card space-y-2 border p-4">
                                <Typography variant="4xl/normal">
                                  Typography: 4xl/normal
                                </Typography>
                                {/* <code className="mt-1 block w-fit rounded border bg-accent px-1 py-0.5 text-xs">
                            &lt;Typography variant="4xl/normal" /&gt;
                          </code> */}
                                <StringCode
                                  c={`<Typography variant="4xl/normal" />`}
                                  disableCopyButton
                                />
                              </div>
                              <div className="bg-card space-y-4 border p-4">
                                <Typography variant="sm/extrabold">
                                  Typography: sm/extrabold
                                </Typography>
                                {/* <code className="mt-1 block w-fit rounded border bg-accent px-1 py-0.5 text-xs">
                            &lt;Typography variant="sm/extrabold" /&gt;
                          </code> */}
                                <StringCode
                                  c={`<Typography variant="sm/extrabold" />`}
                                  disableCopyButton
                                />
                              </div>
                              <div className="bg-card space-y-4 border p-4">
                                <Typography variant="2xl/medium" as="h2">
                                  Typography: 2xl/medium as h2
                                </Typography>
                                {/* <code className="mt-1 block w-fit rounded border bg-accent/70 px-1 py-0.5 text-sm">
                            &lt;Typography variant="2xl/medium" as="h2" /&gt;
                          </code> */}
                                <StringCode
                                  c={`<Typography variant="2xl/medium" as="h2" />`}
                                  disableCopyButton
                                />
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <p>
                              Use{" "}
                              <code className="bg-accent rounded px-1 py-0.5">
                                Typography
                              </code>{" "}
                              as your default text component to ensure your site
                              has{" "}
                              <strong>
                                consistent spacing, font sizes, and responsive
                                behavior
                              </strong>
                              . No need to replicate the same classes over and
                              over again.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:hidden">
              <Footer />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
