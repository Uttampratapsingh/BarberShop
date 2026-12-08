import type { Metadata } from "next";
import BeautyJourney from "./BeautyJourney";
import BridalHero from "./BridalHero";
import BridalServices from "./BridalService";
import BridalServicesDetails from "./BridalServicesDetails";
import CertificationPrograms from "./CertificationPrograms";
import CertificationProgramsDetails from "./CertificationProgramsDetails";

const siteUrl = "https://www.gsobridalstudio.com";

export const metadata: Metadata = {
  title: "Bridal Makeup & Salon in Balachaur",
  description:
    "Discover bridal makeup, hairstyling, salon services, and beauty courses at GSO Bridal Studio in Balachaur, Punjab.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Bridal Makeup & Salon in Balachaur",
    description:
      "Discover bridal makeup, hairstyling, salon services, and beauty courses at GSO Bridal Studio in Balachaur, Punjab.",
    url: siteUrl
  },
  twitter: {
    title: "Bridal Makeup & Salon in Balachaur",
    description:
      "Discover bridal makeup, hairstyling, salon services, and beauty courses at GSO Bridal Studio in Balachaur, Punjab."
  }
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: "GSO Bridal Studio",
  url: siteUrl,
  image: `${siteUrl}/r11.png`,
  telephone: "+919781265400",
  email: "rajjpal33@gmail.com",
  priceRange: "₹200",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bulewal Morh, Near Kulwinder DJ, Balachur-Bhaddi Road",
    addressLocality: "Balachaur",
    addressRegion: "Punjab",
    postalCode: "144521",
    addressCountry: "IN"
  }
};

export default function Page() {
  return (
    <main className="home-page min-h-screen bg-[#713600] text-[#FDFBD4] flex flex-col items-start">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c")
        }}
      />
      {/* Full-bleed hero */}
      <BridalHero />
      <BridalServices/>
      <BridalServicesDetails/>
      <CertificationPrograms/>
      <CertificationProgramsDetails/>
      <BeautyJourney/>
    </main>
  );
}