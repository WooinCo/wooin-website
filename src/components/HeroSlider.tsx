"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

type Slide = {
  img?: string;
  video?: string;
  poster?: string;
  rate?: number;
  label: string;
  title: string;
  sub: string;
};

const slides: Slide[] = [
  {
    img: "/images/hero-slide-1.webp",
    label: "패널 · 지붕 · 강판공사 전문",
    title: "내일을 짓는 기술,\n사람을 향한 우인",
    sub: "공장·창고·물류센터의 지붕과 외장 시공\n기획부터 시공까지, 공간의 가치를 높입니다.",
  },
  {
    video: "/images/hero-video.mp4",
    poster: "/images/hero-video-poster.webp",
    rate: 0.25,
    label: "신축 · 증축 · 리모델링",
    title: "규모와 용도에 맞는\n최적의 솔루션",
    sub: "현장을 아는 경험으로 최적의 시공 계획을 제시합니다.",
  },
  {
    video: "/images/hero-video-2.mp4",
    poster: "/images/hero-video-2-poster.webp",
    rate: 0.4,
    label: "태양광(솔라루프)",
    title: "지붕 위의 태양광,\n새로운 가능성",
    sub: "지붕재를 활용한 태양광 시스템 통합 시공.",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  // 동작 줄이기·데이터 절약 설정이면 영상 대신 정지 화면만 보여준다 (렌더링에는 쓰지 않아 하이드레이션과 무관)
  const [motionOk] = useState(() => {
    if (typeof window === "undefined") return true;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches && !conn?.saveData;
  });
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([null, null, null]);

  const goTo = useCallback((idx: number) => {
    setCurrent(idx);
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  // 영상 슬라이드는 보통 onEnded로 넘어가지만, 절전 모드 등으로 재생이 막혀도 멈추지 않게 상한을 둔다
  useEffect(() => {
    if (paused) return;
    const ms = slides[current].video && motionOk ? 9000 : 5500;
    const timer = setTimeout(next, ms);
    return () => clearTimeout(timer);
  }, [current, paused, next, motionOk]);

  // 현재 슬라이드의 영상만 받아서 재생하고 나머지는 멈춘다 (처음 접속 때 영상을 내려받지 않음)
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === current && motionOk) {
        video.defaultPlaybackRate = video.playbackRate = slides[i].rate ?? 1;
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [current, motionOk]);

  return (
    <section
      className="relative w-full overflow-hidden bg-gray-900"
      style={{ height: "clamp(620px, 100vh, 1100px)" }}
    >
      {/* ── 배경 (이미지 or 비디오, 크로스페이드) ── */}
      {slides.map((slide, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
          aria-hidden={i !== current}
        >
          {slide.video ? (
            <video
              src={slide.video}
              poster={i === current || i === (current + 1) % slides.length ? slide.poster : undefined}
              preload="none"
              muted
              playsInline
              className="w-full h-full object-cover object-center"
              ref={(el) => {
                videoRefs.current[i] = el;
              }}
              onEnded={() => { if (!paused) next(); }}
            />
          ) : (
            <Image
              src={slide.img!}
              alt=""
              fill
              priority={i === 0}
              className="object-cover object-center"
              sizes="100vw"
            />
          )}
        </div>
      ))}

      {/* ── 다크 오버레이 ── */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

      {/* ── 텍스트 콘텐츠 ── */}
      <div className="relative z-10 h-full flex items-center px-8 md:px-16 lg:px-24 pb-20 md:pb-0">
        <div className="max-w-2xl w-full relative" style={{ minHeight: "clamp(160px, 22vw, 280px)" }}>
          {slides.map((slide, i) => (
            <div
              key={i}
              // 보이지 않는 슬라이드의 제목·버튼은 화면 낭독기와 키보드 이동에서 뺀다
              aria-hidden={i !== current}
              inert={i !== current}
              className="transition-all duration-700"
              style={{
                opacity: i === current ? 1 : 0,
                transform: i === current ? "translateY(0)" : "translateY(16px)",
                position: i === current ? "relative" : "absolute",
                top: 0,
                left: 0,
                width: "100%",
                pointerEvents: i === current ? "auto" : "none",
              }}
            >
              <p className="text-[0.58rem] font-black tracking-[0.3em] text-white/50 uppercase mb-6">
                {slide.label}
              </p>
              <h1
                className="font-black text-white leading-tight tracking-tight whitespace-pre-line"
                style={{ fontSize: "clamp(2rem, 4.5vw, 4rem)" }}
              >
                {slide.title}
              </h1>
              <p className="text-white/55 text-sm mt-5 leading-relaxed whitespace-pre-line">
                {slide.sub}
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/business"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-navy font-black text-sm hover:bg-navy hover:text-white transition-colors"
                >
                  사업영역 →
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/50 text-white font-bold text-sm hover:border-white hover:bg-white/10 transition-colors"
                >
                  무료 견적문의
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 하단 바: Pause + 슬라이드 인디케이터 ── */}
      {/* 모바일 하단 고정 상담 바(높이 56px)에 가리지 않도록 모바일에서는 위로 올린다 */}
      <div className="absolute bottom-20 lg:bottom-10 left-8 md:left-16 lg:left-24 z-20 flex items-center gap-5">
        {/* Pause / Play */}
        <button
          onClick={() => setPaused((p) => !p)}
          className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-[0.65rem] font-bold tracking-widest uppercase shrink-0"
          aria-label={paused ? "재생" : "일시정지"}
        >
          {paused ? (
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          ) : (
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
          )}
        </button>

        {/* 구분선 */}
        <span className="w-px h-3 bg-white/20" />

        {/* 슬라이드 인디케이터 */}
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`슬라이드 ${i + 1}`}
              className="group py-2"
            >
              <span
                className="block h-[2px] rounded-full transition-all duration-500"
                style={{
                  width: i === current ? "2.5rem" : "1rem",
                  background: i === current ? "rgba(255,255,255,0.95)" : "rgba(255,255,255,0.35)",
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
