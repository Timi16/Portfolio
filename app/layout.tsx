import type React from "react"
import type { Metadata } from "next"
import { Caveat, Geist_Mono, Instrument_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans" })
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" })
const hand = Caveat({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-hand" })

export const metadata: Metadata = {
  title: "Timmy · Software engineer",
  description:
    "Software engineer in Lagos. CTO of Wheelers. Payments on Stellar, private money on Zcash, and the services underneath them.",
  icons: { icon: "/me.jpg" },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${sans.variable} ${mono.variable} ${hand.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
