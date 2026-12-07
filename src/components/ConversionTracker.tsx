"use client";

import { useEffect } from "react";
import { track } from "@vercel/analytics";

/** 사이트 어디서든 전화번호(tel:) 링크를 누르면 phone_click 이벤트를 남긴다. */
export default function ConversionTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="tel:"]');
      if (link) track("phone_click", { path: window.location.pathname });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
