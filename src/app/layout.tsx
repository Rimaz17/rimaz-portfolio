import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "lenis/dist/lenis.css"
import "./globals.css"
import { SmoothScroll } from "@/components/site/SmoothScroll"
import { SiteDock } from "@/components/site/SiteDock"
import { person } from "@/content/site"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  // Vercel sets this to the production domain; locally it falls back to the dev server.
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  ),
  title: { default: `${person.name} · ${person.role}`, template: `%s · ${person.name}` },
  description: person.intro,
  authors: [{ name: person.name }],
  openGraph: { title: person.name, description: person.intro, type: "website" },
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
