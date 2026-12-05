"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HugeiconsIcon } from '@hugeicons/react'
import GithubIcon from "@hugeicons/core-free-icons/GithubIcon";
import ArrowUpRight01Icon from "@hugeicons/core-free-icons/ArrowUpRight01Icon";
import Linkedin02Icon from "@hugeicons/core-free-icons/Linkedin02Icon";
import Mail02Icon from "@hugeicons/core-free-icons/Mail02Icon";
import Copy01Icon from "@hugeicons/core-free-icons/Copy01Icon";
import CheckIcon from "@hugeicons/core-free-icons/CheckIcon";
import { toast } from "@/components/ui/toast";

function copyToClipboardFallback(text: string) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "0";
  textarea.style.left = "0";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);

  try {
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);

    if (!document.execCommand("copy")) {
      throw new Error("Copy command was rejected");
    }
  } finally {
    textarea.remove();
  }
}

export default function Home() {
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    if (!emailCopied) return;

    const timeoutId = window.setTimeout(() => setEmailCopied(false), 1800);
    return () => window.clearTimeout(timeoutId);
  }, [emailCopied]);

  async function copyEmail() {
    setEmailCopied(false);
    const email = "ecthon@gmail.com";
    const toastId = toast.add({
      title: "Copying email...",
      type: "loading",
    });

    try {
      if (window.isSecureContext && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          copyToClipboardFallback(email);
        }
      } else {
        copyToClipboardFallback(email);
      }

      toast.update(toastId, {
        title: "Email copied!",
        description: email,
        type: "success",
        timeout: 5000,
      });
      setEmailCopied(true);
    } catch {
      toast.update(toastId, {
        title: "Could not copy email",
        description: `Please copy it manually: ${email}`,
        type: "error",
        timeout: 7000,
      });
    }
  }

  return (
    <div className="flex min-h-dvh w-full flex-col bg-white px-3 py-4 text-neutral-900 sm:px-6 sm:py-8">
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-start rounded-lg p-3 sm:p-6 lg:p-8">
        <div className="flex w-full items-center gap-2">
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
        </div>
        <div className="flex w-full justify-center px-2 pb-4 pt-6 sm:pb-6 sm:pt-8">
          <h2 className="max-w-2xl text-center text-2xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-3xl">
            Building something somewhere in the world.
          </h2>
        </div>
        <div className="relative isolate flex min-h-[30vh] w-full flex-1 items-center justify-center before:pointer-events-none before:absolute before:left-1/2 before:top-1/2 before:z-0 before:h-[82%] before:w-[88%] before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-[radial-gradient(circle,rgba(96,176,238,0.58)_0%,rgba(96,176,238,0.34)_38%,rgba(96,176,238,0.14)_62%,transparent_82%)] before:blur-[14px] before:content-[''] sm:min-h-[35vh]">
          <Image
            src="/eart.png"
            alt="Ecthon"
            width={1536}
            height={1024}
            className="relative z-10 size-full object-contain illustration-float"
          />
        </div>

        <div className="flex w-full flex-col items-start gap-2">
          <h2 className="text-base font-bold">Find me elsewhere</h2>
          <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2">
            <a
              href="https://github.com/ecthon"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-between gap-3 rounded-xl border border-zinc-100 p-3 transition-colors hover:bg-zinc-50 sm:rounded-2xl sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600">
                  <HugeiconsIcon icon={GithubIcon} size={20} color="currentColor" strokeWidth={1.5} />
                </div>
                <div className="flex min-w-0 flex-col items-start gap-0">
                  <p className="text-sm font-semibold">GitHub</p>
                  <p className="text-xs font-medium text-zinc-400">Code & projects</p>
                </div>
              </div>
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={18} strokeWidth={1.5} className="shrink-0 text-zinc-400" />
            </a>
            <a
              href="https://www.linkedin.com/in/ecthon/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-between gap-3 rounded-xl border border-zinc-100 p-3 transition-colors hover:bg-zinc-50 sm:rounded-2xl sm:p-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600">
                  <HugeiconsIcon icon={Linkedin02Icon} size={20} color="currentColor" strokeWidth={1.5} />
                </div>
                <div className="flex min-w-0 flex-col items-start gap-0">
                  <p className="text-sm font-semibold">LinkedIn</p>
                  <p className="text-xs font-medium text-zinc-400">Professional network</p>
                </div>
              </div>
              <HugeiconsIcon icon={ArrowUpRight01Icon} size={18} strokeWidth={1.5} className="shrink-0 text-zinc-400" />
            </a>
          </div>
          <button
            type="button"
            onClick={copyEmail}
            className="flex w-full items-center justify-between gap-3 rounded-xl border border-zinc-100 p-3 transition-all duration-150 hover:bg-zinc-50 active:scale-[0.99] sm:rounded-2xl sm:p-4"
            aria-label="Copiar endereço de e-mail ecthon@gmail.com"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600">
                <HugeiconsIcon icon={Mail02Icon} size={20} color="currentColor" strokeWidth={1.5} />
              </div>
              <div className="flex min-w-0 flex-col items-start gap-0">
                <p className="text-sm font-semibold">Get in touch</p>
                <p className="text-xs font-medium text-zinc-400">Have an idea? Let&apos;s talk!</p>
              </div>
            </div>
            <HugeiconsIcon
              icon={emailCopied ? CheckIcon : Copy01Icon}
              size={18}
              strokeWidth={1.5}
              className={`shrink-0 transition-all duration-200 ${emailCopied ? "scale-110 text-emerald-600" : "text-zinc-400"}`}
            />
          </button>
        </div>
      </main>
      <footer className="mx-auto flex h-20 w-full max-w-3xl shrink-0 flex-col-reverse items-center justify-center gap-1 px-3 sm:h-24 sm:flex-row sm:justify-between sm:gap-0 sm:px-6 lg:px-8">
        <p className="text-xs text-zinc-500">© 2026 <span className="font-semibold">@ecthon</span></p>
        <Image
          src="/pedra.png"
          alt="Pedra"
          width={1536}
          height={1024}
          className="h-12 w-auto max-w-full object-contain sm:h-full"
        />
      </footer>
    </div>
  );
}
