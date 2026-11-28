"use client";

import { useRef } from "react";
import { PresetListItem } from "@/components/preset-list-item";

import { useScrollActiveIntoView } from "@/hooks/use-scroll-active-into-view";

import type { StyleWithColors } from "@/lib/services/presets";
import { cn } from "@/lib/utils";
import { useDesignSystemSearchParams } from "@/app/(www)/customize/lib/search-params";

type Props = {
  initialItems: StyleWithColors[];
  initialCursor: string | null;
};

export function PresetSidebar({ initialItems, initialCursor }: Props) {
  const [params] = useDesignSystemSearchParams();

  const rootRef = useRef<HTMLDivElement>(null);
  useScrollActiveIntoView(rootRef, params.style);

  return (
    <div ref={rootRef} className="flex h-full flex-col">
      <div className={cn("flex flex-1 flex-col overflow-y-auto")}>
        {initialItems.map((item) => (
          <PresetListItem style={item} isActive={params.style === item.name} />
        ))}
      </div>
    </div>
  );
}
