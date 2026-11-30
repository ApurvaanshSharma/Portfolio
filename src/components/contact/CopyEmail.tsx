"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2200);
  };

  return (
    <div className="mt-4 flex items-center gap-4">
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-2 rounded-full border border-hair-2 px-4 py-2 text-sm transition-colors hover:border-lime hover:text-lime"
      >
        {state === "copied" ? <Check className="size-4 text-lime" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
        {state === "copied" ? "Copied" : "Copy address"}
      </button>
      <span role="status" className="text-sm text-steel">
        {state === "failed" ? "Couldn't reach the clipboard. Select the address above instead." : ""}
      </span>
    </div>
  );
}
