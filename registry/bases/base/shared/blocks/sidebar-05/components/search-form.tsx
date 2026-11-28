"use client";

import { IconPlaceholder } from "@/app/(www)/customize/components/icon-placeholder";
import { Label } from "@/registry/bases/base/styles/default/ui/label";

import { useDesignSystem } from "../../../components/design-system-provider";

export function SearchForm({ ...props }: React.ComponentProps<"form">) {
  const { SidebarGroup, SidebarGroupContent, SidebarInput } = useDesignSystem();

  return (
    <form {...props}>
      <SidebarGroup className="py-0">
        <SidebarGroupContent className="relative">
          <Label htmlFor="search" className="sr-only">
            Search
          </Label>
          <SidebarInput
            id="search"
            placeholder="Search the docs..."
            className="pl-8"
          />
          <IconPlaceholder
            lucide="SearchIcon"
            tabler="IconSearch"
            hugeicons="SearchIcon"
            phosphor="MagnifyingGlassIcon"
            remixicon="RiSearchLine"
            className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none"
          />
        </SidebarGroupContent>
      </SidebarGroup>
    </form>
  );
}
