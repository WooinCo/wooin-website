import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";
import SiteChrome from "@/components/SiteChrome";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/lib/site-url";
import ConversionTracker from "@/components/ConversionTracker";
import StructuredData from "@/components/StructuredData";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "(주)우인산업 | WOOIN Construction Industry",
    template: "%s | (주)우인산업",
  },
  description:
    "내일을 짓는 기술, 사람을 향한 우인(佑人). 패널공사, 지붕공사, 강판공사 전문 기업. 경기도 평택 소재. 031-662-7890",
  keywords: "우인산업, 패널공사, 지붕공사, 강판공사, 평택 건설, 샌드위치 패널, 강판공사",
  openGraph: {
    title: "(주)우인산업 | 패널·지붕·강판공사 전문",
    description:
      "내일을 짓는 기술, 사람을 향한 우인(佑人). 공장·창고·물류센터 신축부터 태양광 시공까지. ☎ 031-662-7890",
    url: "/",
    siteName: "(주)우인산업",
    images: [
      {
        url: "/images/hero-slide-1.jpg",
        width: 1920,
        height: 1080,
        alt: "(주)우인산업 — 패널·지붕·강판공사 전문",
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "(주)우인산업 | 패널·지붕·강판공사 전문",
    description:
      "내일을 짓는 기술, 사람을 향한 우인(佑人). 공장·창고·물류센터 신축부터 태양광까지.",
    images: ["/images/hero-slide-1.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen flex flex-col">
        <SiteChrome footer={<Footer />}>{children}</SiteChrome>
        <Analytics />
        <ConversionTracker />
        <StructuredData />
      </body>
    </html>
  );
}
