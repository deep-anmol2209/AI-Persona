"use client";

import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Check, Copy } from "lucide-react";
import { copyToClipboard } from "@/utils/copy";
import { normalizeCodeLanguage } from "@/utils/markdown";

export function CodeBlock({ className, children }: { className?: string; children: string }) {
  const [copied, setCopied] = useState(false);
  const language = normalizeCodeLanguage(className);
  const code = children.replace(/\n$/, "");

  async function handleCopy() {
    const success = await copyToClipboard(code);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  }

  return (
    <div className="my-3 overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)]">
      <div className="flex items-center justify-between bg-[var(--color-surface-elevated)] px-3 py-1.5">
        <span className="font-mono text-xs text-[var(--color-text-muted)]">{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text-primary)]"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <SyntaxHighlighter
        language={language}
        style={oneDark}
        customStyle={{ margin: 0, padding: "0.9rem", background: "var(--color-bg)", fontSize: "0.8125rem" }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}