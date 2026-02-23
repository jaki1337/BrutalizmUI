import "@/styling/globals.css"

import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"

import Navbar from "@/components/app/navbar"
import ScrollToTop from "@/components/app/scroll-to-top"
import SetStylingPref from "@/components/app/set-styling-pref"
import { ThemeProvider } from "@/components/app/theme-provider"
import { Toaster } from "@/components/ui/sonner"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: false,
})

export const metadata: Metadata = {
  title: {
    default:
      "BrutalizmUI - Start making neobrutalism layouts today",
    template: `%s - BrutalizmUI`,
  },
  description:
    "A collection of neobrutalism-styled components based on shadcn/ui.",
  keywords: [
    "neobrutalism",
    "BrutalizmUI",
    "neobrutalism tailwind",
    "react neobrutalism",
    "react tailwind components",
    "shadcn components",
    "shadcn neobrutalism",
  ],
  authors: [{ name: "Samuel Breznjak", url: "https://github.com/ekmas" }],
  openGraph: {
    type: "website",
    description:
      "A collection of neobrutalism-styled components based on shadcn/ui.",
    images: ["https://brutalizmui.pages.dev/preview.png"],
    url: "https://brutalizmui.pages.dev/",
    title: "BrutalizmUI",
  },
  metadataBase: new URL("https://brutalizmui.pages.dev/"),
  twitter: {
    card: "summary_large_image",
    title: "BrutalizmUI - Start making neobrutalism layouts",
    description:
      "A collection of neobrutalism-styled components based on shadcn/ui.",
    images: ["https://brutalizmui.pages.dev/preview.png"],
    creator: "@samuelbreznjak",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html className="scroll-smooth" suppressHydrationWarning lang="en">
      <body className={dmSans.className}>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-5 focus:left-5 z-[100] rounded-base border-2 border-border bg-main px-4 py-2 font-heading text-main-foreground shadow-shadow transition-all focus:translate-x-boxShadowX focus:translate-y-boxShadowY focus:shadow-none"
          >
            Skip to content
          </a>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            disableTransitionOnChange
          >
            <Navbar />
            {children}
            <SetStylingPref />
            <ScrollToTop />
            <Toaster />
          </ThemeProvider>
      </body>
    </html>
  )
}