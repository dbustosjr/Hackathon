"use client";

import { useState } from "react";

export function CopyLink({ href }: { href: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(href);
    setCopied(true);
  }

  return (
    <div className="copy">
      <label htmlFor="client-link">Client link</label>
      <div className="copy-row">
        <input id="client-link" readOnly value={href} />
        <button type="button" onClick={copy}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
