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
  alternates: {
    canonical: "/"
  },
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
  icons: {
    icon: [
      {
        url: "/favicon.png",
        type: "image/webp",
        sizes: "192x192"
      },
      {
        url: "/r11.webp",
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
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "GSO Bridal Studio bridal makeup and beauty courses in Balachaur"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "GSO Bridal Studio | Bridal Makeup in Balachaur",
    description:
      "Bridal makeup, party makeup, hairstyling, salon services, and professional beauty courses in Balachaur.",
    images: ["/og-image.jpg"]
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