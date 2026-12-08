import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import OutboundLink from "@/components/OutboundLink";
import YouTubeLite from "@/components/YouTubeLite";

export const metadata: Metadata = {
  title: "(주)우인산업 — 모든 채널 한눈에",
  description:
    "패널·지붕·강판공사 전문 (주)우인산업. 견적 문의·유튜브·인스타그램·블로그를 한 곳에서.",
  // 페이지 openGraph는 레이아웃 값을 통째로 대체하므로 썸네일을 다시 넣고, og:url은 공유한 주소 그대로 열리도록 비운다
  openGraph: {
    title: "(주)우인산업 — 모든 채널 한눈에",
    description: "패널·지붕·강판공사 전문 (주)우인산업. 견적 문의·채널 바로가기.",
    images: [
      {
        url: "/images/hero-slide-1.jpg",
        width: 1920,
        height: 1080,
        alt: "(주)우인산업 — 패널·지붕·강판공사 전문",
      },
    ],
  },
};

type LinkItem = {
  icon: ReactNode;
  label: string;
  sub?: string;
  href: string;
  primary?: boolean;
  event: string;
};

const topLinks: LinkItem[] = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-5 h-5 shrink-0" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></svg>,
    label: "무료 견적문의",
    sub: "온라인으로 빠르게 신청",
    href: "https://quote.wooin-j.co.kr",
    primary: true,
    event: "link_quote",
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="w-5 h-5 shrink-0" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" /></svg>,
    label: "전화 상담",
    sub: "031-662-7890",
    href: "tel:031-662-7890",
    event: "link_call",
  },
];

const YOUTUBE_CHANNEL = "https://www.youtube.com/@wooin_co";
const INSTAGRAM = "https://www.instagram.com/wooin_corp/";
const BLOG = "https://blog.naver.com/wooin-in";

function LinkButton({ link }: { link: LinkItem }) {
  const isExternal = link.href.startsWith("http");
  return (
    <OutboundLink
      event={link.event}
      href={link.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className={`block rounded-2xl px-5 py-4 text-center transition-all active:scale-[0.98] ${
        link.primary
          ? "bg-navy text-white shadow-lg hover:bg-navy-dark"
          : "bg-mist text-gray-800 border border-gray-200 hover:bg-gray-100"
      }`}
    >
      <span className="font-bold inline-flex items-center gap-1.5">
        {link.icon}
        {link.label}
      </span>
      {link.sub && (
        <span
          className={`block text-xs mt-0.5 ${
            link.primary ? "text-blue-100/70" : "text-gray-500"
          }`}
        >
          {link.sub}
        </span>
      )}
    </OutboundLink>
  );
}

export default function LinkPage() {
  return (
    <div className="min-h-screen bg-navy-dark flex justify-center sm:py-10 sm:px-4">
      <div className="w-full max-w-md sm:bg-gray-100 sm:rounded-[2.75rem] sm:p-2.5 sm:shadow-2xl">
        <div className="bg-white sm:rounded-[2.25rem] overflow-hidden">
        {/* 커버 사진 */}
        <div className="relative h-44 sm:h-52">
          <Image
            src="/images/building.jpg"
            alt="(주)우인산업 사옥"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 448px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />
        </div>

        <div className="px-5 pb-12">
          {/* 프로필 */}
          <div className="-mt-14 relative flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-white shadow-xl ring-4 ring-white flex items-center justify-center p-4">
              <Image
                src="/images/logo-navy.png"
                alt="(주)우인산업 로고"
                width={1105}
                height={493}
                className="w-full h-auto"
                priority
              />
            </div>
            <h1 className="mt-5 text-2xl font-extrabold text-gray-900">
              (주)우인산업
            </h1>
            <p className="mt-2 text-gray-500 text-sm leading-relaxed">
              내일을 짓는 기술, 사람을 향한 우인(佑人)
              <br />
              패널 · 지붕 · 강판공사 전문 기업
            </p>
          </div>

          {/* 견적문의 · 전화 */}
          <div className="mt-9 space-y-3.5">
            {topLinks.map((link) => (
              <LinkButton key={link.label} link={link} />
            ))}
          </div>

          {/* 유튜브 홍보영상 (자동재생 없음) */}
          <div className="mt-5 rounded-2xl overflow-hidden shadow-lg aspect-video bg-black">
            <YouTubeLite id="pdJUpg7AOUs" title="(주)우인산업 홍보영상" sizes="(max-width: 768px) 100vw, 448px" />
          </div>

          {/* 유튜브 배너 (채널 바로가기) */}
          <OutboundLink
            event="link_youtube"
            href={YOUTUBE_CHANNEL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="우인산업 유튜브 채널"
            className="mt-3.5 block rounded-2xl overflow-hidden shadow-lg transition-transform active:scale-[0.98] hover:brightness-105"
          >
            <Image
              src="/images/link-youtube.png"
              alt="우인산업 유튜브 채널"
              width={1600}
              height={900}
              sizes="(max-width: 768px) 100vw, 448px"
              className="w-full h-auto"
            />
          </OutboundLink>

          {/* 인스타그램 + 블로그 배너 */}
          <div className="mt-3.5 grid grid-cols-2 gap-3.5">
            <OutboundLink
              event="link_instagram"
              href={INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="우인산업 인스타그램"
              className="block rounded-2xl overflow-hidden shadow-lg transition-transform active:scale-[0.98] hover:brightness-105"
            >
              <Image
                src="/images/link-insta.png"
                alt="우인산업 인스타그램"
                width={1605}
                height={1277}
                sizes="(max-width: 768px) 50vw, 224px"
                className="w-full h-auto"
              />
            </OutboundLink>
            <OutboundLink
              event="link_blog"
              href={BLOG}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="우인산업 네이버 블로그"
              className="block rounded-2xl overflow-hidden shadow-lg transition-transform active:scale-[0.98] hover:brightness-105"
            >
              <Image
                src="/images/link-blog.png"
                alt="우인산업 네이버 블로그"
                width={1605}
                height={1277}
                sizes="(max-width: 768px) 50vw, 224px"
                className="w-full h-auto"
              />
            </OutboundLink>
          </div>

          {/* 푸터 */}
          <div className="mt-8 flex flex-col items-center gap-1.5">
            <p className="text-center text-xs text-gray-500">
              © (주)우인산업 WOOIN Construction Industry
            </p>
            <a
              href="/privacy"
              className="text-xs text-gray-500 underline underline-offset-2 hover:text-gray-600 transition-colors"
            >
              개인정보 처리방침
            </a>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
