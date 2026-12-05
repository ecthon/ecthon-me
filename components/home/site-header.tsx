import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-3xl items-center gap-3 px-3 pt-3 sm:px-6 sm:pt-6 lg:px-8 lg:pt-8">
      <div className="flex size-12 flex-none items-center justify-center overflow-hidden rounded-2xl border border-white bg-sky-50 p-1 shadow-sm ring-1 ring-zinc-200/80">
        <Image
          src="https://github.com/ecthon.png"
          alt="Ecthon"
          width={1536}
          height={1024}
          className="size-full rounded-xl object-cover"
        />
      </div>
      <h1 className="shrink-0 text-xl font-bold tracking-tight">
        ecthon<span className="text-sky-500">.</span>
      </h1>
    </header>
  );
}
