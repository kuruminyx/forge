import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })

export const metadata: Metadata = {
  metadataBase: new URL("https://forgeteam.in"),
  title: "Forge — Software That Runs Your Business",
  description: "Forge is a digital product studio in India building micro-SaaS tools, business automation systems, custom CRMs, high-performance websites, SEO, and growth systems.",
  keywords: ["digital product studio India", "micro SaaS development", "business automation", "custom CRM", "web development India", "technical SEO"],
  authors: [{ name: "Forge", url: "https://forgeteam.in" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Forge — We forge software that runs your business.",
    description: "Micro-SaaS tools, automation, CRMs, and websites — engineered in India, built for the world.",
    type: "website",
    url: "https://forgeteam.in",
    siteName: "Forge",
  },
  twitter: {
    card: "summary_large_image",
    title: "Forge — Software That Runs Your Business",
    description: "Micro-SaaS, automation, CRMs, and high-performance websites engineered in India.",
  },
  icons: { icon: "/icon.svg" },
}

export const viewport: Viewport = {
  themeColor: "#1b1916",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
