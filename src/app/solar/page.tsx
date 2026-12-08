import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "우인솔라루프 WP-sr330",
  description:
    "지붕 방수와 태양광을 위한 완벽한 솔루션. 우인솔라루프 WP-sr330. 공장·물류창고 전문 시공업체 (주)우인산업.",
};

const features = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-7 h-7" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" /></svg>,
    title: "볼트리스 구조",
    desc: "볼트의 외부 노출이 없어 지붕 패널의 구조적 누수 문제를 원천 해결합니다.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-7 h-7" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" /></svg>,
    title: "태양광 일체형",
    desc: "지붕 방수와 태양광 발전을 하나의 시스템으로 해결하는 통합 솔루션입니다.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-7 h-7" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>,
    title: "현장 생산 시공",
    desc: "성형기를 직접 보유하여 현장에서 바로 생산, NON-STOP 시공이 가능합니다.",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-7 h-7" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" /></svg>,
    title: "KCL 인증 내구성",
    desc: "풍동·하중·인발력 테스트 통과. 강풍과 폭설에도 흔들리지 않는 내구성.",
  },
];


const processSteps = [
  {
    title: "우인산업",
    steps: ["성형기 보유", "즉시 시공"],
    highlight: true,
    desc: "자체 장비로 현장에서 바로 생산 & 시공",
  },
  {
    title: "타 업체",
    steps: ["외주 제작", "도면 및 길이 확인", "운송", "시공"],
    highlight: false,
    desc: "외부 의뢰 후 대기 → 운송 → 시공",
  },
];

const testResults = [
  {
    label: "풍동",
    value: "50m/s 이상",
    desc: "KCL 풍동 테스트 환경 조건 합격",
  },
  {
    label: "인발력",
    value: "10kN(약 1톤)",
    desc: "안정적 결합 인장 강도 유지 테스트 통과",
  },
  {
    label: "하중",
    value: "약 3톤 균등하중",
    desc: "솔라루프 강판 외관상 큰 변형 없음 확인",
  },
];

