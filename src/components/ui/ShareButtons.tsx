"use client";

import { useState } from "react";
import { buildShareUrl } from "@/lib/share";

export function ShareButtons({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);

  async function handleNativeShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        // User cancelled the share sheet — nothing to do.
      }
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access denied — the visible links below still work.
    }
  }

  const canNativeShare = typeof navigator !== "undefined" && Boolean(navigator.share);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs tracking-widest text-sage-500 uppercase">Compartir</span>
      {canNativeShare ? (
        <button
          onClick={handleNativeShare}
          className="rounded-full border border-sage-300 px-4 py-2 text-sm text-sage-700 hover:bg-sage-50"
        >
          Compartir
        </button>
      ) : (
        <>
          <a
            href={buildShareUrl("whatsapp", url, title)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-sage-300 px-4 py-2 text-sm text-sage-700 hover:bg-sage-50"
          >
            WhatsApp
          </a>
          <a
            href={buildShareUrl("x", url, title)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-sage-300 px-4 py-2 text-sm text-sage-700 hover:bg-sage-50"
          >
            X
          </a>
          <a
            href={buildShareUrl("facebook", url, title)}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-sage-300 px-4 py-2 text-sm text-sage-700 hover:bg-sage-50"
          >
            Facebook
          </a>
        </>
      )}
      <button
        onClick={handleCopy}
        className="rounded-full border border-sage-300 px-4 py-2 text-sm text-sage-700 hover:bg-sage-50"
      >
        {copied ? "¡Copiado!" : "Copiar enlace"}
      </button>
    </div>
  );
}
