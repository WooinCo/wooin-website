import Link from "next/link";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import HeroSlider from "@/components/HeroSlider";
import YouTubeLite from "@/components/YouTubeLite";
import CountUp from "@/components/CountUp";
import { youtubeVideos } from "@/lib/portfolio-data";
import { partners } from "@/lib/partners";

/* ── 사업분야 카드 ── */
const services = [
  {
    img: "/portfolio/mokdong.png",
    title: "신축공사",
    sub: "공장·창고·물류센터 신축 시공",
    href: "/newbuild",
  },
  {
    img: "/portfolio/2.jpg",
    title: "증축·보수·리모델링",
    sub: "기존 시설의 확장, 성능 개선",
    href: "/remodel",
  },
  {
    img: "/portfolio/taerim.png",
    title: "태양광(솔라루프)",
    sub: "지붕을 활용한 태양광 설치",
    href: "/solar",
  },
  {
    img: "/images/solar/hero-main.jpg",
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
    desc: "안전·품질·일정까지 끝까지 책임지는 시공",
  },
];

/* ── 시공 사례 미리보기 ── */
const projectPreviews = [
  { img: "/portfolio/1.png", title: "평택 신축공사", location: "경기 평택" },
  { img: "/portfolio/KakaoTalk_20260429_114026736.jpg", title: "서산 신축공사", location: "충남 서산" },
  { img: "/portfolio/ansung-solar.jpg", title: "안성 솔라루프", location: "경기 안성" },
  { img: "/portfolio/일진1.jpg", title: "완주 신축공사", location: "전북 완주" },
];

/* ── 실적 숫자 (모두 서류로 증명되는 값만) ── */
const stats = [
  { to: new Date().getFullYear() - 2014, unit: "년", label: "2014년 창업" },
  { to: partners.length, unit: "곳", label: "협력 기업" },
  { to: 3, unit: "종", label: "ISO 인증" },
];

