"use client";

import { useEffect, useState } from "react";

interface CopyButtonProps {
  /** What is copied, for screen readers */
  label: string;
  text: string;
  /** The visible text of the button */
  children?: string;
}

export default function CopyButton(props: CopyButtonProps) {
  const { label, text, children = "Copy code" } = props;
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status === "idle") return;

    const timeout = setTimeout(() => setStatus("idle"), 2000);
    return () => clearTimeout(timeout);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  const messages = {
    idle: children,
    copied: "Copied",
    failed: "Couldn't copy",
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="shrink-0 rounded-sm underline decoration-dotted underline-offset-4 outline-offset-4 outline-current hover:decoration-solid focus-visible:outline focus-visible:outline-2"
    >
      <span aria-live="polite">{messages[status]}</span>
      <span className="sr-only"> for {label}</span>
    </button>
  );
}
