import type { Metadata } from "next";
import ContactSection from "./ContactSection";

export const metadata: Metadata = {
  title: "Contact & Book an Appointment",
  description:
    "Contact GSO Bridal Studio in Balachaur, Punjab, to ask about bridal makeup, hairstyling, salon services, and appointments.",
  alternates: {
    canonical: "/contact-us"
  },
  openGraph: {
    title: "Contact & Book an Appointment",
    description:
      "Contact GSO Bridal Studio in Balachaur, Punjab, to ask about bridal makeup, hairstyling, salon services, and appointments.",
    url: "/contact-us"
  },
  twitter: {
    title: "Contact & Book an Appointment",
    description:
      "Contact GSO Bridal Studio in Balachaur, Punjab, to ask about bridal makeup, hairstyling, salon services, and appointments."
  }
};

export default function ContactUsPage(){
  return (
    <main className="min-h-screen bg-[#FDFBD4] text-[#713600] flex items-start ">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-12 mt-20">
        <ContactSection/>
      </div>
    </main>
  )
}
