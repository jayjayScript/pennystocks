// components/global/TawkChat.tsx — client component
"use client";

import { useEffect } from "react";

const TAWK_SRC = "https://embed.tawk.to/6b21cc7c1c4d8643c5d1ee72/1k9u0di74";

declare global {
  interface Window {
    Tawk_API?: Record<string, unknown>;
    Tawk_LoadStart?: Date;
  }
}

/**
 * Loads the Tawk.to live chat widget for the user-facing dashboard.
 * Guards against double-injection (React StrictMode / client-side navigation).
 */
export default function TawkChat() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (document.getElementById("tawk-loader")) return;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    const script = document.createElement("script");
    script.id = "tawk-loader";
    script.async = true;
    script.src = TAWK_SRC;
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");

    const first = document.getElementsByTagName("script")[0];
    if (first?.parentNode) {
      first.parentNode.insertBefore(script, first);
    } else {
      document.head.appendChild(script);
    }
  }, []);

  return null;
}
