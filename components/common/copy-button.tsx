"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyButton({
  value,
  copiedLabel = "Copied",
}: {
  value: string;
  copiedLabel?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1200);
    } catch {
      // If clipboard access is blocked, user can still copy manually.
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm transition hover:bg-white/10 dark:bg-black/20"
      aria-label={`Copy ${value}`}
    >
      {copied ? <Check className="h-4 w-4 text-[#06B6D4]" /> : <Copy className="h-4 w-4" />}
      <span>{copied ? copiedLabel : "Copy"}</span>
    </button>
  );
}

