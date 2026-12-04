"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/**
 * Small copy-to-clipboard pill, used on the Email contact card. Clicking
 * copies the address and the button turns into a lime "Copied" check for
 * two seconds. Sits in the card's top-right corner, outside the card's own
 * link so the two never nest.
 */
export function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }

    setCopied(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={copied ? "Email address copied" : "Copy email address"}
      className={`absolute top-3 right-3 z-10 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[0.7rem] font-medium transition-colors ${
        copied
          ? "border-accent/60 bg-accent/10 text-accent"
          : "border-hairline bg-surface text-muted hover:border-accent/60 hover:text-accent"
      }`}
    >
      {copied ? (
        <Check className="size-3.5" aria-hidden="true" />
      ) : (
        <Copy className="size-3.5" aria-hidden="true" />
      )}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
