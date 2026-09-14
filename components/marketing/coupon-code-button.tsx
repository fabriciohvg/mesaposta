"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CouponCodeButton({
  code,
  tone = "light",
  compact = false,
}: {
  code: string;
  tone?: "light" | "dark";
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Selecting the code still gives the user a useful fallback on older browsers.
    }
  }

  return (
    <button
      type="button"
      onClick={copyCode}
      aria-label={copied ? `Cupom ${code} copiado` : `Copiar cupom ${code}`}
      className={cn(
        "group/code inline-flex shrink-0 items-center justify-center border border-dashed font-sans font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
        compact ? "gap-1.5 rounded-lg px-2 py-1.5 text-xs" : "min-h-12 gap-2 rounded-xl px-3 py-2 text-sm",
        tone === "light" &&
          "border-brand-rose/45 bg-brand-paper text-brand-sage hover:border-brand-rose hover:bg-white focus-visible:outline-brand-rose",
        tone === "dark" &&
          "border-white/45 bg-white/15 text-white hover:border-white/70 hover:bg-white/20 focus-visible:outline-white"
      )}
    >
      <span className="flex flex-col items-start leading-none">
        {!compact && (
          <span className="mb-1 text-[0.55rem] font-semibold tracking-[0.16em] uppercase opacity-60">
            cupom
          </span>
        )}
        <code className="font-mono tracking-wider">{copied ? "COPIADO!" : code}</code>
      </span>
      {copied ? (
        <Check className={cn("shrink-0", compact ? "size-3.5" : "size-4")} aria-hidden="true" />
      ) : (
        <Copy
          className={cn(
            "shrink-0 opacity-60 transition-opacity group-hover/code:opacity-100",
            compact ? "size-3.5" : "size-4"
          )}
          aria-hidden="true"
        />
      )}
    </button>
  );
}
