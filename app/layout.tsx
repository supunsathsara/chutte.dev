import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Instrument_Serif } from "next/font/google"
import { Suspense } from "react"
import "./globals.css"

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-serif",
  weight: "400",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://chutte.dev"),
  title: {
    default: "chutte.dev",
    template: "%s | chutte.dev",
  },
  description: "Just a chill space for now. The digital playground of Supun Sathsara (Chutte).",
  keywords: ["Supun Sathsara", "Chutte", "Software Engineer", "Creative Developer", "Portfolio", "Web Development"],
  authors: [{ name: "Supun Sathsara", url: "https://supunsathsara.com" }],
  creator: "Supun Sathsara",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://chutte.dev",
    title: "chutte.dev",
    description: "Just a chill space for now. The digital playground of Supun Sathsara (Chutte).",
    siteName: "chutte.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "chutte.dev",
    description: "Just a chill space for now. The digital playground of Supun Sathsara (Chutte).",
    creator: "@supunsathsara",
  },
  icons: {
    icon: "/favicon.ico",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} antialiased`}>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
