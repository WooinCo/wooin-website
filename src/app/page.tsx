import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { youtubeVideos } from "@/lib/portfolio-data";

/* ── 사업분야 카드 ── */
const services = [
  {
    img: "/portfolio/ls-cosmetics.jpg",
    title: "신축공사",
    sub: "공장·창고·물류센터 신축 시공",
    href: "/newbuild",
  },
  {
    img: "/portfolio/hwaseong-daeseok-after.jpg",
    title: "증축·보수 리모델링",
    sub: "기존 시설의 확장, 성능 개선",
    href: "/remodel",
  },
  {
    img: "/portfolio/pyeongtaek-solar.png",
    title: "태양광(솔라루프)",
    sub: "지붕을 활용한 태양광 설치",
    href: "/solar",
  },
  {
    img: "/images/solar/hero-main.png",
    title: "제품소개",
    sub: "지붕·외장재 솔루션 안내",
    href: "/products",
  },
];

/* ── 강점 ── */
const strengths = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25Z" />
      </svg>
    ),
    title: "현장 맞춤 설계",
    desc: "용도와 환경에 맞춘 최적의 시공 계획",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75 2.25 12l4.179 2.25m0-4.5 5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0 4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0-5.571 3-5.571-3" />
      </svg>
    ),
    title: "검증된 시공 경험",
    desc: "다양한 규모의 산업시설 시공 노하우",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
    title: "책임 있는 시공 관리",
    desc: "만전·품질·일정까지 끝까지 책임지는 시공",
  },
];

/* ── 시공 사례 미리보기 ── */
const projectPreviews = [
  { img: "/portfolio/1.png",           title: "평택 신축공사",  location: "경기 평택" },
  { img: "/portfolio/KakaoTalk_20260429_114026736.jpg", title: "서산 신축공사", location: "충남 서산" },
  { img: "/portfolio/ansung-solar.png", title: "안성 솔라루프", location: "경기 안성" },
];

