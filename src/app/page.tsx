import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import HeroBackdrop from "@/components/HeroBackdrop";
import { youtubeVideos } from "@/lib/portfolio-data";

const services = [
  {
    no: "01",
    eng: "NEW CONSTRUCTION",
    title: "신축공사",
    desc: "신축 현장의 외벽·지붕 판넬 시공을 주력으로, 창호와 (현장에 따라) 철골 구조까지 담당합니다. 공장·창고·물류센터 등 산업용 건축물에 특화된 시공 경험을 보유합니다.",
    img: "/portfolio/ls-cosmetics.jpg",
    href: "/newbuild",
  },
  {
    no: "02",
    eng: "EXTENSION, REPAIR & REMODELING",
    title: "증축·보수·리모델링",
    desc: "운영 중인 건물의 증축·리모델링과 노후 지붕·외벽의 누수·부식 보수까지, 현장을 정확히 진단하고 최적의 솔루션으로 되살립니다.",
    img: "/portfolio/hwaseong-daeseok-after.jpg",
    href: "/remodel",
  },
  {
    no: "03",
    eng: "SOLAR ROOF",
    title: "태양광(솔라루프)",
    desc: "지붕 방수와 태양광 발전을 하나로 해결하는 우인솔라루프 WP-sr330. 볼트리스 구조로 누수를 원천 차단합니다.",
    img: "/portfolio/pyeongtaek-solar.png",
    href: "/solar",
  },
];

const portfolioPreviews = [
  { img: "/portfolio/1.png",           title: "평택 신축공사",    location: "경기 평택" },
  { img: "/portfolio/KakaoTalk_20260429_114026736.jpg", title: "서산 신축공사", location: "충남 서산" },
  { img: "/portfolio/ansung-solar.png", title: "안성 솔라루프",    location: "경기 안성" },
  { img: "/portfolio/wonju-after.png",  title: "원주 신축공사",    location: "강원 원주" },
  { img: "/portfolio/taerim.png",       title: "마산 솔라루프",    location: "경남 마산" },
];

