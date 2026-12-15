import type { Metadata } from "next";
import BeautyJourney from "./BeautyJourney";
import BridalHero from "./BridalHero";
import BridalServices from "./BridalService";
import BridalServicesDetails from "./BridalServicesDetails";
import CertificationPrograms from "./CertificationPrograms";
import CertificationProgramsDetails from "./CertificationProgramsDetails";
import SeoJsonLd from "./components/SeoJsonLd";

const siteUrl = "https://www.gsobridalstudio.com";

export const metadata: Metadata = {
  title: "Bridal Makeup & Beauty Salon in Balachaur",
  description:
    "Discover HD and airbrush bridal makeup, Punjabi wedding looks, hairstyling, salon services, and beauty courses at GSO Bridal Studio in Balachaur.",
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Bridal Makeup & Beauty Salon in Balachaur",
    description:
      "HD and airbrush bridal makeup, Punjabi wedding looks, hairstyling, salon services, and beauty courses in Balachaur.",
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
  description: "GSO Bridal Studio provides bridal makeup, party makeup, hairstyling, salon services, and professional beauty courses in Balachaur, Punjab.",
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Balachaur, Punjab"
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      opens: "09:00",
      closes: "19:00"
    }
  ],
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
      <SeoJsonLd breadcrumbs={[{ name: "Home", item: siteUrl }]} />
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