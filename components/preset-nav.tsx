"use client";

import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ShuffleIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryStates } from "nuqs";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { feedFilterParsers, serializeFeedFilters } from "@/lib/feed-filters";
import { cn } from "@/lib/utils";
import { pickRandomStyleNameAction } from "./random-preset-button";
import {
  serializeDesignSystemSearchParams,
  useDesignSystemSearchParams,
} from "@/app/(www)/customize/lib/search-params";
import { StyleName } from "@/registry/styles";

type Props = {
  currentStyleName: string;
  prev: string | null;
  next: string | null;
};

export function PresetNav({ currentStyleName, prev, next }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [params] = useDesignSystemSearchParams();

  const hrefFor = (style: StyleName) => {
    // const href = serializeDesignSystemSearchParams({
    //   ...params,
    //   style,
    // });

    // return `/customize${href}`;

    const searchParams = new URLSearchParams(window.location.search);

    searchParams.set("style", style);

    return `/customize?${searchParams.toString()}`;
  };

  const goRandom = () => {
    startTransition(async () => {
      const style = await pickRandomStyleNameAction({
        exclude: currentStyleName,
      });
      if (!style) return;
      const href = hrefFor(style);
      router.prefetch(href);
      router.push(href);
    });
  };

  return (
    <div className="flex items-center">
      {/* {prev ? (
        <Button
          variant="ghost"
          size="icon"
          aria-label="Previous preset"
          title="Previous preset"
          render={<Link href={hrefFor(prev)} />}
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={16} />
        </Button>
      ) : (
        <Button
          variant="ghost"
          size="icon"
          aria-label="Previous preset"
          disabled
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={16} />
        </Button>
      )} */}
      <Button
        variant="ghost"
        size="icon"
        aria-label="Random preset"
        title="Random preset"
        onClick={goRandom}
        disabled={isPending}
        className={cn(isPending && "animate-pulse")}
      >
        <HugeiconsIcon icon={ShuffleIcon} size={16} />
      </Button>
      {/* {next ? (
        <Button
          variant="ghost"
          size="icon"
          aria-label="Next preset"
          title="Next preset"
          render={<Link href={hrefFor(next)} />}
        >
          <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
        </Button>
      ) : (
        <Button variant="ghost" size="icon" aria-label="Next preset" disabled>
          <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
        </Button>
      )} */}
    </div>
  );
}