export default function Home() {
  return (
    <div>

      <HeroSlider />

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
                className="font-black text-gray-900 tracking-tight leading-tight"
                style={{ fontSize: "clamp(1.7rem, 3vw, 2.8rem)" }}
              >
                우인산업이 만드는<br />산업시설의 가치
              </h2>
            </div>
            <div className="md:w-1/2 flex items-end md:justify-end">
              <p className="text-gray-500 text-sm leading-relaxed md:text-right">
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
          OUR STRENGTH — 강점 (풀블리드 배경)
      ═══════════════════════════════════════ */}
      <section className="relative overflow-hidden py-24 md:py-36">
        {/* 배경 드론샷 */}
        <Image
          src="/images/strength-bg.jpg"
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* 다크 오버레이 */}
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-14">
          <Reveal>
            <p className="text-[0.6rem] font-black tracking-[0.3em] text-white/50 uppercase mb-5">
              OUR STRENGTH
            </p>
            <h2
              className="font-black text-white tracking-tight leading-tight mb-10"
              style={{ fontSize: "clamp(1.8rem, 3vw, 3rem)" }}
            >
              현장을 아는 시공,<br />결과로 증명하는 신뢰
            </h2>
          </Reveal>

          <Reveal>
            <dl className="grid grid-cols-3 divide-x divide-white/20 border-y border-white/20 py-7 md:py-8 mb-12 md:mb-14">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse px-3 md:px-10 first:pl-0">
                  <dt className="text-white/75 text-xs md:text-sm mt-2 whitespace-nowrap">{s.label}</dt>
                  <dd
                    className="font-black text-white leading-none tracking-tight whitespace-nowrap"
                    style={{ fontSize: "clamp(1.6rem, 2.6vw, 2.3rem)" }}
                  >
                    <CountUp to={s.to} duration={1.6} />
                    <span className="text-[0.5em] font-bold ml-0.5">{s.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {strengths.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1}>
                <div className="flex flex-col gap-4 border border-white/40 bg-white/15 backdrop-blur-sm p-7 h-full">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white shrink-0">
                    {s.icon}
                  </div>
                  <h3 className="font-black text-white text-base">{s.title}</h3>
                  <p className="text-white/55 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          PARTNERS — 함께한 기업
      ═══════════════════════════════════════ */}
      <section className="py-20 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
            <div>
              <p className="text-[0.6rem] font-black tracking-[0.3em] text-navy uppercase mb-5">
                PARTNERS
              </p>
              <h2
                className="font-black text-gray-900 tracking-tight leading-tight"
                style={{ fontSize: "clamp(1.7rem, 3vw, 2.8rem)" }}
              >
                함께한 기업
              </h2>
            </div>
            <Link
              href="/partners"
              className="self-start md:self-auto inline-flex items-center gap-2 text-navy font-black text-sm border-b border-navy/40 hover:border-navy pb-0.5 hover:gap-3 transition-all"
            >
              전체 협력 기업 보기 →
            </Link>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-gray-200 border border-gray-200">
            {partners.slice(0, 8).map((p, i) => (
              <Reveal key={p.name} delay={i * 0.04}>
                <div className="group h-28 md:h-32 bg-white flex flex-col items-center justify-center gap-2 px-4">
                  <div className="h-11 flex items-center justify-center">
                    <Image
                      src={p.logo}
                      alt={p.name}
                      width={120}
                      height={48}
                      className="max-w-[110px] max-h-11 w-auto h-auto object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition duration-300"
                      style={{ transform: `scale(${p.scale})` }}
                    />
                  </div>
                  {p.group && <p className="text-[11px] text-gray-500">{p.group}</p>}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          PROJECT — 시공실적
      ═══════════════════════════════════════ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14">
          <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-start">

            {/* 왼쪽: 텍스트 + 실적 숫자 */}
            <Reveal className="w-full md:w-[36%] shrink-0 md:pt-4">
              <p className="text-[0.6rem] font-black tracking-[0.3em] text-navy uppercase mb-5">
                PROJECT
              </p>
              <h2
                className="font-black text-gray-900 tracking-tight leading-tight"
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

            {/* 오른쪽: 사진 그리드 (2×2) */}
            <div className="flex-1 w-full grid grid-cols-2 gap-3">
              {projectPreviews.map((item, i) => (
                <Reveal key={item.img} delay={i * 0.08}>
                  <Link
                    href="/portfolio"
                    className="group relative block overflow-hidden"
                    style={{ aspectRatio: "4/3" }}
                  >
                    <Image
                      src={item.img}
                      alt=""
                      fill
                      className="object-cover group-hover:scale-[1.04] transition-transform duration-700"
                      sizes="(max-width: 768px) 50vw, 30vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-navy-dark/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
                      <p className="text-white font-black text-xs md:text-sm leading-tight">{item.title}</p>
                      <p className="text-white/70 text-[11px] md:text-xs mt-0.5">{item.location}</p>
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
            <div className="flex flex-col md:flex-row gap-10 md:gap-16 md:items-center">

              {/* 왼쪽: 텍스트 */}
              <Reveal className="w-full md:w-[36%] shrink-0">
                <p className="text-[0.6rem] font-black tracking-[0.3em] text-blue-300/60 uppercase mb-5">
                  VIDEO
                </p>
                <h2
                  className="font-black text-white tracking-tight leading-tight"
                  style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.6rem)" }}
                >
                  영상으로 보는<br />우인산업
                </h2>
                <p className="text-blue-100/70 text-sm mt-4">
                  현장의 모습을 영상으로 확인해 보세요.
                </p>
              </Reveal>

              {/* 오른쪽: 유튜브 */}
              <Reveal delay={0.1} className="flex-1 w-full">
                <div className="aspect-video overflow-hidden shadow-2xl">
                  <YouTubeLite
                    id={youtubeVideos[0].id}
                    title={youtubeVideos[0].title}
                    sizes="(max-width: 768px) 100vw, 60vw"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}


    </div>
  );
}
