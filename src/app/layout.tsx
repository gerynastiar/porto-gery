import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import { site } from "@/content/site";
import { Providers } from "@/components/providers";
import { CanvasSidebars } from "@/components/canvas-sidebars";
import { GutterCreatures } from "@/components/gutter-creatures";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const description = `${site.name} — ${site.role}. ${site.tagline}. ${site.intro}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Gery's Portofolio",
    template: "%s — Gery's Portofolio",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  description: description.slice(0, 300),
  applicationName: "Gery's Portofolio",
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    site.name,
    site.role,
    "software engineer",
    "data scientist",
    "big data researcher",
    "machine learning",
    "data science portfolio",
    "distributed systems",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Gery's Portofolio",
    title: "Gery's Portofolio",
    description: site.tagline,
    locale: "en_US",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Gery's Portofolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gery's Portofolio",
    description: site.tagline,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
  ],
};

/**
 * Applies the saved theme (or the OS preference) before first paint so there
 * is no flash. Kept tiny and dependency-free on purpose.
 */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(!t||t==="light"){t="dark";try{localStorage.setItem("theme","dark")}catch(e){}}document.documentElement.setAttribute("data-theme",t)}catch(e){document.documentElement.setAttribute("data-theme","dark")}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geist.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-canvas text-fg">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:text-surface"
        >
          Skip to content
        </a>
        {/* Geckos & butterflies roaming the desktop gutters (behind the sidebar text) */}
        <GutterCreatures />
        {/* Canvas sidebars & telemetry in desktop gutters */}
        <CanvasSidebars />
        {/* Canvas → centred application window. Gutters stay visible on desktop. */}
        <div className="relative lg:px-6">
          <div className="app-frame flex flex-col">
            <Providers>{children}</Providers>
          </div>
        </div>
      </body>
    </html>
  );
}
