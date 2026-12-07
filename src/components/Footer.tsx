import Link from "next/link";
import Image from "next/image";

const sitemap = [
  { href: "/about", label: "회사소개" },
  { href: "/business", label: "사업영역" },
  { href: "/portfolio", label: "포트폴리오" },
  { href: "/contact", label: "견적문의" },
];

const sns = [
  { href: "https://blog.naver.com/wooin-in", label: "네이버 블로그" },
  { href: "https://www.youtube.com/@wooin_co", label: "YouTube" },
  { href: "https://www.instagram.com/wooin_corp/", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      {/* 상단 CTA 바 */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-extrabold">
              패널·지붕·강판공사, 우인산업과 함께하세요
            </h3>
            <p className="text-blue-200/70 text-sm mt-1.5">
              담당자가 직접 확인 후 무료로 견적을 안내해 드립니다.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:031-662-7890"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/30 text-white font-bold text-sm hover:bg-white/10 transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4 shrink-0" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" /></svg>
              031-662-7890
            </a>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full bg-white text-navy font-bold text-sm hover:bg-blue-50 transition-colors"
            >
              온라인 견적문의
            </Link>
          </div>
        </div>
      </div>

      {/* 본문 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* 회사 정보 */}
          <div className="md:col-span-5">
            {/* 로고: 이미지 내부 여백 왼쪽 크롭 → 텍스트와 왼쪽 정렬 */}
            <div className="overflow-hidden" style={{ height: "112px", width: "160px" }}>
              <Image
                src="/images/logo-white.png"
                alt="(주)우인산업 로고"
                width={1105}
                height={493}
                style={{ height: "112px", width: "auto", marginLeft: "-53px", maxWidth: "none" }}
                priority
              />
            </div>
            <p className="text-blue-200/70 text-sm mt-5 leading-relaxed">
              내일을 짓는 기술, 사람을 향한 우인(佑人).
              <br />
              정직한 시공과 책임감으로 고객의 신뢰에 보답하겠습니다.
            </p>
            <div className="mt-6 space-y-1.5 text-sm text-blue-100/80">
              <p>경기도 평택시 목천로 74-28</p>
              <p>
                대표이사 조안다 &nbsp;|&nbsp; <span className="whitespace-nowrap">TEL 031-662-7890</span> &nbsp;|&nbsp;{" "}
                <span className="whitespace-nowrap">FAX 031-662-7891</span>
              </p>
              <p>사업자등록번호 460-87-00805</p>
              <p>시공지역 전국</p>
            </div>
          </div>

          {/* 사이트맵 */}
          <div className="md:col-span-3">
            <h4 className="font-bold text-sm tracking-wider text-blue-300 mb-4">
              SITEMAP
            </h4>
            <ul className="space-y-2.5">
              {sitemap.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-blue-100/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SNS */}
          <div className="md:col-span-4">
            <h4 className="font-bold text-sm tracking-wider text-blue-300 mb-4">
              SNS CHANNEL
            </h4>
            <ul className="space-y-2.5">
              {sns.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-100/80 hover:text-white transition-colors inline-flex items-center gap-1.5"
                  >
                    {item.label}
                    <span className="text-xs">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-3 text-center text-blue-200/70 text-xs">
          <span>
            © {new Date().getFullYear()} (주)우인산업 WOOIN Construction
            Industry. All rights reserved.
          </span>
          <span className="hidden sm:inline">|</span>
          <Link href="/privacy" className="hover:text-blue-100 transition-colors underline underline-offset-2">
            개인정보 처리방침
          </Link>
        </div>
      </div>
    </footer>
  );
}
