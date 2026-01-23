import "./globals.css";

import type { Metadata, Viewport } from "next";
import { BottomNav } from "@/components/common/bottom-nav";

export const metadata: Metadata = {
  title: "가족 약 안전 확인",
  description:
    "가족이 공유한 약 성분/주의사항을 기반으로 중복 복용·상호작용 가능성을 빠르게 확인하는 정보 제공형 서비스",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "가족 약 안전",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#25c9b8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="bg-[var(--color-bg)]">
        <div className="mx-auto min-h-dvh max-w-md">
          <main className="pb-20">{children}</main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}

