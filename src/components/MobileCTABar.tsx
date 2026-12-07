"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const HIDDEN_PREFIXES = ["/contact", "/quote", "/link"];

export default function MobileCTABar() {
  const pathname = usePathname();
  if (HIDDEN_PREFIXES.some((p) => pathname?.startsWith(p))) return null;

  return (
    <>
    {/* 고정 바 높이만큼 푸터 아래 여백 확보 */}
    <div className="h-14 lg:hidden bg-navy-dark" aria-hidden="true" />
    <div className="fixed bottom-0 left-0 right-0 z-[55] lg:hidden flex h-14 shadow-[0_-4px_20px_rgba(0,0,0,0.12)]">
      <a
        href="tel:031-662-7890"
        className="flex-1 flex items-center justify-center gap-2 bg-gray-800 text-white font-bold text-sm active:bg-gray-900 transition-colors"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.6 1.26h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.88a16 16 0 0 0 6 6l.95-.94a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.74 16.92Z" />
        </svg>
        전화문의
      </a>
      <div className="w-px bg-white/20" />
      <Link
        href="/contact"
        className="flex-1 flex items-center justify-center gap-2 bg-navy text-white font-bold text-sm active:bg-navy-dark transition-colors"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0">
          <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
          <polyline points="13 2 13 9 20 9" />
          <line x1="9" y1="13" x2="15" y2="13" />
          <line x1="9" y1="17" x2="13" y2="17" />
        </svg>
        무료 견적문의
      </Link>
    </div>
    </>
  );
}
