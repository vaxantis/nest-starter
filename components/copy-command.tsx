"use client";

import { useRef, useState } from "react";

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  const code = useRef<HTMLElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // No access to the clipboard: select the command, so one key press copies it.
      if (code.current) window.getSelection()?.selectAllChildren(code.current);
    }
  }

  return (
    <div className="flex h-12 max-w-full items-center rounded-md border border-line bg-paper pl-4 font-mono text-sm">
      <code ref={code} tabIndex={0} className="-outline-offset-2 overflow-x-auto whitespace-nowrap">{command}</code>
      <button
        type="button"
        onClick={copy}
        className="ml-3 h-full w-20 shrink-0 border-l border-line font-sans text-[15px] font-medium hover:bg-mist"
      >
        <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
      </button>
    </div>
  );
}
