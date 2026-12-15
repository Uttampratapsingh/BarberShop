import type { Metadata } from "next";
import BridalJourneyCTA from "./BridalJourneyCTA";
import OurServices from "./OurServices";
import WhyChooseUs from "./WhyChooseUs";
import SeoJsonLd from "../components/SeoJsonLd";
import FaqJsonLd from "../components/FaqJsonLd";

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "GSO Bridal Studio beauty services",
  itemListElement: [
    "Bridal Makeup",
    "Party Makeup",
    "Bridal Hairstyling",
    "Facials and Cleanups",
    "Waxing Services",
    "Nail Services"
  ].map((name, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name,
      provider: {
        "@type": "BeautySalon",
        "@id": "https://www.gsobridalstudio.com/#beautysalon",
        name: "GSO Bridal Studio"
      },
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Balachaur, Punjab"
      }
    }
  }))
};

export const metadata: Metadata = {
  title: "Bridal Makeup & Party Makeup Services in Balachaur",
  description:
    "Book bridal makeup, HD and airbrush makeup, hairstyling, engagement looks, party makeup, facials, waxing, nails, and beauty services in Balachaur.",
  alternates: {
    canonical: "/services"
  },
  openGraph: {
    title: "Bridal Makeup & Beauty Services in Balachaur",
    description:
      "Explore bridal makeup, hairstyling, and beauty services offered by GSO Bridal Studio in Balachaur, Punjab.",
    url: "/services",
    images: ["/og-image.jpg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Bridal Makeup & Beauty Services in Balachaur",
    description:
      "Explore bridal makeup, hairstyling, and beauty services offered by GSO Bridal Studio in Balachaur, Punjab."
  }
};

export default function ServicesPage(){
  return (
    <main className="min-h-screen bg-[#713600] text-[#FDFBD4] flex items-start mt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c")
        }}
      />
      <SeoJsonLd breadcrumbs={[
        { name: "Home", item: "https://www.gsobridalstudio.com/" },
        { name: "Services", item: "https://www.gsobridalstudio.com/services" }
      ]} />
      <FaqJsonLd faqs={[
        {
          question: "What bridal makeup services are available in Balachaur?",
          answer: "GSO Bridal Studio offers bridal makeup, HD and airbrush makeup, bridal hairstyling, engagement makeup, reception makeup, party makeup, and custom beauty packages."
        },
        {
          question: "Do you offer makeup trials before the wedding?",
          answer: "Call GSO Bridal Studio to confirm makeup trial availability, timing, and pricing for your wedding date."
        },
        {
          question: "How early should I book bridal makeup?",
          answer: "Booking as early as possible helps secure your preferred date and allows time to discuss the makeup style, trial, and wedding preparation."
        },
        {
          question: "Do you provide at-home bridal makeup services?",
          answer: "Travel availability and at-home service details can be confirmed directly with GSO Bridal Studio."
        }
      ]} />
      <div className="mx-auto w-full max-w-[1200px] px-6 py-12">
        <OurServices/>
        <div className="h-px w-full bg-[#C05800]" aria-hidden="true" />
        <WhyChooseUs/>
        <div className="h-px w-full bg-[#C05800]" aria-hidden="true" />
        <BridalJourneyCTA/>
      </div>
    </main>
  )
}
