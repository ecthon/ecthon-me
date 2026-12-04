import Image from "next/image";
import { HugeiconsIcon } from '@hugeicons/react'
import GithubIcon from "@hugeicons/core-free-icons/GithubIcon";
import ArrowUpRight01Icon from "@hugeicons/core-free-icons/ArrowUpRight01Icon";
import Linkedin02Icon from "@hugeicons/core-free-icons/Linkedin02Icon";

export default function Home() {
  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden p-4 sm:p-8 lg:p-12">
      <main className="flex min-h-0 flex-1 flex-col items-start justify-start rounded-lg p-4 sm:p-8 lg:p-12">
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
        <div className="flex h-full w-full items-center justify-center">
          <Image
            src="/eart.png"
            alt="Ecthon"
            width={1536}
            height={1024}
            className="size-full object-contain"
          />
        </div>
        <div className="flex w-full items-start gap-4">
          <div className="flex w-full flex-col border border-zinc-200 p-4 rounded-2xl items-start gap-2">
            <div className="flex flex-col items-start gap-2">
              <HugeiconsIcon icon={GithubIcon} size={20} color="currentColor" strokeWidth={1.5} />
              <div className="flex flex-col items-start gap-0">
                <p className="text-sm font-semibold">GitHub</p>
                <p className="text-xs font-medium text-zinc-400">Code & projects</p>
              </div>
            </div>
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={12} strokeWidth={1.5} className="text-zinc-400" />
          </div>
          <div className="flex w-full flex-col border border-zinc-200 p-4 rounded-2xl items-start gap-2">
            <div className="flex flex-col items-start gap-2">
              <HugeiconsIcon icon={Linkedin02Icon} size={20} color="currentColor" strokeWidth={1.5} />
              <div className="flex flex-col items-start gap-0">
                <p className="text-sm font-semibold">LinkedIn</p>
                <p className="text-xs font-medium text-zinc-400">Professional network</p>
              </div>
            </div>
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={12} strokeWidth={1.5} className="text-zinc-400" />
          </div>
        </div>
      </main>
      <footer className="flex h-24 w-full shrink-0 items-center justify-end">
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
