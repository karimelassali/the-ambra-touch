import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { TranslationProvider } from "./i18n/TranslationContext";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AMBRA — Event Content Creation | Illustrations",
  description: "Luxury event content creation and custom illustrations by AMBRA. Bespoke invitations, welcome signs, and stationery for weddings and cultural celebrations.",
  keywords: ["event content creation", "illustrations", "bespoke invitations", "wedding stationery", "luxury events", "AMBRA", "the_ambra_touch"],
  authors: [{ name: "AMBRA" }],
  creator: "AMBRA",
  publisher: "AMBRA",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://the-ambra-touch.vercel.app"),
  alternates: {
    canonical: "/",
    languages: {
      "it-IT": "/it",
      "en-US": "/en",
      "ur-PK": "/ur",
    },
  },
  openGraph: {
    title: "AMBRA — Event Content Creation | Illustrations",
    description: "Bespoke visual identities for your most cherished moments. Luxury invitations and event branding.",
    url: "https://ambratouch.com",
    siteName: "AMBRA",
    images: [
      {
        url: "/opengraph-image.jpg",
        width: 1200,
        height: 630,
        alt: "AMBRA Portfolio Showcase",
      },
    ],
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AMBRA — Event Content Creation | Illustrations",
    description: "Bespoke visual identities for your most cherished moments. Luxury invitations and event branding.",
    images: ["/opengraph-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.jpg",
    shortcut: "/icon.jpg",
    apple: "/icon.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink overflow-x-hidden w-full">
        <TranslationProvider>
          <div className="overflow-x-hidden w-full flex flex-col min-h-screen">
            {children}
          </div>
        </TranslationProvider>
      </body>
    </html>
  );
}
