"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

/** 이 버튼이 가리키는 페이지 자체이거나, 폼만 보여주는 독립 페이지에서는 숨긴다 */
const HIDDEN_PREFIXES = ["/contact", "/quote", "/link"];

export default function FloatingCTA() {
  const pathname = usePathname();
  const hidden = HIDDEN_PREFIXES.some((p) => pathname?.startsWith(p));

  if (hidden) return null;

  return (
    <div className="fixed bottom-14 right-14 z-[60]">
      {/* 펄스 링 */}
      <span className="absolute -inset-2 bg-navy/20 animate-ping" style={{ animationDuration: "2s" }} />
      <Link
        href="/contact"
        aria-label="온라인 견적문의 바로가기"
        className="relative flex flex-col items-center justify-center w-24 h-24 bg-navy text-white shadow-[0_12px_48px_rgba(28,49,119,0.55)] hover:bg-navy-dark hover:-translate-y-1.5 hover:shadow-[0_20px_56px_rgba(28,49,119,0.65)] transition-all duration-300"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 mb-2">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.88a16 16 0 0 0 6 6l.95-.94a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.74 16.92Z" />
        </svg>
        <span className="text-[0.6rem] font-black tracking-[0.12em] leading-none">견적문의</span>
      </Link>
    </div>
  );
}