export default function Solar() {
  return (
    <div>
      {/* ── 히어로 ── */}
      <section className="relative min-h-[100vh] flex items-center overflow-hidden">
        <Image
          src="/images/solar/hero-main.jpg"
          alt="우인솔라루프 WP-sr330"
          fill
          sizes="100vw"
          quality={100}
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-l from-navy-dark/90 via-navy-dark/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/60 via-transparent to-navy-dark/30" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 pt-36">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-white/90 text-sm font-medium">
                공장·물류창고 전문 시공업체 Since 2014
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
              지붕 방수와 태양광을
              <br />
              위한{" "}
              <span className="text-sky">완벽한 솔루션</span>
            </h1>

            <div className="mt-6 inline-block">
              <span className="text-2xl sm:text-3xl font-extrabold text-white/90 tracking-tight">
                우인솔라루프{" "}
                <span className="text-sky font-black">WP-sr330</span>
              </span>
            </div>

            <p className="text-blue-100/70 text-lg mt-6 max-w-lg leading-relaxed">
              누수 걱정 없는 구조적 시공과 태양광 발전을 하나로.
              <br />
              우인산업만의 기술력으로 완성합니다.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <Link
                href="/contact"
                className="px-8 py-4 rounded-full bg-white text-navy font-bold text-center hover:bg-blue-50 transition-colors shadow-lg"
              >
                무료 견적 문의하기
              </Link>
              <a
                href="tel:031-662-7890"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-white/30 text-white font-bold text-center hover:bg-white/10 transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4 shrink-0" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" /></svg>
                031-662-7890
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-7 h-12 rounded-full border-2 border-white/40 flex justify-center pt-2">
            <div className="w-1.5 h-3 rounded-full bg-white/60" />
          </div>
        </div>
      </section>

      {/* ── 제품 라인업 ── */}
      <section className="py-24 md:py-32 bg-navy-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-14">
            <p className="text-blue-300 font-bold text-sm tracking-[0.2em] uppercase mb-3">
              Product Lineup
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              두 가지 체결 방식
            </h2>
            <p className="text-blue-100/60 mt-4">
              현장 환경과 지붕 구조에 맞게 최적의 타입을 제안해 드립니다.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-8">
            {/* 솔라 Ver.1 — 중앙 나사 */}
            <Reveal>
              <div className="rounded-3xl bg-white/5 ring-1 ring-white/10 overflow-hidden h-full flex flex-col">
                <div className="px-7 pt-7 pb-5 border-b border-white/10">
                  <p className="text-xs font-bold tracking-widest text-blue-300 mb-2">Ver.1</p>
                  <h3 className="text-2xl font-extrabold text-white mb-1">솔라루프 Ver.1</h3>
                  <p className="text-blue-100/60 text-sm">중앙 나사 체결 방식</p>
                </div>
                <div className="p-5 flex flex-col gap-4 flex-1">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl overflow-hidden bg-white/5 flex flex-col">
                      <div className="relative h-44 shrink-0">
                        <Image
                          src="/images/solar/solar1-assembly.png"
                          alt="Ver.1 결합 예시도"
                          fill
                          sizes="25vw"
                          className="object-cover"
                        />
                      </div>
                      <p className="text-center text-xs text-blue-100/75 py-2">결합 예시도</p>
                    </div>
                    <div className="rounded-xl overflow-hidden bg-white/5 flex flex-col">
                      <div className="relative h-44 shrink-0">
                        <Image
                          src="/images/solar/solar1-example.png"
                          alt="Ver.1 시공 예시"
                          fill
                          sizes="25vw"
                          className="object-cover"
                        />
                      </div>
                      <p className="text-center text-xs text-blue-100/75 py-2">시공 예시</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* 솔라 Ver.2 — 양옆 나사 */}
            <Reveal delay={0.1}>
              <div className="rounded-3xl bg-white/5 ring-1 ring-white/10 overflow-hidden h-full flex flex-col">
                <div className="px-7 pt-7 pb-5 border-b border-white/10">
                  <p className="text-xs font-bold tracking-widest text-blue-300 mb-2">Ver.2</p>
                  <h3 className="text-2xl font-extrabold text-white mb-1">솔라루프 Ver.2</h3>
                  <p className="text-blue-100/60 text-sm">양옆 나사 체결 방식</p>
                </div>
                <div className="p-5 flex flex-col gap-4 flex-1">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl overflow-hidden bg-white/5 flex flex-col">
                      <div className="relative h-44 shrink-0">
                        <Image
                          src="/images/solar/solar2-assembly.png"
                          alt="Ver.2 결합 예시도"
                          fill
                          sizes="25vw"
                          className="object-cover"
                        />
                      </div>
                      <p className="text-center text-xs text-blue-100/75 py-2">결합 예시도</p>
                    </div>
                    <div className="rounded-xl overflow-hidden bg-white/5 flex flex-col">
                      <div className="relative h-44 shrink-0">
                        <Image
                          src="/images/solar/solar2-example.png"
                          alt="Ver.2 시공 예시"
                          fill
                          sizes="25vw"
                          className="object-cover"
                        />
                      </div>
                      <p className="text-center text-xs text-blue-100/75 py-2">시공 예시</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 핵심 특장점 ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-14">
            <p className="text-navy font-bold text-sm tracking-[0.2em] uppercase mb-3">
              Key Features
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              우인솔라루프가 다른 이유
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.1}>
                <div className="rounded-3xl bg-mist p-8 text-center h-full hover:bg-navy hover:text-white transition-colors duration-300 group">
                  <div className="w-14 h-14 mx-auto mb-5 rounded-2xl bg-navy text-white group-hover:bg-white group-hover:text-navy flex items-center justify-center transition-colors">{f.icon}</div>
                  <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-white mb-3">
                    {f.title}
                  </h3>
                  <p className="text-sm text-gray-500 group-hover:text-blue-100/70 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 구조적 솔루션 ── */}
      <section className="py-24 md:py-32 bg-mist">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <Reveal>
              <div className="rounded-3xl bg-white shadow-2xl p-5 sm:p-7">
                {/* 메인 단면도 + 번호 핫스팟 */}
                <div className="relative">
                  <Image
                    src="/images/solar/diagram-main.png"
                    alt="우인솔라루프 결합 구조 단면도"
                    width={2244}
                    height={1890}
                    className="w-full h-auto"
                  />
                  {[
                    { n: 1, top: "47%", left: "27%" },
                    { n: 2, top: "17%", left: "50%" },
                    { n: 3, top: "44%", left: "50%" },
                    { n: 4, top: "63%", left: "50%" },
                    { n: 5, top: "38%", left: "73%" },
                  ].map((h) => (
                    <span
                      key={h.n}
                      style={{ top: h.top, left: h.left }}
                      className="hidden sm:flex absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-navy text-white text-xs font-bold items-center justify-center shadow-lg ring-2 ring-white"
                    >
                      {h.n}
                    </span>
                  ))}
                </div>
                {/* 디테일 인셋 */}
                <div className="grid grid-cols-2 gap-4 mt-5">
                  {[
                    { src: "/images/solar/diagram-detail.png", label: "결합 예시도" },
                    {
                      src: "/images/solar/diagram-clamp.png",
                      label: "전용 태양광 클램프",
                    },
                  ].map((d) => (
                    <div
                      key={d.label}
                      className="rounded-2xl overflow-hidden bg-mist border border-gray-100"
                    >
                      <div className="relative h-40 sm:h-44">
                        <Image
                          src={d.src}
                          alt={d.label}
                          fill
                          sizes="(max-width: 1024px) 45vw, 22vw"
                          className="object-contain p-3"
                        />
                      </div>
                      <p className="text-center text-xs font-semibold text-gray-500 py-2 border-t border-gray-100">
                        {d.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="text-navy font-bold text-sm tracking-[0.18em] uppercase mb-3">
                Structural Solution
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-snug">
                누수는 보수가 아니라,
                <br />
                <span className="text-navy">구조로 해결합니다</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mt-6">
                전용 태양광 클램프를 사용하여 볼트 외부 노출 없이 지붕 패널을
                결합합니다. 클램프 결합으로 강력한 결합 인발력을 확보하고, 산높이
                61mm의 정밀한 구조로 완벽한 방수 성능을 실현합니다.
              </p>

              <div className="mt-8 space-y-5">
                {[
                  {
                    title: "산높이 61mm",
                    desc: "더 높아진 산(山)으로 방수 성능을 한층 강화했습니다.",
                  },
                  {
                    title: "전용 태양광 클램프",
                    desc: "패널 전용 클램프로 태양광 모듈을 강력하게 결합합니다.",
                  },
                  {
                    title: "클램프 결합 인발력",
                    desc: "강력한 고정력으로 강풍·폭설에도 흔들리지 않습니다.",
                  },
                  {
                    title: "볼트리스",
                    desc: "볼트의 외부 노출이 없어 지붕 패널의 구조적 누수 문제를 해결합니다.",
                  },
                  {
                    title: "삼원계 합금 도금강판 (Zn-Al-Mg)",
                    desc: "아연·알루미늄·마그네슘 삼원계 합금 도금강판으로, 기존 강판 대비 최대 10배 강한 내식성과 견고한 인장력을 갖습니다.",
                  },
                ].map((item, i) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <span className="w-7 h-7 rounded-full bg-navy text-white flex items-center justify-center text-xs font-bold shrink-0">
                      {i + 1}
                    </span>
                    <div>
                      <div className="font-bold text-gray-900">{item.title}</div>
                      <div className="text-sm text-gray-500 mt-0.5">
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 빠른 시공 ── */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-14">
            <p className="text-navy font-bold text-sm tracking-[0.18em] uppercase mb-3">
              Fast Construction
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              다 똑같은 지붕 보수?
            </h2>
            <p className="text-gray-500 mt-4 text-lg">
              <strong className="text-navy">빠른 시공</strong>의 차이는{" "}
              <strong className="text-navy">장비 보유</strong>에서 시작됩니다.
            </p>
          </Reveal>

          <Reveal className="max-w-4xl mx-auto mb-8">
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              {/* 두 이미지 나란히 */}
              <div className="flex">
                <Image
                  src="/images/solar/스크린샷 2026-06-22 143931.png"
                  alt="현장 강판 생산"
                  width={1421}
                  height={796}
                  className="w-1/2 h-auto object-cover"
                />
                <Image
                  src="/images/solar/스크린샷 2026-06-22 143952.png"
                  alt="현장 강판 생산"
                  width={1421}
                  height={796}
                  className="w-1/2 h-auto object-cover"
                />
              </div>
              {/* 오버레이 */}
              <div className="absolute inset-0 bg-black/40" />
              {/* 텍스트 */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6">
                <p className="text-sm md:text-base text-white/90 leading-relaxed max-w-lg">
                  생산 가능 공간만 있다면 30m, 40m, 50m —<br />
                  어떤 길이든 한 장으로 성형하여 오버랩 부위를 최소화합니다.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {processSteps.map((proc, i) => (
              <Reveal key={proc.title} delay={i * 0.15}>
                <div
                  className={`rounded-3xl p-8 h-full ${
                    proc.highlight
                      ? "bg-navy text-white shadow-2xl"
                      : "bg-mist border border-gray-100"
                  }`}
                >
                  <div
                    className={`text-xs font-bold tracking-widest mb-2 ${
                      proc.highlight ? "text-blue-300" : "text-gray-400"
                    }`}
                  >
                    {proc.highlight ? "OUR WAY" : "OTHERS"}
                  </div>
                  <h3
                    className={`text-2xl font-extrabold mb-6 ${
                      proc.highlight ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {proc.title}
                  </h3>
                  <div className="flex items-center gap-2 flex-wrap mb-6">
                    {proc.steps.map((step, si) => (
                      <div key={step} className="flex items-center gap-2">
                        <span
                          className={`px-4 py-2 rounded-full text-sm font-bold ${
                            proc.highlight
                              ? "bg-white/15"
                              : "bg-white border border-gray-200"
                          }`}
                        >
                          {step}
                        </span>
                        {si < proc.steps.length - 1 && (
                          <span
                            className={
                              proc.highlight ? "text-blue-300" : "text-gray-300"
                            }
                          >
                            →
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                  <p
                    className={`text-sm leading-relaxed ${
                      proc.highlight ? "text-blue-100/70" : "text-gray-500"
                    }`}
                  >
                    {proc.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── No Overlap, No Leak ── */}
      <section className="py-24 md:py-32 bg-navy-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <Reveal delay={0.15} className="lg:order-2">
              <div className="space-y-5">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/solar/ba-after-1.jpg"
                    alt="우인산업 시공 — 이음새 없는 한 장 강판"
                    width={9959}
                    height={6688}
                    className="w-full h-auto"
                  />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-md text-xs font-bold tracking-widest text-white bg-navy/80">
                    이음새 없는 한 장 강판
                  </span>
                </div>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/solar/솔라애프터.jpg"
                    alt="우인솔라루프 시공 완료 — 항공 사진"
                    width={5334}
                    height={3000}
                    className="w-full h-auto"
                  />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-md text-xs font-bold tracking-widest text-white bg-navy/80">
                    솔라루프 시공 완료
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:order-1">
              <p className="text-blue-300 font-bold text-sm tracking-[0.18em] uppercase mb-3">
                No Overlap, No Leak
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-snug">
                겉모습만 똑같다고
                <br />
                다 같은 지붕공사가 아닙니다
              </h2>
              <p className="text-blue-100/60 leading-relaxed mt-6">
                기존 타사 시공은 긴 지붕의 경우 강판을 겹쳐서 시공합니다.
                시간이 지나면 겹침 부위 틈새로 누수가 발생합니다. 우인산업은
                현장에서 직접 생산하여 이음새 없이 한 장으로 시공합니다.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="w-5 h-5 text-red-300" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" /></svg>
                  </div>
                  <div>
                    <div className="font-bold text-red-300 text-sm">
                      기존 타사 시공
                    </div>
                    <div className="text-blue-100/60 text-sm mt-1">
                      강판 겹침(오버랩) → 틈새 발생 → 누수 위험
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-sky/20 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} className="w-5 h-5 text-sky" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                  </div>
                  <div>
                    <div className="font-bold text-sky text-sm">
                      우인산업 시공
                    </div>
                    <div className="text-blue-100/60 text-sm mt-1">
                      현장 생산으로 이음새 없는 한 장 시공 → 누수 원천 차단
                    </div>
                  </div>
                </div>
              </div>

            </Reveal>
          </div>

          {/* 아래에선 생산, 위에선 시공 — NON-STOP */}
          <Reveal className="mt-16">
            <div className="rounded-3xl bg-white/5 border border-white/10 p-8 md:p-10">
              <div className="text-center mb-8">
                <p className="text-blue-300 font-bold text-sm tracking-[0.18em] uppercase mb-2">
                  Non Stop
                </p>
                <h3 className="text-2xl md:text-3xl font-extrabold">
                  공장이 돌아가는 동안,
                  <br />
                  지붕 공사도 동시에 진행됩니다
                </h3>
                <p className="text-blue-100/60 text-sm mt-3">
                  아래에서 공장이 가동 중이어도 위에서 시공이 가능합니다.<br />
                  철거 없는 NON-STOP 시공으로 업무 중단 없이 완공합니다.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <div className="rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src="/images/solar/bottom.png"
                      alt="현장 성형기로 직접 생산"
                      width={5334}
                      height={3000}
                      className="w-full h-auto"
                    />
                  </div>
                  <p className="text-center text-sm font-semibold mt-3 text-blue-100/80">
                    아래 — 공장 정상 가동 중
                  </p>
                </div>
                <div>
                  <div className="rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src="/images/solar/top.png"
                      alt="지붕 위에서 즉시 시공"
                      width={5334}
                      height={3000}
                      className="w-full h-auto"
                    />
                  </div>
                  <p className="text-center text-sm font-semibold mt-3 text-blue-100/80">
                    위 — 동시에 지붕 시공 진행
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 내구성 ── */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-14">
            <p className="text-navy font-bold text-sm tracking-[0.18em] uppercase mb-3">
              Durability
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              강풍에도, 폭설에도
              <br />
              흔들리지 않습니다
            </h2>
            <p className="text-gray-500 mt-4">
              풍동·하중·인발력 테스트 통과 | 구조로 완성된 강력한 내구성
            </p>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            {testResults.map((test, i) => (
              <Reveal key={test.label} delay={i * 0.1}>
                <div className="rounded-3xl bg-mist p-8 text-center h-full">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-navy text-white flex items-center justify-center text-sm font-extrabold mb-4">
                    {test.label}
                  </div>
                  <div className="text-2xl font-extrabold text-navy mb-2">
                    {test.value}
                  </div>
                  <p className="text-sm text-gray-500">{test.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="text-center text-sm text-gray-400 mb-10">
            KCL(한국건설생활환경시험연구원) 시험 성적서 취득 완료
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[
                { file: "풍동", label: "풍동 시험" },
                { file: "하중", label: "하중 시험" },
                { file: "인발력", label: "인발력 시험" },
                { file: "수밀", label: "수밀 시험" },
              ].map(({ file, label }) => (
                <div key={file} className="flex flex-col items-center gap-3">
                  <div className="rounded-2xl overflow-hidden shadow-md w-full">
                    <Image
                      src={`/images/solar/${file}.png`}
                      alt={`KCL ${label} 성적서`}
                      width={1142}
                      height={1500}
                      className="w-full h-auto"
                    />
                  </div>
                  <p className="text-xs font-semibold text-gray-500">{label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Before & After ── */}
      <section className="py-24 md:py-32 bg-mist">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-14">
            <p className="text-navy font-bold text-sm tracking-[0.18em] uppercase mb-3">
              Before & After
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              노후 지붕의 문제,
              <br />
              한 번에 해결합니다
            </h2>
            <p className="text-gray-500 mt-4 text-lg">
              누수는 없애고, 태양광으로 수익을 더합니다.
            </p>
          </Reveal>

          <Reveal>
            <div className="max-w-5xl mx-auto grid grid-cols-2 gap-4 sm:gap-6">
              {[
                { name: "솔라비포", ext: "png", w: 5334, h: 3000, label: "BEFORE" },
                { name: "솔라애프터", ext: "jpg", w: 2560, h: 1440, label: "AFTER" },
                { name: "솔라비포2", ext: "png", w: 5334, h: 3000, label: "BEFORE" },
                { name: "솔라애프터2", ext: "png", w: 5334, h: 3000, label: "AFTER" },
              ].map(({ name, ext, w, h, label }) => (
                <div
                  key={name}
                  className="relative rounded-2xl overflow-hidden shadow-xl bg-white"
                >
                  <Image
                    src={`/images/solar/${name}.${ext}`}
                    alt="우인솔라루프 시공 전후 항공 사진"
                    width={w}
                    height={h}
                    className="w-full h-auto"
                  />
                  <span className={`absolute bottom-3 left-3 px-3 py-1 rounded-md text-xs font-bold tracking-widest text-white ${label === "BEFORE" ? "bg-gray-700/80" : "bg-navy/80"}`}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-navy-dark" />
        <div className="absolute inset-0 opacity-10">
          <Image
            src="/images/solar/hero.jpg"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              우인솔라루프로
              <br />
              지붕 문제를 해결하세요
            </h2>
            <p className="text-blue-100/70 mt-5 text-lg">
              무료 현장 방문 및 견적 상담을 받아보세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link
                href="/contact"
                className="px-9 py-4 rounded-full bg-white text-navy font-bold hover:bg-blue-50 transition-colors shadow-lg"
              >
                무료 견적 문의
              </Link>
              <a
                href="tel:031-662-7890"
                className="inline-flex items-center justify-center gap-2 px-9 py-4 rounded-full border-2 border-white/40 text-white font-bold hover:bg-white/10 transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4 shrink-0" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" /></svg>
                031-662-7890
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
