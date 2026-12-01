import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "lenis/dist/lenis.css"
import "./globals.css"
import { SmoothScroll } from "@/components/site/SmoothScroll"
import { SiteDock } from "@/components/site/SiteDock"
import { person } from "@/content/site"
import { siteDescription, siteTitle, siteUrl } from "@/content/seo"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: `%s | ${person.name}` },
  description: siteDescription,
  applicationName: `${person.name} · Portfolio`,
  authors: [{ name: person.name, url: siteUrl }],
  creator: person.name,
  keywords: [person.name, "Rimaz", "Saththar", "Rimaz Saththar portfolio", "backend engineer", "distributed systems", "QuickBrix", "open source", "OpenSSL", "Jaeger", "Sorbet"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${person.name} · Portfolio`,
    title: siteTitle,
    description: siteDescription,
    locale: "en_US",
    firstName: "Rimaz",
    lastName: "Saththar",
  },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  // Google Search Console ownership check. Keep it, or the site stops being verified.
  verification: { google: "Iknpj5nDMC76Zu-Oj0z-9XWI6rCF_LDuLVTZ-C0Asvo" },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f6f6f7",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="desk-dots min-h-dvh">
        <SmoothScroll />
        {children}
        <SiteDock />
      </body>
    </html>
  )
}
