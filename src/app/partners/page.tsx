import type { Metadata } from "next";
import Image from "next/image";
import PageBanner from "@/components/PageBanner";
import Reveal from "@/components/Reveal";
import { partners } from "@/lib/partners";

export const metadata: Metadata = {
  title: "협력사",
  description: "우인산업의 협력 기업 현황입니다.",
};

export default function Partners() {
  return (
    <div>
      <PageBanner
        eyebrow="Partnership"
        title="협력사"
        subtitle="상생의 파트너십으로 더 나은 건축 솔루션을 만들어 갑니다."
        current="협력사"
        imageSrc="/images/building.jpg"
      />

      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <p className="text-navy font-bold text-sm tracking-[0.2em] uppercase mb-3">
              Partnership Status
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              (주)우인산업 협력기업 현황
            </h2>
            <p className="text-gray-500 mt-6 max-w-2xl mx-auto leading-relaxed">
              우인산업은 단순한 협력을 넘어 <strong className="text-gray-800">상생</strong>의 관계를 추구합니다.
              파트너사와 함께 기술을 나누고 신뢰를 쌓으며, 모두가 <strong className="text-gray-800">함께 성장하는 건축 생태계</strong>를 만들어 갑니다.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {partners.map((partner, i) => (
              <Reveal key={partner.name} delay={i * 0.05}>
                <div className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 shadow-sm hover:shadow-md transition-shadow aspect-[4/3]">
                  <div className="w-40 h-16 shrink-0 flex items-center justify-center">
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      width={120}
                      height={56}
                      className="max-w-[120px] max-h-14 w-auto h-auto object-contain"
                      style={{ transform: `scale(${partner.scale})` }}
                    />
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-gray-800 text-sm leading-snug">
                      {partner.name}
                    </p>
                    {partner.group && (
                      <p className="text-xs text-gray-500 mt-0.5">{partner.group}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-20 text-center">
              <p className="text-gray-500 leading-relaxed">
                우인산업은 우수한 파트너사들과 함께 더 견고한 건축 솔루션을 완성해 나갑니다.
              </p>
              <p className="font-bold text-gray-800 mt-2">
                최고의 기술력과 최적의 공정 효율을 위해 신뢰할 수 있는 파트너사와 동행합니다.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
