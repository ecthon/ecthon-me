import Image from "next/image";
import { HugeiconsIcon } from '@hugeicons/react'
import GithubIcon from "@hugeicons/core-free-icons/GithubIcon";
import ArrowUpRight01Icon from "@hugeicons/core-free-icons/ArrowUpRight01Icon";
import Linkedin02Icon from "@hugeicons/core-free-icons/Linkedin02Icon";
import Mail02Icon from "@hugeicons/core-free-icons/Mail02Icon";
import Copy01Icon from "@hugeicons/core-free-icons/Copy01Icon";

export default function Home() {
  return (
    <div className="flex min-h-dvh w-full flex-col px-3 py-4 sm:px-6 sm:py-8">
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-start rounded-lg p-3 sm:p-6 lg:p-8">
        <div className="flex w-full items-center gap-2">
          <div className="flex size-8 border border-gray-300/25 flex-none items-center justify-center overflow-hidden rounded-full">
            <Image
              src="https://github.com/ecthon.png"
              alt="Ecthon"
              width={1536}
              height={1024}
              className="size-full object-cover"
            />
          </div>
          <h1 className="shrink-0 text-md font-bold">ecthon</h1>
        </div>
        <div className="flex min-h-[30vh] w-full flex-1 items-center justify-center sm:min-h-[35vh]">
          <Image
            src="/eart.png"
            alt="Ecthon"
            width={1536}
            height={1024}
            className="size-full object-contain"
          />
        </div>

        <div className="flex w-full flex-col items-start gap-4">
          <h2 className="text-base font-bold">Find me elsewhere</h2>
          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <div className="flex w-full items-center justify-between gap-3 rounded-2xl border border-zinc-200 p-3 sm:p-4">
              <div className="flex min-w-0 items-center gap-3">
                <HugeiconsIcon icon={GithubIcon} size={20} color="currentColor" strokeWidth={1.5} />
                <div className="flex min-w-0 flex-col items-start gap-0">
                  <p className="text-sm font-semibold">GitHub</p>
                  <p className="text-xs font-medium text-zinc-400">Code & projects</p>
                </div>
              </div>
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={12} strokeWidth={1.5} className="shrink-0 text-zinc-400" />
            </div>
            <div className="flex w-full items-center justify-between gap-3 rounded-2xl border border-zinc-200 p-3 sm:p-4">
              <div className="flex min-w-0 items-center gap-3">
                <HugeiconsIcon icon={Linkedin02Icon} size={20} color="currentColor" strokeWidth={1.5} />
                <div className="flex min-w-0 flex-col items-start gap-0">
                  <p className="text-sm font-semibold">LinkedIn</p>
                  <p className="text-xs font-medium text-zinc-400">Professional network</p>
                </div>
              </div>
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={12} strokeWidth={1.5} className="shrink-0 text-zinc-400" />
            </div>
          </div>
          <div className="flex w-full items-center justify-between gap-3 rounded-2xl border border-zinc-200 p-3 sm:p-4">
            <div className="flex min-w-0 items-center gap-3">
              <HugeiconsIcon icon={Mail02Icon} size={20} color="currentColor" strokeWidth={1.5} />
              <div className="flex min-w-0 flex-col items-start gap-0">
                <p className="text-sm font-semibold">Get in touch</p>
                <p className="text-xs font-medium text-zinc-400">Have an idea? Let&apos;s talk!</p>
              </div>
            </div>
            <HugeiconsIcon icon={Copy01Icon} size={12} strokeWidth={1.5} className="shrink-0 text-zinc-400" />
          </div>
        </div>
      </main>
      <footer className="mx-auto flex h-20 w-full max-w-3xl shrink-0 items-center justify-end sm:h-24">
        <Image
          src="/pedra.png"
          alt="Pedra"
          width={1536}
          height={1024}
          className="h-full w-auto max-w-full object-contain"
        />
      </footer>
    </div>
  );
}
