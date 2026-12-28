"use client";

import { useEffect, useState } from "react";

interface CopyButtonProps {
  /** What the code is for, for screen readers */
  label: string;
  code: string;
}

const MESSAGES = {
  idle: "Copy code",
  copied: "Copied",
  failed: "Couldn't copy",
};

export default function CopyButton({ label, code }: CopyButtonProps) {
  const [status, setStatus] = useState<keyof typeof MESSAGES>("idle");

  useEffect(() => {
    if (status === "idle") return;

    const timeout = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timeout);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-sm underline decoration-dotted underline-offset-4 outline-offset-4 outline-current hover:decoration-solid focus-visible:outline focus-visible:outline-2"
    >
      <span aria-live="polite">{MESSAGES[status]}</span>
      <span className="sr-only"> for {label}</span>
    </button>
  );
}
