import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import CertificateGallery from "@/components/CertificateGallery";

export const metadata: Metadata = {
  title: "회사소개 | (주)우인산업",
  description: "우인산업 대표이사 인사말, 회사 정보, 오시는 길을 안내합니다.",
};

const companyInfo = [
  { label: "회사명", value: "(주)우인산업" },
  { label: "영문명", value: "WOOIN Construction Industry" },
  { label: "대표이사", value: "조안다" },
  { label: "사업분야", value: "판넬공사 · 지붕공사 · 강판공사" },
  { label: "소재지", value: "경기도 평택시 목천로 74-28" },
  { label: "대표번호", value: "031-662-7890" },
  { label: "팩스", value: "031-662-7891" },
];

const values = [
  { icon: "🤝", title: "신뢰", desc: "약속한 것을 지키고, 보이지 않는 곳까지 정직하게 시공합니다." },
  { icon: "🛠️", title: "전문성", desc: "각 분야 숙련된 시공 인력과 검증된 자재로 완성도를 높입니다." },
  { icon: "💙", title: "책임", desc: "시공 완료 후에도 끝까지 책임지는 사후관리를 약속합니다." },
];

export default function About() {
  return (
    <div>
      <PageBanner
        eyebrow="About Us"
        title="회사소개"
        subtitle="내일을 짓는 기술, 사람을 향한 우인(佑人) — (주)우인산업을 소개합니다."
        current="회사소개"
        imageSrc="/images/building.png"
      />

      {/* ── 대표이사 인사말 ── */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
            <Reveal>
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/building.png"
                  alt="우인산업"
                  fill
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-navy font-bold text-sm tracking-[0.2em] uppercase mb-4">
                CEO Message
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-snug tracking-tight">
                고객의 신뢰를 짓는
                <br />
                기업이 되겠습니다
              </h2>
              <div className="mt-7 space-y-4 text-gray-500 leading-relaxed">
                <p>
                  안녕하십니까, <strong className="text-navy">(주)우인산업</strong>{" "}
                  홈페이지를 찾아주셔서 진심으로 감사드립니다.
                </p>
                <p>
                  저희 우인산업은 판넬공사, 지붕공사, 강판공사를 전문으로 하는
                  건설 기업으로, 고객 여러분의 소중한 공간을 최고의 기술과
                  성실함으로 완성하기 위해 끊임없이 노력하고 있습니다.
                </p>
                <p>
                  <span className="text-navy font-semibold">
                    &ldquo;내일을 짓는 기술, 사람을 향한 우인(佑人)&rdquo;
                  </span>
                  라는 슬로건처럼, 단순히 건축물을 짓는 것을 넘어 사람과 사람
                  사이의 신뢰를 짓는 기업이 되고자 합니다.
                </p>
                <p>앞으로도 변함없는 신뢰로 보답하겠습니다. 감사합니다.</p>
              </div>
              <div className="mt-8 pt-6 border-t border-gray-100">
                <span className="text-gray-400 text-sm">(주)우인산업 대표이사</span>
                <div className="text-xl font-extrabold text-navy mt-0.5">
                  조 안 다
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 핵심 가치 ── */}
      <section className="relative py-28 md:py-36 bg-navy-dark overflow-hidden">
        {/* 배경 장식 */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-[36rem] h-[36rem] rounded-full bg-navy/60 blur-3xl" />
          <div className="absolute -bottom-20 right-0 w-[28rem] h-[28rem] rounded-full bg-sky/10 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <p className="text-sky font-bold text-sm tracking-[0.25em] uppercase mb-4">
              Core Value
            </p>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
              우인산업이 지키는 가치
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.14}>
                <div className="bg-white/[0.06] rounded-3xl p-9 md:p-10 flex flex-col gap-6 h-full ring-1 ring-white/10">
                  {/* 번호 + 구분선 */}
                  <div className="flex items-center gap-4">
                    <span className="text-4xl font-black text-white/20 leading-none select-none tabular-nums">
                      0{i + 1}
                    </span>
                    <div className="flex-1 h-px bg-white/10" />
                    <div className="w-6 h-0.5 bg-sky" />
                  </div>
                  {/* 제목 */}
                  <h3 className="text-2xl font-extrabold text-white tracking-tight">
                    {v.title}
                  </h3>
                  {/* 설명 */}
                  <p className="text-blue-200/60 text-sm leading-relaxed mt-auto">
                    {v.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 연혁·조직도 안내 ── */}
      <section className="py-16 bg-mist">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-500">
            (주)우인산업의 걸어온 길과 조직 구성이 궁금하신가요?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-4">
            <Link
              href="/history"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-navy text-white font-bold text-sm hover:bg-navy-dark transition-colors"
            >
              연혁 보기 <span>→</span>
            </Link>
            <Link
              href="/organization"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-navy text-navy font-bold text-sm hover:bg-white transition-colors"
            >
              조직도 보기 <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 보유 인증 ── */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <p className="text-navy font-bold text-sm tracking-[0.2em] uppercase mb-3">
              Certificates
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              보유 인증 및 인정서
            </h2>
            <p className="text-gray-500 mt-3">
              엄격한 심사를 거쳐 획득한 인증으로 품질과 신뢰를 증명합니다.
            </p>
          </Reveal>
          <Reveal>
            <CertificateGallery />
          </Reveal>
        </div>
      </section>

      {/* ── 오시는 길 ── */}
      <section className="py-24 md:py-32 bg-mist">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <p className="text-navy font-bold text-sm tracking-[0.2em] uppercase mb-3">
              Location
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              오시는 길
            </h2>
          </Reveal>

          <Reveal>
            <div className="rounded-3xl overflow-hidden shadow-xl mb-8">
              <iframe
                src="https://maps.google.com/maps?q=경기도+평택시+목천로+74-28&output=embed&z=16"
                width="100%"
                height="420"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="우인산업 위치"
              />
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                ),
                title: "주소", content: "경기도 평택시 목천로 74-28",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                  </svg>
                ),
                title: "대표번호", content: "031-662-7890",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125Z" />
                  </svg>
                ),
                title: "팩스", content: "031-662-7891",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="bg-white rounded-2xl p-7 text-center shadow-[0_8px_30px_rgba(15,31,77,0.06)] h-full">
                  <div className="w-12 h-12 mx-auto rounded-xl bg-navy text-white flex items-center justify-center mb-3">{item.icon}</div>
                  <div className="font-bold text-navy text-sm mb-1.5">
                    {item.title}
                  </div>
                  <div className="text-gray-600 text-sm">{item.content}</div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-navy text-white font-bold hover:bg-navy-dark transition-colors"
            >
              견적 문의하기 <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 회사 정보 ── */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <p className="text-navy font-bold text-sm tracking-[0.2em] uppercase mb-3">
              Company Info
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              회사 정보
            </h2>
          </Reveal>
          <Reveal>
            <div className="rounded-3xl border border-gray-100 overflow-hidden shadow-[0_8px_30px_rgba(15,31,77,0.06)]">
              {companyInfo.map((info, idx) => (
                <div
                  key={info.label}
                  className={`flex ${
                    idx !== companyInfo.length - 1 ? "border-b border-gray-100" : ""
                  }`}
                >
                  <div className="w-28 sm:w-44 bg-mist px-5 sm:px-7 py-5 font-bold text-navy text-sm shrink-0">
                    {info.label}
                  </div>
                  <div className="px-5 sm:px-7 py-5 text-gray-700 text-sm flex items-center">
                    {info.value}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
