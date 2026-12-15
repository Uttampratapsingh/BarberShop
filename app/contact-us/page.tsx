import type { Metadata } from "next";
import ContactSection from "./ContactSection";
import SeoJsonLd from "../components/SeoJsonLd";
import FaqJsonLd from "../components/FaqJsonLd";

export const metadata: Metadata = {
  title: "Book Bridal Makeup in Balachaur | Contact GSO",
  description:
    "Contact GSO Bridal Studio in Balachaur to book bridal makeup, party makeup, hairstyling, beauty appointments, or professional courses.",
  alternates: {
    canonical: "/contact-us"
  },
  openGraph: {
    title: "Contact & Book an Appointment",
    description:
      "Contact GSO Bridal Studio in Balachaur, Punjab, to ask about bridal makeup, hairstyling, salon services, and appointments.",
    url: "/contact-us",
    images: ["/og-image.jpg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact & Book an Appointment",
    description:
      "Contact GSO Bridal Studio in Balachaur, Punjab, to ask about bridal makeup, hairstyling, salon services, and appointments."
  }
};

export default function ContactUsPage(){
  return (
    <main className="min-h-screen bg-[#FDFBD4] text-[#713600] flex items-start ">
      <SeoJsonLd breadcrumbs={[
        { name: "Home", item: "https://www.gsobridalstudio.com/" },
        { name: "Contact", item: "https://www.gsobridalstudio.com/contact-us" }
      ]} />
      <FaqJsonLd faqs={[
        {
          question: "How do I book a bridal makeup appointment?",
          answer: "Call GSO Bridal Studio or send an inquiry with your wedding date, location, makeup type, and preferred appointment time."
        },
        {
          question: "Where is GSO Bridal Studio located?",
          answer: "GSO Bridal Studio is at Bulewal Morh, Near Kulwinder DJ, Balachaur-Bhaddi Road, Balachaur, Punjab 144521."
        },
        {
          question: "How quickly will GSO Bridal Studio respond?",
          answer: "Inquiries submitted through the website are typically responded to within 24 hours."
        }
      ]} />
      <div className="mx-auto w-full max-w-[1200px] px-6 py-12 mt-20">
        <ContactSection/>
      </div>
    </main>
  )
}
