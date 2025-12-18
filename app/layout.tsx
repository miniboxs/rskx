import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // 基础元数据
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://your-domain.com"), // ⚠️ 替换为你的真实域名
  title: {
    default: "人生 K 线图 | 洞悉天命",
    template: "%s | 人生 K 线图", // 子页面标题模板，如 "分析报告 | 人生 K 线图"
  },
  description: "这不是迷信，这是数据科学。融合《三命通会》古籍智慧与 GPT-4 高维算法，为您绘制长达百年的运势 K 线。精准推演流年大运，揭示人生 34 岁与 42 岁关键转折点。知天命，改运势，决胜未来。",
  applicationName: "天机演算系统",
  authors: [{ name: "Tianji Lab", url: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://your-domain.com").origin }],
  generator: "Next.js",
  keywords: [
    "AI算命",
    "人生K线图",
    "八字排盘",
    "量化命理",
    "流年运势",
    "ChatGPT算命",
    "紫微斗数",
    "改运",
    "Cyber Fortune Telling"
  ],

  // 社交卡片 (Open Graph) - 适用于 微信、Facebook、Discord、LinkedIn
  openGraph: {
    title: "天机泄露：您的人生 K 线图已生成",
    description: "⚠️ 警告：数据揭示了您未来三年的关键转折。融合古法数术与 AI 算法，量化您的一生运势。点击查看您的宿命代码。",
    url: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://your-domain.com").origin,
    siteName: "人生 K 线图 (Life K-Line)",
    locale: "zh_CN",
    type: "website",
    images: [
      {
        url: "/og-image.png", // 下面我会教你如何生成这张图
        width: 1200,
        height: 630,
        alt: "人生 K 线图 - 赛博修仙版",
      },
    ],
  },

  // Twitter (X) 卡片 - 适用于 X.com
  twitter: {
    card: "summary_large_image", // 大图模式，视觉冲击力最强
    title: "人生 K 线图 | 洞悉天命",
    description: "凡夫畏果，菩萨畏因。AI 助您洞悉因果，把握人生牛市。",
    creator: "@your_twitter_handle", // 你的推特账号
    images: ["/og-image.png"],
  },

  // 图标配置
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png", // iOS 添加到主屏幕的图标
  },

  // 爬虫控制
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
