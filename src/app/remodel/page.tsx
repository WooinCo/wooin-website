import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { portfolioItems } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "증축·보수·리모델링",
  description:
    "운영 중인 건물의 증축·리모델링부터 노후 지붕·외벽의 누수·부식 보수까지 — (주)우인산업이 안전하게 책임 시공합니다.",
};

const features = [
  {
    title: "철골 증축 골조",
    desc: "기존 구조와의 연결을 고려한 철골 증축으로 공간을 확장합니다.",
  },
  {
    title: "외벽 판넬 교체·보강",
    desc: "노후 외벽 판넬을 교체·보강해 건물을 새것처럼 되살립니다.",
  },
  {
    title: "지붕 개량·교체",
    desc: "노후 지붕을 개량·교체해 단열·방수 성능을 끌어올립니다.",
  },
  {
    title: "지붕 누수·방수 보수",
    desc: "정밀 진단 후 누수 원인을 근본부터 해결하는 방수 보수를 진행합니다.",
  },
  {
    title: "강판·외벽 보수",
    desc: "부식·손상된 강판과 외벽을 부분·전체 보수로 대응합니다.",
  },
  {
    title: "정밀 사전 진단",
    desc: "현장 상태를 꼼꼼히 진단해 건물에 맞는 최적의 시공·보수 방식을 제안합니다.",
  },
];

const remodelPortfolio = portfolioItems.filter(
  (item) => item.category === "증축·보수·리모델링"
);

export default function Remodel() {
  return (
    <div>
      <PageBanner
        eyebrow="Extension, Repair & Remodeling"
        title="증축·보수·리모델링"
        subtitle="증축·리모델링부터 노후 지붕·외벽 보수까지, 안전하게 책임 시공합니다."
        current="증축·보수·리모델링"
        imageSrc="/images/panel.jpg"
      />

      {/* 개요 */}
      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-navy font-bold text-sm tracking-[0.18em] uppercase mb-3">
              Overview
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-snug">
              건물 상태에 맞는
              <br />
              최적의 솔루션을 제공합니다
            </h2>
            <p className="text-gray-500 leading-relaxed mt-6 text-lg">
              운영 중인 건물의 증축·리모델링부터 노후 지붕·외벽의 누수·부식
              보수까지 함께 진행합니다. 기존 구조와의 연결을 고려한 철골
              증축, 외벽·지붕 교체, 단열 보강, 정밀 진단 후 방수·부분 보수까지
              건물 상태에 맞는 최적의 솔루션을 제공합니다.
            </p>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08}>
                <div className="rounded-3xl bg-mist p-8 h-full hover:bg-navy hover:text-white transition-colors duration-300 group">
                  <div className="text-sm font-extrabold text-navy-light group-hover:text-blue-300 tracking-[0.2em] mb-4">
                    0{i + 1}
                  </div>
                  <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-white mb-2">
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

      {/* 시공 사례 */}
      {remodelPortfolio.length > 0 && (
        <section className="py-24 md:py-32 bg-mist">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center mb-14">
              <p className="text-navy font-bold text-sm tracking-[0.18em] uppercase mb-3">
                Our Work
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
                증축·보수·리모델링 시공 사례
              </h2>
            </Reveal>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {remodelPortfolio.slice(0, 6).map((item, i) => (
                <Reveal key={item.id} delay={i * 0.08}>
                  <div className="rounded-2xl overflow-hidden shadow bg-white">
                    <div className="relative aspect-video">
                      <Image
                        src={item.src}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-bold text-gray-900">{item.title}</h3>
                      {item.location && (
                        <p className="inline-flex items-center gap-1 text-xs text-gray-400 mt-1">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>{item.location}
                        </p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="text-center mt-12">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-navy text-navy font-bold text-sm hover:bg-white transition-colors"
              >
                포트폴리오 더 보기 <span>→</span>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="relative py-28 overflow-hidden">
        <Image
          src="/images/building.png"
          alt=""
          fill
          className="object-cover object-top"
        />
        <div className="absolute inset-0 bg-navy-dark/85" />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
              증축·보수·리모델링, 우인산업과 함께하세요
            </h2>
            <p className="text-blue-100/80 mt-5 text-lg">
              풍부한 시공 경험과 전문 기술로 최적의 결과를 제공합니다.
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
