import { type Metadata } from "next";
import { notFound } from "next/navigation";

import {
  ExampleRenderer,
  type ExampleName,
  type ExampleStyle,
} from "@/registry/bases/base/shared/example-renderer";
import { isThemeMode, isThemeName } from "@/lib/themes";
import { siteConfig } from "@/config/site-config";
import { absoluteUrl } from "@/lib/utils";
import { BaseName } from "@/registry/bases";
import {
  EXAMPLE_MAP,
  EXCLUDED_EXAMPLES,
} from "@/registry/bases/base/shared/examples-registry";
import { STYLES } from "@/registry/styles";
import { isThemeRadius } from "@/lib/radius";
import { isStyleName } from "@/lib/styles";
import { isExampleName } from "@/lib/example";
import { PreviewStyle } from "@/components/preview-style";

import "@/app/style-registry.css";

export const revalidate = false;
export const dynamic = "force-static";
export const dynamicParams = true;

const STATIC_PREVIEW_ITEMS = ["preview", "preview-02"] as const;

function PreventScrollOnFocusScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `(function(){var f=HTMLElement.prototype.focus;HTMLElement.prototype.focus=function(o){f.call(this,Object.assign({},o,{preventScroll:true}))};})();`,
      }}
    />
  );
}

export async function getExampleName(name: ExampleName, base: BaseName) {
  const example = EXAMPLE_MAP[name];

  if (!example || EXCLUDED_EXAMPLES.includes(name)) {
    return null;
  }

  return example;
  // return registryItemSchema.parse(index[name]);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{
    style: string;
    name: string;
  }>;
}): Promise<Metadata> {
  const paramBag = await params;
  const style = STYLES.find((s) => s.name === paramBag.style);

  if (!style) {
    return {};
  }

  const example = await getExampleName(paramBag.name as ExampleName, "base");

  if (!example) {
    return {};
  }

  const title = example.title;
  const description = `${example.name} - ${example.category}`;

  return {
    title: example.name,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      url: absoluteUrl(`/preview/${style}/${example.name}`),
      // url: absoluteUrl(`/preview/${base.name}/${item.name}`),
      images: [
        {
          url: siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteConfig.ogImage],
      creator: "@Abdelmuttalib_",
    },
  };
}

export async function generateStaticParams() {
  return STYLES.flatMap((style) =>
    STATIC_PREVIEW_ITEMS.map((name) => ({
      style: style.name,
      name,
    }))
  );
}

interface PageProps {
  params: Promise<{
    style: string;
    name: string;
  }>;

  searchParams: Promise<{
    theme?: string;
    radius?: string;
    themeMode?: string;
  }>;
}

export default async function ExamplePage({ params, searchParams }: PageProps) {
  const [{ style, name }, { theme, radius, themeMode }] = await Promise.all([
    params,
    searchParams,
  ]);

  if (!isStyleName(style) || !isExampleName(name)) {
    notFound();
  }
  // if (
  //   !STYLES.includes(style as (typeof STYLES)[number]) ||
  //   !EXAMPLES.includes(name as (typeof EXAMPLES)[number])
  // ) {
  //   notFound();
  // }

  const validTheme = theme && isThemeName(theme) ? theme : undefined;

  const validRadius = radius && isThemeRadius(radius) ? radius : undefined;

  const validThemeMode =
    themeMode && isThemeMode(themeMode) ? themeMode : undefined;

  return (
    <div className="bg-background relative">
      <PreventScrollOnFocusScript />
      <PreviewStyle />
      <ExampleRenderer
        style={style as ExampleStyle}
        name={name as ExampleName}
        theme={validTheme}
        radius={validRadius}
        themeMode={validThemeMode}
      />
    </div>
  );
}
