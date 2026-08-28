import type React from "react"
import type { Metadata } from "next"
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
})
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://sashipritam.com"),
  title: "Sashi Pritam Manandi Anand",
  description:
    "AI/ML Engineer and Technology Leader specializing in LLM-powered systems, data engineering, and full-stack development. Experience at Incedo, NTT DATA, Intel, and Corizo.",
  keywords: "AI Engineer, Machine Learning, Software Developer, Data Science, Technology Leader, Innovation",
  authors: [{ name: "Sashi Pritam Manandi Anand" }],
  openGraph: {
    title: "Sashi Pritam Manandi Anand",
    description: "AI/ML Engineer with expertise in LLM systems, data engineering, and full-stack development",
    url: "https://sashipritam.com",
    siteName: "Sashi Pritam Portfolio",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-grain">
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem={false} disableTransitionOnChange>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
