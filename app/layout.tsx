import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kbrs.co.kr"),
  title: "주식회사 켈베로스 | AI 브랜드 필름 · 인스타그램 퍼포먼스 · 팝업·전시",
  description:
    "전문 비주얼 콘텐츠팀을 운용하며 기획부터 제작·집행까지 한 팀이 담당하는 브랜드 프로덕션 & 마케팅. AI 하이브리드 브랜드 필름(착수 후 2주 이내), 인스타그램 퍼포먼스 마케팅, 팝업·전시 기획·운영. 주식회사 켈베로스.",
  keywords:
    "켈베로스, 캘베로스, 캘배로스, kerberos, 브랜드 필름, AI 영상 제작, 인스타그램 퍼포먼스, 팝업스토어, 전시 기획, 마케팅 대행",
  icons: [{ url: "/kerberos.ico", sizes: "32x32" }],
  openGraph: {
    type: "website",
    title: "주식회사 켈베로스 — 브랜드의 제품력을 가장 빠르게, 가장 선명하게",
    description:
      "AI 하이브리드 브랜드 필름 · 인스타그램 퍼포먼스 · 팝업·전시. 기획부터 제작, 집행까지 한 팀이 담당합니다.",
    url: "https://www.kbrs.co.kr",
    siteName: "KERBEROS",
    images: [{ url: "/img/og-kerberos.jpg", width: 1200, height: 630, alt: "KERBEROS" }],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://www.kbrs.co.kr" },
  other: {
    "naver-site-verification": "8a7e0d9d6129d738361a077917594af970af56d6",
    "google-site-verification": "rqTW3JwDaXEkhKqfZf_UqOeIWfzlEGVGHU5ap1dQloM",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
