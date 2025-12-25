import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Nurul Islam Rimon · Backend Engineer & Entrepreneur",
  description:
    "Backend Engineer from Bangladesh specializing in NestJS, Redis, and scalable system architecture. Building production-ready SaaS and E-commerce solutions.",
  keywords: [
    "Backend Engineer Bangladesh",
    "NestJS Developer",
    "SaaS Engineer",
    "Redis Expert",
    "Full Stack Developer Bangladesh",
    "Backend Developer",
  ],
  authors: [{ name: "Nurul Islam Rimon" }],
  generator: "v0.app",
  openGraph: {
    title: "Nurul Islam Rimon · Backend Engineer & Entrepreneur",
    description: "Building reliable systems that scale. From concept to production.",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
