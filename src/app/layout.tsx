import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Suspense } from "react"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Arul Store - Premium Tyres & Automotive Services | Perambalur",
  description:
    "Leading tyre dealer in Perambalur offering JK Tyre, Apollo, Goodyear, Bridgestone & more. Professional wheel alignment, balancing & automotive services.",
  keywords:
    "tyres, tires, JK Tyre, Apollo, Goodyear, Bridgestone, wheel alignment, balancing, Perambalur, automotive services",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">
        <Suspense fallback={null}>{children}</Suspense>
      </body>
    </html>
  )
}
