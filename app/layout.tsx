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
    default: "GSO Bridal Studio | Bridal Makeup & Salon in Balachaur",
    template: "%s | GSO Bridal Studio"
  },
  description:
    "Bridal makeup, hairstyling, salon services, and beauty courses at GSO Bridal Studio in Balachaur, Punjab.",
  icons: {
    icon: "/r11.png"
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