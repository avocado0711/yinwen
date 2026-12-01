import type { Metadata, Viewport } from "next";
import { DM_Mono, Urbanist } from "next/font/google";
import "./globals.css";

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
  display: "swap"
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap"
});

export const metadata: Metadata = {
  title: "因问：条件知识探索器",
  description:
    "把知乎上的多元回答拆成条件、证据和分歧，看清一个结论会在什么时候改变。",
  keywords: ["知乎黑客松", "AI", "知识探索", "RAG", "Agent"],
  authors: [{ name: "唐梓翔" }],
  openGraph: {
    title: "因问：条件知识探索器",
    description:
      "不急着给答案，先展示条件、证据和结论翻转点。",
    type: "website"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#c3d7e5"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      data-type="software"
      data-radius="soft"
      data-buttons="pill"
      className={`${urbanist.variable} ${dmMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