export default function Home() {
  return (
    <div>

      {/* ═══════════════════════════════════════
          히어로 — 왼쪽 라이트, 오른쪽 사진
      ═══════════════════════════════════════ */}
      <section
        className="flex overflow-hidden"
        style={{ height: "clamp(520px, 86vh, 820px)" }}
      >
        {/* 왼쪽: 텍스트 패널 */}
        <div className="hidden md:flex md:w-[44%] bg-sky flex-col justify-center px-10 lg:px-16 shrink-0 relative">
          <p
            className="hero-fade text-[0.58rem] font-black tracking-[0.3em] text-navy/50 uppercase mb-7 flex items-center gap-3"
            style={{ animationDelay: "0.05s" }}
          >
            WOOIN CONSTRUCTION INDUSTRY
            <span className="w-10 h-px bg-navy/25" />
          </p>

          <h1
            className="hero-fade font-serif font-black text-gray-900 leading-tight tracking-tight"
            style={{ animationDelay: "0.15s", fontSize: "clamp(1.7rem, 2.8vw, 2.8rem)" }}
          >
            내일을 짓는 기술,<br />
            사람을 향한 우인(佑人)
          </h1>

          <p
            className="hero-fade text-gray-500 text-sm leading-relaxed mt-5"
            style={{ animationDelay: "0.27s" }}
          >
            공장, 창고, 물류센터의 지붕과 외장 시공<br />
            기획부터 시공까지, 공간의 가치를 높입니다.
          </p>

          <div className="hero-fade mt-8" style={{ animationDelay: "0.38s" }}>
            <Link
              href="/business"
              className="inline-flex items-center gap-2 px-6 py-3 border border-navy text-navy font-bold text-sm hover:bg-navy hover:text-white transition-colors"
            >
              사업영역 바로가기 →
            </Link>
          </div>

          {/* 슬라이드 인디케이터 */}
          <div
            className="hero-fade absolute bottom-8 left-10 lg:left-16 flex items-center gap-3"
            style={{ animationDelay: "0.48s" }}
          >
            <span className="text-xs font-black text-navy">01</span>
            <span className="w-12 h-px bg-navy/30" />
            <span className="text-xs text-gray-400">03</span>
          </div>
        </div>

        {/* 오른쪽: 사진 (모바일에서 풀스크린) */}
        <div className="flex-1 relative">
          <Image
            src="/images/hero-panel.webp"
            alt="우인산업 판넬 시공현장"
            fill
            priority
            className="object-cover object-center"
            sizes="(max-width: 768px) 100vw, 56vw"
          />
          {/* 모바일 오버레이 + 텍스트 */}
          <div className="absolute inset-0 bg-navy-dark/60 flex flex-col justify-end p-6 md:hidden">
            <p className="text-[0.58rem] font-black tracking-[0.3em] text-white/50 uppercase mb-4">
              WOOIN CONSTRUCTION INDUSTRY
            </p>
            <h1 className="font-serif font-black text-white leading-tight text-2xl">
              내일을 짓는 기술,<br />사람을 향한 우인(佑人)
            </h1>
            <Link
              href="/business"
              className="inline-flex items-center gap-2 mt-6 px-5 py-3 border border-white text-white font-bold text-sm w-fit"
            >
              사업영역 바로가기 →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          WHAT WE DO — 사업분야
      ═══════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14">

          {/* 섹션 헤더 */}
          <Reveal className="flex flex-col md:flex-row gap-8 md:gap-16 mb-12">
            <div className="md:w-1/2">
              <p className="text-[0.6rem] font-black tracking-[0.3em] text-navy uppercase mb-5">
                WHAT WE DO
              </p>
              <h2
                className="font-serif font-black text-gray-900 tracking-tight leading-tight"
                style={{ fontSize: "clamp(1.7rem, 3vw, 2.8rem)" }}
              >
                우인산업이 만드는<br />산업시설의 가치
              </h2>
            </div>
            <div className="md:w-1/2 flex items-end">
              <p className="text-gray-500 text-sm leading-relaxed">
                공장·창고·물류센터의 신축부터 증축·보수·리모델링,<br className="hidden md:block" />
                태양광 지붕 시공까지 현장에 맞는 최적의 솔루션을 제공합니다.
              </p>
            </div>
          </Reveal>

          {/* 4개 서비스 카드 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={i * 0.08}>
                <Link
                  href={service.href}
                  className="group relative block overflow-hidden"
                  style={{ aspectRatio: "3/4" }}
                >
                  <Image
                    src={service.img}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-[1.05] transition-transform duration-700"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  {/* 하단 그라디언트 오버레이 */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-navy-dark/20 to-transparent" />
                  {/* 텍스트 */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                    <h3 className="text-white font-black text-sm md:text-base leading-tight">
                      {service.title}
                    </h3>
                    <p className="text-white/60 text-xs mt-1 leading-snug">
                      {service.sub} →
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          OUR STRENGTH — 강점
      ═══════════════════════════════════════ */}
      <section className="bg-mist py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14">
          <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center">

            {/* 왼쪽: 사진 */}
            <Reveal className="md:w-[45%] shrink-0">
              <div className="relative overflow-hidden" style={{ aspectRatio: "4/3" }}>
                <Image
                  src="/portfolio/1.png"
                  alt="우인산업 시공현장"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
            </Reveal>

            {/* 오른쪽: 텍스트 */}
            <Reveal delay={0.1} className="flex-1">
              <p className="text-[0.6rem] font-black tracking-[0.3em] text-navy uppercase mb-5">
                OUR STRENGTH
              </p>
              <h2
                className="font-serif font-black text-gray-900 tracking-tight leading-tight mb-10"
                style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.6rem)" }}
              >
                현장을 아는 시공,<br />결과로 증명하는 신뢰
              </h2>

              <div className="space-y-7">
                {strengths.map((s) => (
                  <div key={s.title} className="flex gap-5 items-start">
                    <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-navy shrink-0 mt-0.5">
                      {s.icon}
                    </div>
                    <div>
                      <h3 className="font-black text-gray-900 text-base">{s.title}</h3>
                      <p className="text-gray-500 text-sm mt-1 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          PROJECT — 시공실적
      ═══════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14">
          <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-start">

            {/* 왼쪽: 텍스트 */}
            <Reveal className="md:w-[36%] shrink-0 md:pt-4">
              <p className="text-[0.6rem] font-black tracking-[0.3em] text-navy uppercase mb-5">
                PROJECT
              </p>
              <h2
                className="font-serif font-black text-gray-900 tracking-tight leading-tight"
                style={{ fontSize: "clamp(2rem, 3.5vw, 3.2rem)" }}
              >
                시공실적
              </h2>
              <p className="text-gray-500 text-sm leading-relaxed mt-5">
                다양한 산업 현장에서<br />
                확인된 우인산업의 시공 사례입니다.
              </p>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 mt-8 text-navy font-black text-sm border-b border-navy/40 hover:border-navy pb-0.5 hover:gap-3 transition-all"
              >
                전체 포트폴리오 보기 →
              </Link>
            </Reveal>

            {/* 오른쪽: 사진 그리드 */}
            <div className="flex-1 grid grid-cols-2 gap-3">
              {projectPreviews.map((item, i) => (
                <Reveal
                  key={item.img}
                  delay={i * 0.08}
                  className={i === 0 ? "col-span-2" : "col-span-1"}
                >
                  <Link
                    href="/portfolio"
                    className="group relative block overflow-hidden"
                    style={{ aspectRatio: i === 0 ? "16/7" : "4/3" }}
                  >
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-[1.04] transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 35vw"
                    />
                    <div className="absolute inset-0 bg-navy-dark/0 group-hover:bg-navy-dark/40 transition-colors duration-400" />
                    <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-white font-black text-xs">{item.title}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          VIDEO
      ═══════════════════════════════════════ */}
      {youtubeVideos.length > 0 && (
        <section className="bg-navy-dark py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14">
            <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center">

              {/* 왼쪽: 텍스트 */}
              <Reveal className="md:w-[36%] shrink-0">
                <p className="text-[0.6rem] font-black tracking-[0.3em] text-blue-300/60 uppercase mb-5">
                  VIDEO
                </p>
                <h2
                  className="font-serif font-black text-white tracking-tight leading-tight"
                  style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.6rem)" }}
                >
                  영상으로 보는<br />우인산업
                </h2>
                <p className="text-blue-100/50 text-sm mt-4">
                  현장의 모습을 영상으로 확인해 보세요.
                </p>
              </Reveal>

              {/* 오른쪽: 유튜브 */}
              <Reveal delay={0.1} className="flex-1 w-full">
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
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════
          CTA — 2단 레이아웃
      ═══════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14">
          <Reveal className="flex flex-col md:flex-row gap-10 md:gap-16 items-center">

            {/* 왼쪽: 큰 텍스트 */}
            <div className="md:w-[55%]">
              <h2
                className="font-serif font-black text-gray-900 tracking-tight leading-tight"
                style={{ fontSize: "clamp(1.8rem, 3.2vw, 3rem)" }}
              >
                지붕과 외장의<br />전문 시공 파트너,<br />우인산업
              </h2>
            </div>

            {/* 오른쪽: 설명 + 버튼 */}
            <div className="flex-1">
              <p className="text-gray-500 text-sm leading-relaxed mb-8">
                프로젝트에 맞는<br />맞춤 견적을 받아보세요.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-navy text-white font-black text-sm hover:bg-navy-dark transition-colors"
                >
                  무료 견적문의 →
                </Link>
                <a
                  href="tel:031-662-7890"
                  className="inline-flex items-center gap-2 px-8 py-4 border border-gray-200 text-gray-700 font-bold text-sm hover:border-navy hover:text-navy transition-colors"
                >
                  031-662-7890
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
