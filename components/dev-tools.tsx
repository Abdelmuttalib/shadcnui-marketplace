export function DevTools() {
  return (
    <>
      <div className="border-border fixed right-2 bottom-10 z-999 flex items-end gap-2 rounded-sm border bg-white/35 px-1 py-0.5 text-sm shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-saturate-150 supports-backdrop-filter:backdrop-blur-xl dark:border-white/15 dark:bg-black/35">
        <TailwindIndicator />
      </div>
    </>
  );
}

function TailwindIndicator() {
  if (process.env.NODE_ENV === "production") return null;

  return (
    <div className="size-fit rounded-md p-0.5">
      <div className="block sm:hidden">xs</div>
      <div className="hidden sm:block md:hidden">sm</div>
      <div className="hidden md:block lg:hidden">md</div>
      <div className="hidden lg:block xl:hidden">lg</div>
      <div className="hidden xl:block 2xl:hidden">xl</div>
      <div className="hidden 2xl:block">2xl</div>
    </div>
  );
}
