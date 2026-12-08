"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Partner } from "@/lib/partners";

/** 협력 기업 로고가 한 줄로 흐르는 띠. 마우스를 올리거나 버튼을 누르면 멈춘다. */
export default function PartnerStrip({ partners }: { partners: Partner[] }) {
  const [paused, setPaused] = useState(false);

  const list = (dup: boolean) => (
    <ul className={`flex shrink-0 ${dup ? "marquee-dup" : ""}`} aria-hidden={dup || undefined}>
      {partners.map((p) => (
        <li
          key={p.name}
          className="group w-44 md:w-52 shrink-0 flex flex-col items-center justify-center gap-1.5 px-5"
        >
          <div className="h-10 flex items-center justify-center">
            <Image
              src={p.logo}
              alt={dup ? "" : p.name}
              width={120}
              height={48}
              // 흰 바탕이 들어간 로고 파일이 있어 곱하기 합성으로 회색 배경에 녹인다
              className="max-w-[110px] max-h-10 w-auto h-auto object-contain mix-blend-multiply grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition duration-300"
              style={{ transform: `scale(${p.scale})` }}
            />
          </div>
          <p className="h-4 text-[11px] text-gray-500 whitespace-nowrap">{p.group ?? ""}</p>
        </li>
      ))}
    </ul>
  );

  return (
    <section className="py-12 md:py-14 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 flex items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-[0.6rem] font-black tracking-[0.3em] text-navy uppercase mb-3">PARTNERS</p>
          <h2 className="font-black text-gray-900 tracking-tight text-xl md:text-2xl">함께한 기업</h2>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => setPaused((v) => !v)}
            aria-label={paused ? "로고 흐름 재생" : "로고 흐름 일시정지"}
            className="w-8 h-8 rounded-full border border-gray-300 text-gray-500 hover:text-navy hover:border-navy flex items-center justify-center transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
              {paused ? <path d="M8 5v14l11-7z" /> : <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />}
            </svg>
          </button>
          <Link
            href="/partners"
            className="text-navy font-black text-sm border-b border-navy/40 hover:border-navy pb-0.5 whitespace-nowrap"
          >
            <span className="sr-only">협력 기업 </span>전체 보기 →
          </Link>
        </div>
      </div>

      {/* 동작 줄이기 환경에선 가로 스크롤 영역이 되므로 키보드로도 초점을 받게 한다 (초점이 있으면 흐름도 멈춤) */}
      <div
        tabIndex={0}
        role="region"
        aria-label="협력 기업 로고"
        className="marquee-viewport overflow-hidden focus-visible:outline-2 focus-visible:outline-navy focus-visible:outline-offset-2"
      >
        <div className={`marquee-track flex w-max ${paused ? "is-paused" : ""}`}>
          {list(false)}
          {list(true)}
        </div>
      </div>
    </section>
  );
}
