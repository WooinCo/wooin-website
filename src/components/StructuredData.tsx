import { SITE_URL } from "@/lib/site-url";

/** 검색엔진용 회사 정보(JSON-LD). 사이트에 공개된 정보만 담는다. */
export default function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${SITE_URL}/#organization`,
    name: "(주)우인산업",
    alternateName: "WOOIN Construction Industry",
    description:
      "공장·창고·물류센터 신축, 증축·보수·리모델링, 태양광(솔라루프) 시공 전문 기업. 패널·지붕·강판공사.",
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-navy.png`,
    image: `${SITE_URL}/images/hero-slide-1.jpg`,
    telephone: "+82-31-662-7890",
    faxNumber: "+82-31-662-7891",
    email: "sseriza00@gmail.com",
    foundingDate: "2018",
    address: {
      "@type": "PostalAddress",
      streetAddress: "목천로 74-28",
      addressLocality: "평택시",
      addressRegion: "경기도",
      addressCountry: "KR",
    },
    areaServed: { "@type": "Country", name: "대한민국" },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
    knowsAbout: ["신축공사", "증축·보수·리모델링", "태양광(솔라루프)", "패널공사", "지붕공사", "강판공사"],
    sameAs: [
      "https://www.youtube.com/@wooin_co",
      "https://www.instagram.com/wooin_corp/",
      "https://blog.naver.com/wooin-in",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
    />
  );
}
