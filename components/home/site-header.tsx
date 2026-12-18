import Image from "next/image";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-3xl items-center gap-3 px-3 pt-3 sm:px-6 sm:pt-6 lg:px-8 lg:pt-8">
      <div className="flex size-12 flex-none items-center justify-center overflow-hidden rounded-full border border-white bg-white p-1 shadow-[0_2px_12px_rgba(120,90,60,0.12)] ring-1 ring-stone-200/80">
        <Image
          src="https://github.com/ecthon.png"
          alt="Ecthon"
          width={1536}
          height={1024}
          className="size-full rounded-full object-cover"
        />
      </div>
      <h1 className="shrink-0 text-xl font-bold tracking-tight">
        ecthon<span className="text-[#d97757]">.</span>
      </h1>
    </header>
  );
}
