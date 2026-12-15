import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import WhatsAppButton from "./components/wp";
import SiteFooter from "./SiteFooter";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.gsobridalstudio.com"),
  title: {
    default: "GSO Bridal Studio | Bridal Makeup & Beauty Salon in Balachaur",
    template: "%s | GSO Bridal Studio"
  },
  description:
    "Bridal makeup, party makeup, hairstyling, salon services, and professional beauty courses at GSO Bridal Studio in Balachaur, Punjab.",
  keywords: [
    "bridal makeup Balachaur",
    "makeup artist in Balachaur",
    "beauty salon Balachaur",
    "Punjabi bridal makeup",
    "party makeup Punjab",
    "makeup course Balachaur",
    "beauty academy Balachaur"
  ],
  authors: [{ name: "GSO Bridal Studio" }],
  creator: "GSO Bridal Studio",
  publisher: "GSO Bridal Studio",
  applicationName: "GSO Bridal Studio",
  category: "Beauty and Personal Care",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: [
      {
        url: "/favicon.png",
        type: "image/png",
        sizes: "192x192"
      },
      {
        url: "/r11.png",
        type: "image/png",
        sizes: "1254x1254"
      }
    ],
    shortcut: "/favicon.png",
    apple: "/favicon.png"
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "GSO Bridal Studio",
    images: [
      {
        url: "/r11.png",
        width: 1280,
        height: 1280,
        alt: "GSO Bridal Studio"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    images: ["/r11.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={spaceGrotesk.variable}>
        <Header />
        {children}
        <WhatsAppButton/>
        <SiteFooter/>
      </body>
    </html>
  );
}