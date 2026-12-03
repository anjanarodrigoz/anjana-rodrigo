import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"

import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://www.anjanarodrigo.com"),
  title: "Anjana Rodrigo | Founder of MineBook | CTO @ Starloge | Mining Engineer",
  description:
    "Portfolio of Anjana Rodrigo: founder of MineBook, CTO at Starloge and mining engineer. Projects, experience and published IEEE research.",
  openGraph: {
    title: "Anjana Rodrigo | Engineering Ideas Into Digital Reality",
    description: "Founder of MineBook, CTO at Starloge and mining engineer. Projects, experience and published IEEE research.",
    images: ["/assets/brand/cover.jpg"],
    type: "website",
  },
}

export const viewport: Viewport = { themeColor: "#FD5401", width: "device-width", initialScale: 1 }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Instrument+Sans:wght@400;500;600&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  )
}
