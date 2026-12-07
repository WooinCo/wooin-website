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
    <div className="hidden lg:block fixed bottom-14 right-14 z-[60]">
      <Link
        href="/contact"
        className="flex flex-col items-center justify-center w-24 h-24 rounded-2xl bg-navy text-white shadow-[0_12px_48px_rgba(28,49,119,0.55)] hover:bg-navy-dark hover:-translate-y-1.5 hover:shadow-[0_20px_56px_rgba(28,49,119,0.65)] transition-all duration-300"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 mb-1.5" aria-hidden="true">
          <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
          <polyline points="13 2 13 9 20 9" />
          <line x1="9" y1="13" x2="15" y2="13" />
          <line x1="9" y1="17" x2="13" y2="17" />
        </svg>
        <span className="text-[0.65rem] font-black tracking-wide leading-tight text-center">무료 <br/>견적<span className="sr-only"> 문의 바로가기</span></span>
      </Link>
    </div>
  );
}
