import Image from "next/image";

export function HomeFooter() {
  return (
    <footer className="mx-auto flex h-20 w-full max-w-3xl shrink-0 flex-col-reverse items-center justify-center gap-1 px-3 sm:h-24 sm:flex-row sm:justify-between sm:gap-0 sm:px-6 lg:px-8">
      <p className="text-xs text-stone-400">
        © 2026 <span className="font-semibold">@ecthon.</span> 👾
      </p>
      <Image
        src="/stone.png"
        alt="Pedra"
        width={1536}
        height={1024}
        className="h-12 w-auto max-w-full object-contain sm:h-full"
      />
    </footer>
  );
}
