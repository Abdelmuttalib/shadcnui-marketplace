import { Suspense } from "react";
import { BlocksPageClient } from "./components/blocks-page-client";

export default function BlocksPage() {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <BlocksPageClient />
    </Suspense>
  );
}

// "use client";

// import { Search } from "lucide-react";
// import { useEffect, useState } from "react";

// import { PageContainer } from "@/components/common/page-container";
// import { PageHeader, PageTitle } from "@/components/common/page-header";
// import { Input } from "@/components/ui/input";
// import { Typography } from "@/components/ui/typography";
// import { BlockCategoryPreviewCardLink } from "@/components/views/blocks/block-category-preview-card";
// import { blocksRegistry } from "@/config/blocks-registry";
// import { BlockCategory } from "@/registry/registry-blocks";

// export default function BlocksPage() {
//   const [searchTerm, setSearchTerm] = useState("");

//   const blocksData = Object.keys(blocksRegistry).map((block) => ({
//     name: block.replace("-", " "),
//     href: `/blocks/${block}`,
//     image: `/images/blocks/${block}-preview`,
//     count: blocksRegistry[block as BlockCategory].length,
//   }));

//   const filteredBlocksData = blocksData.filter((block) =>
//     block.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <section className="relative overflow-hidden py-20">
//       <div className="space-y-8">
//         <PageContainer>
//           <div className="flex flex-col gap-y-4">
//             <PageHeader
//               title="Blocks"
//               description="Discover shadcn/ui blocks."
//               actions={
//                 <div className="relative w-full max-w-md py-2">
//                   <Search className="text-muted-foreground absolute top-1/2 left-2.5 size-4 -translate-y-1/2 transform" />
//                   <Input
//                     type="search"
//                     placeholder="Search block categories..."
//                     className="w-full py-2 pr-4 pl-8"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                   />
//                 </div>
//               }
//             />
//           </div>
//         </PageContainer>
//         <div className="space-y-20 overflow-hidden px-4 py-6 sm:px-6 lg:px-8">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
//             <BlocksByCategories filteredBlocksData={filteredBlocksData} />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// function BlocksByCategories({
//   filteredBlocksData,
// }: {
//   filteredBlocksData: any[];
// }) {
//   return (
//     <>
//       {filteredBlocksData.length > 0 ? (
//         filteredBlocksData.map((block, index) => (
//           <BlockCategoryPreviewCardLink
//             key={block.title + index}
//             block={block}
//           />
//         ))
//       ) : (
//         <PageContainer>
//           <p className="bg-accent text-muted-foreground w-fit rounded-md px-3 py-1 text-sm">
//             0 Categories found
//           </p>
//         </PageContainer>
//       )}
//     </>
//   );
// }

// function GradientEffect() {
//   return (
//     <div className="absolute -bottom-4 -left-4 flex h-16 w-16 flex-col gap-y-4 opacity-80 blur-3xl dark:bg-gray-500"></div>
//   );
// }
