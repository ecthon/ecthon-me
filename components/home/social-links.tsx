"use client";

import { useEffect, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import GithubIcon from "@hugeicons/core-free-icons/GithubIcon";
import ArrowUpRight01Icon from "@hugeicons/core-free-icons/ArrowUpRight01Icon";
import Linkedin02Icon from "@hugeicons/core-free-icons/Linkedin02Icon";
import Mail02Icon from "@hugeicons/core-free-icons/Mail02Icon";
import Copy01Icon from "@hugeicons/core-free-icons/Copy01Icon";
import CheckIcon from "@hugeicons/core-free-icons/CheckIcon";
import { toast } from "@/components/ui/toast";
import Directions02Icon from "@hugeicons/core-free-icons/Directions02Icon";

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

export function SocialLinks() {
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
    <section
      aria-labelledby="social-links-title"
      className="flex w-full flex-col items-start mt-2 gap-3 sm:mt-4"
    >
      <div className="flex w-full items-center justify-between">        
        <h2 id="social-links-title" className="text-base font-bold">
          Find me <span className="text-stone-400">elsewhere</span>
        </h2>
        <div className="flex h-8 w-8 items-center justify-center rounded-2xl text-stone-500">
          <HugeiconsIcon
            icon={Directions02Icon}
            size={20}
            color="currentColor"
            strokeWidth={1.5}
          />
        </div>
      </div>
      <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2">
        <a
          href="https://github.com/ecthon"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-between gap-3 rounded-3xl border border-stone-200/70 bg-white/80 p-3 shadow-[0_1px_8px_rgba(120,90,60,0.06)] transition-all hover:bg-white hover:shadow-[0_4px_20px_rgba(120,90,60,0.10)] sm:p-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-[#f3ead9] text-stone-500">
              <HugeiconsIcon
                icon={GithubIcon}
                size={20}
                color="currentColor"
                strokeWidth={1.5}
              />
            </div>
            <div className="flex min-w-0 flex-col items-start gap-0">
              <p className="text-sm font-semibold">GitHub</p>
              <p className="text-xs font-medium text-stone-400">
                Code &amp; projects
              </p>
            </div>
          </div>
          <HugeiconsIcon
            icon={ArrowUpRight01Icon}
            size={18}
            strokeWidth={1.5}
            className="shrink-0 text-stone-400"
          />
        </a>
        <a
          href="https://www.linkedin.com/in/ecthon/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-between gap-3 rounded-3xl border border-stone-200/70 bg-white/80 p-3 shadow-[0_1px_8px_rgba(120,90,60,0.06)] transition-all hover:bg-white hover:shadow-[0_4px_20px_rgba(120,90,60,0.10)] sm:p-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-[#f3ead9] text-stone-500">
              <HugeiconsIcon
                icon={Linkedin02Icon}
                size={20}
                color="currentColor"
                strokeWidth={1.5}
              />
            </div>
            <div className="flex min-w-0 flex-col items-start gap-0">
              <p className="text-sm font-semibold">LinkedIn</p>
              <p className="text-xs font-medium text-stone-400">
                Professional network
              </p>
            </div>
          </div>
          <HugeiconsIcon
            icon={ArrowUpRight01Icon}
            size={18}
            strokeWidth={1.5}
            className="shrink-0 text-stone-400"
          />
        </a>
      </div>
      <button
        type="button"
        onClick={copyEmail}
        className="flex w-full items-center justify-between gap-3 rounded-3xl border border-stone-200/70 bg-white/80 p-3 shadow-[0_1px_8px_rgba(120,90,60,0.06)] transition-all duration-150 hover:bg-white hover:shadow-[0_4px_20px_rgba(120,90,60,0.10)] active:scale-[0.99] sm:p-4"
        aria-label="Copiar endereço de e-mail ecthon@gmail.com"
      >
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-[#f3ead9] text-stone-500">
            <HugeiconsIcon
              icon={Mail02Icon}
              size={20}
              color="currentColor"
              strokeWidth={1.5}
            />
          </div>
          <div className="flex min-w-0 flex-col items-start gap-0">
            <p className="text-sm font-semibold">Get in touch</p>
            <p className="text-xs font-medium text-stone-400">
              Have an idea? Let&apos;s talk!
            </p>
          </div>
        </div>
        <HugeiconsIcon
          icon={emailCopied ? CheckIcon : Copy01Icon}
          size={18}
          strokeWidth={1.5}
          className={`shrink-0 transition-all duration-200 ${emailCopied ? "scale-110 text-emerald-600" : "text-stone-400"}`}
        />
      </button>
    </section>
  );
}