export default function Home() {
  return (
    <div>
      {/* ─────────────────────────────────────────
          히어로 — 타이포가 사진 뒤로 들어가는 레이어
      ───────────────────────────────────────── */}
      <section className="relative h-screen min-h-[640px] overflow-hidden bg-navy-dark">

        {/* 사진 레이어 — z-10, 오른쪽 절반 */}
        {/* 텍스트(z-0)가 뒤로 사라지는 효과 */}
        <div className="absolute inset-y-0 right-0 w-full md:w-[58%] z-10">
          <HeroBackdrop />
          {/* 왼쪽 경계 그라디언트 — 텍스트와 사진을 자연스럽게 연결 */}
          <div className="absolute inset-y-0 left-0 w-32 md:w-56 bg-gradient-to-r from-navy-dark to-transparent pointer-events-none" />
          {/* 아래쪽 그라디언트 — 하단 텍스트 가독성 */}
          <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-navy-dark/70 to-transparent pointer-events-none" />
          {/* 전체 dim */}
          <div className="absolute inset-0 bg-navy-dark/25 pointer-events-none" />
        </div>

        {/* 모바일 전용 어두운 오버레이 */}
        <div className="absolute inset-0 bg-navy-dark/60 md:hidden" />

        {/* 타이포 레이어 — z-0, 텍스트가 사진 경계 너머로 뻗어 사라짐 */}
        <div className="absolute inset-0 z-0 flex flex-col justify-end pb-16 md:pb-24 pl-6 sm:pl-10 lg:pl-16">

          <p
            className="hero-fade text-[0.6rem] font-black tracking-[0.4em] text-blue-200/50 uppercase mb-6 md:mb-8"
            style={{ animationDelay: "0.05s" }}
          >
            판넬 · 지붕 · 강판공사 전문 &nbsp;·&nbsp; 경기도 평택
          </p>

          {/* 메인 헤드라인 — 오른쪽으로 길게 뻗어 사진 뒤로 사라짐 */}
          <h1
            className="hero-fade font-black text-white leading-[0.88] tracking-tighter whitespace-nowrap"
            style={{
              animationDelay: "0.15s",
              fontSize: "clamp(3.6rem, 10vw, 11.5rem)",
            }}
          >
            내일을 짓는<br />기술.
          </h1>

          <div
            className="hero-fade flex items-center gap-6 mt-10 md:mt-12"
            style={{ animationDelay: "0.35s" }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-white text-navy font-black text-sm hover:bg-blue-50 transition-colors tracking-tight"
            >
              무료 견적 문의 →
            </Link>
            <Link
              href="/business"
              className="text-sm font-bold text-white/50 hover:text-white transition-colors border-b border-white/20 hover:border-white/60 pb-0.5"
            >
              사업분야 보기
            </Link>
          </div>
        </div>

        {/* 세로형 스크롤 인디케이터 */}
        <div className="absolute right-6 bottom-10 z-20 hidden md:flex flex-col items-center gap-3">
          <span
            className="text-[0.5rem] font-black tracking-[0.3em] text-white/25"
            style={{ writingMode: "vertical-rl" }}
          >
            SCROLL DOWN
          </span>
          <span className="w-px h-14 bg-gradient-to-b from-white/25 to-transparent" />
        </div>
      </section>

      {/* ─────────────────────────────────────────
          사업분야 — 풀 블리드 에디토리얼 로우
      ───────────────────────────────────────── */}
      <section className="bg-white overflow-hidden">
        {services.map((service, i) => (
          <Reveal key={service.no}>
            <div
              className={`relative flex flex-col ${
                i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
              }`}
              style={{ minHeight: "clamp(420px, 68vh, 820px)" }}
            >
              {/* 텍스트 패널 */}
              <div className="relative md:w-[42%] flex flex-col justify-center px-8 py-16 md:px-14 lg:px-20 overflow-hidden">

                {/* 거대한 장식 숫자 — 뒤로 깔림, 열 왼쪽 경계에서 잘림 */}
                <span
                  className="absolute select-none pointer-events-none font-black leading-none text-gray-100"
                  aria-hidden="true"
                  style={{
                    fontSize: "clamp(10rem, 22vw, 26rem)",
                    left: i % 2 === 1 ? "auto" : "-0.1em",
                    right: i % 2 === 1 ? "-0.1em" : "auto",
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 0,
                  }}
                >
                  {service.no}
                </span>

                <div className="relative z-10">
                  <p className="text-[0.6rem] font-black tracking-[0.35em] text-navy uppercase mb-5">
                    {service.eng}
                  </p>
                  <h2
                    className="font-black text-gray-900 tracking-tighter leading-[1.0]"
                    style={{ fontSize: "clamp(2rem, 4.5vw, 3.8rem)" }}
                  >
                    {service.title}
                  </h2>
                  <p className="mt-5 text-gray-500 leading-relaxed text-sm max-w-sm">
                    {service.desc}
                  </p>
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 mt-10 text-navy font-black text-sm border-b border-navy/40 hover:border-navy pb-0.5 hover:gap-3 transition-all tracking-tight"
                  >
                    자세히 보기 →
                  </Link>
                </div>
              </div>

              {/* 사진 패널 — 엣지 투 엣지, 테두리 없음 */}
              <div className="md:w-[58%] relative min-h-[280px] md:min-h-0">
                <Image
                  src={service.img}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 58vw"
                />
              </div>
            </div>

            {/* 구분선 */}
            {i < services.length - 1 && (
              <div className="h-px bg-gray-100 mx-0" />
            )}
          </Reveal>
        ))}
      </section>

      {/* ─────────────────────────────────────────
          포트폴리오 — 비대칭 에디토리얼 그리드
      ───────────────────────────────────────── */}
      <section className="py-24 md:py-36 bg-white border-t border-gray-100">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-14">

          <Reveal className="flex items-end justify-between mb-10 md:mb-14">
            <div>
              <p className="text-[0.6rem] font-black tracking-[0.4em] text-navy uppercase mb-4">
                Portfolio
              </p>
              <h2
                className="font-black text-gray-900 tracking-tighter leading-tight"
                style={{ fontSize: "clamp(2.4rem, 5vw, 4.5rem)" }}
              >
                시공 사례
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="text-navy font-black text-sm border-b border-navy/40 hover:border-navy pb-0.5 shrink-0 mb-2 tracking-tight"
            >
              전체 보기 →
            </Link>
          </Reveal>

          {/* 그리드 — 첫 번째 이미지가 2열 spanning */}
          <div className="grid grid-cols-2 md:grid-cols-12 gap-2 md:gap-3">

            {/* 메인 이미지 — 큼 */}
            <Reveal className="col-span-2 md:col-span-7">
              <Link href="/portfolio" className="group block relative overflow-hidden" style={{ aspectRatio: "16/10" }}>
                <Image
                  src={portfolioPreviews[0].img}
                  alt={portfolioPreviews[0].title}
                  fill
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 58vw"
                />
                <div className="absolute inset-0 bg-navy-dark/0 group-hover:bg-navy-dark/35 transition-colors duration-500" />
                <div className="absolute bottom-5 left-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-white font-black text-sm">{portfolioPreviews[0].title}</p>
                  <p className="text-white/60 text-xs mt-0.5">{portfolioPreviews[0].location}</p>
                </div>
              </Link>
            </Reveal>

            {/* 오른쪽 작은 2장 */}
            <div className="col-span-2 md:col-span-5 grid grid-rows-2 gap-2 md:gap-3">
              {portfolioPreviews.slice(1, 3).map((item, i) => (
                <Reveal key={item.img} delay={i * 0.08}>
                  <Link href="/portfolio" className="group relative block overflow-hidden" style={{ aspectRatio: "4/3" }}>
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-[1.05] transition-transform duration-700"
                      sizes="(max-width: 768px) 50vw, 42vw"
                    />
                    <div className="absolute inset-0 bg-navy-dark/0 group-hover:bg-navy-dark/35 transition-colors duration-500" />
                    <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white font-black text-xs">{item.title}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>

            {/* 하단 2장 */}
            {portfolioPreviews.slice(3, 5).map((item, i) => (
              <Reveal key={item.img} className="col-span-1 md:col-span-6" delay={0.1 + i * 0.08}>
                <Link href="/portfolio" className="group relative block overflow-hidden" style={{ aspectRatio: "3/2" }}>
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-[1.05] transition-transform duration-700"
                    sizes="(max-width: 768px) 50vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-navy-dark/0 group-hover:bg-navy-dark/35 transition-colors duration-500" />
                  <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white font-black text-sm">{item.title}</p>
                    <p className="text-white/60 text-xs mt-0.5">{item.location}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────
          YouTube — 미니멀, 와이드
      ───────────────────────────────────────── */}
      {youtubeVideos.length > 0 && (
        <section className="py-24 md:py-32 bg-mist">
          <div className="max-w-5xl mx-auto px-4 sm:px-8">
            <Reveal className="mb-10">
              <p className="text-[0.6rem] font-black tracking-[0.4em] text-navy uppercase mb-4">
                Film
              </p>
              <h2
                className="font-black text-gray-900 tracking-tighter"
                style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
              >
                우인산업 소개
              </h2>
            </Reveal>
            <Reveal>
              <div className="aspect-video overflow-hidden shadow-2xl">
                <iframe
                  src={`https://www.youtube.com/embed/${youtubeVideos[0].id}`}
                  title={youtubeVideos[0].title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ─────────────────────────────────────────
          CTA — 풀 블리드, 거대 타이포
      ───────────────────────────────────────── */}
      <section className="bg-navy-dark py-32 md:py-44 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <Reveal>
            <h2
              className="font-black text-white tracking-tighter leading-[0.88]"
              style={{ fontSize: "clamp(2.8rem, 7.5vw, 9rem)" }}
            >
              어떤 현장이든,
              <br />
              우인산업이
              <br />
              함께합니다.
            </h2>

            <div className="flex flex-col sm:flex-row gap-4 mt-14">
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-10 py-5 bg-white text-navy font-black text-sm hover:bg-blue-50 transition-colors tracking-tight"
              >
                무료 견적 문의하기 →
              </Link>
              <a
                href="tel:031-662-7890"
                className="inline-flex items-center gap-3 px-10 py-5 border border-white/20 text-white font-bold text-sm hover:bg-white/10 transition-colors"
              >
                031-662-7890
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
