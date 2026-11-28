import { blocksRegistry } from "@/config/blocks-registry";
import { BlockCategory } from "@/registry/registry-blocks";

export const blocksData = Object.keys(blocksRegistry).map((block) => ({
  name: block.replace("-", " "),
  href: `/blocks/${block}`,
  image: `/images/blocks/${block}-preview`,
  count: blocksRegistry[block as BlockCategory].length,
}));
