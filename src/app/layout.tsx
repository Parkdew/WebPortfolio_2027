import { Suspense } from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { PageTransitionLoader } from "@/components/PageTransitionLoader";
import { MouseGlow } from "@/components/MouseGlow";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PARK YISEL — Portfolio",
  description:
    "UI/UX, Exhibition Design, and Creative Direction Portfolio of Park Yisel.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${jakarta.variable} h-full`}>
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#f7f7f7] text-[#111111]">
        <ScrollProgressBar />
        <MouseGlow />
        <Suspense fallback={null}>
          <PageTransitionLoader />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
