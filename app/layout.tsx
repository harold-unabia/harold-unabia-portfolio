import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Poppins, Playfair_Display, Caveat } from "next/font/google"

import { Footer } from "@/components/layout/footer"
import { Navbar } from "@/components/layout/navbar"
import MouseEffects from "@/components/motion/mouse-effects"
import AuroraGradient from "@/components/motion/aurora-gradient"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { siteConfig } from "@/lib/site-config"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
})

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: "Harold J. Unabia | Administrative Professional",
    template: "%s | Harold J. Unabia",
  },

  description:
    "Portfolio of Harold J. Unabia, an administrative professional with experience in SAP S/4HANA, SAP Fiori, procurement support, reporting, documentation, and cross-functional coordination.",

  keywords: [
    "Harold J. Unabia",
    "Administrative Professional",
    "SAP S/4HANA",
    "SAP Fiori",
    "Procurement Support",
    "Vendor Billing",
    "Microsoft Excel",
    "Business Reporting",
    "Administrative Operations",
    "Manila Philippines",
  ],

  authors: [
    {
      name: "Harold J. Unabia",
    },
  ],

  creator: "Harold J. Unabia",

  openGraph: {
    type: "website",
    locale: "en_PH",
    url: siteConfig.url,
    title: "Harold J. Unabia | Administrative Professional",
    description:
      "SAP-enabled administrative, procurement, reporting, and cross-functional coordination experience.",
    siteName: "Harold J. Unabia",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Harold J. Unabia portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Harold J. Unabia | Administrative Professional",
    description:
      "SAP-enabled administrative, procurement, reporting, and cross-functional coordination experience.",
    images: [siteConfig.ogImage],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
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

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    {
      media: "(prefers-color-scheme: light)",
      color: "white",
    },
    {
      media: "(prefers-color-scheme: dark)",
      color: "black",
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${poppins.variable} ${playfair.variable} ${caveat.variable} bg-background`}
    >
      <body className="min-h-dvh font-sans antialiased overflow-x-clip">
        <MouseEffects
          interactionMode="sniper"
          color="#0D518C"
          effectSize={65}
          duration={0.3}
          strokeWidth={1.5}
          showLabel={false}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <AuroraGradient />
          <a
            href="#home"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-100 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>

          <div className="relative z-1 flex min-h-dvh flex-col">
            <Navbar />

            <main className="relative z-1 flex-1 overflow-x-clip">{children}</main>

            <Footer />
          </div>
        </ThemeProvider>

        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
