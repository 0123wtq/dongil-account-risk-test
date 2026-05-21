import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "내 계좌 위험도 테스트 | 돈길",
  description:
    "지금 당신 계좌, 터질 확률 몇 %일까? 3분 만에 무료로 진단해보세요.",
  openGraph: {
    title: "내 계좌 위험도 테스트",
    description: "지금 당신 계좌, 터질 확률 몇 %일까? 3분 만에 무료 진단",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0b0f1a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0b0f1a] text-white">
        {children}
      </body>
    </html>
  );
}
