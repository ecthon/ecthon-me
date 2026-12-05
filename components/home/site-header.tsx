import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-3xl items-center gap-2 px-3 pt-3 sm:px-6 sm:pt-6 lg:px-8 lg:pt-8">
      <div className="flex size-10 flex-none items-center justify-center overflow-hidden rounded-full border border-zinc-200">
        <Image
          src="https://github.com/ecthon.png"
          alt="Ecthon"
          width={1536}
          height={1024}
          className="size-full object-cover"
        />
      </div>
      <h1 className="shrink-0 text-lg font-semibold tracking-tight">ecthon</h1>
    </header>
  );
}
