import type { Metadata } from "next";
import AboutLegacy from "./AboutLegacy";
import BeautyFeatures from "./BeautyFeatures";
import CommitmentSection from "./CommitmentSection";
import OurFoundation from "./OurFoundation";
import TransformationCTA from "./TransformationCTA";

export const metadata: Metadata = {
  title: "About Our Bridal Studio",
  description:
    "Meet GSO Bridal Studio in Balachaur, Punjab, and learn about our approach to bridal beauty, salon services, and professional care.",
  alternates: {
    canonical: "/about-us"
  },
  openGraph: {
    title: "About Our Bridal Studio",
    description:
      "Meet GSO Bridal Studio in Balachaur, Punjab, and learn about our approach to bridal beauty, salon services, and professional care.",
    url: "/about-us"
  },
  twitter: {
    title: "About Our Bridal Studio",
    description:
      "Meet GSO Bridal Studio in Balachaur, Punjab, and learn about our approach to bridal beauty, salon services, and professional care."
  }
};

export default function AboutUsPage(){
  return (
    <main className="min-h-screen bg-[#713600] text-[#FDFBD4] flex flex-col items-start">
      {/* Full-bleed about hero */}
      <AboutLegacy />

      {/* Page content container */}
      <div className="mx-auto w-full max-w-[1200px] px-6 py-12">
        <OurFoundation />
        <BeautyFeatures/>
        <CommitmentSection/>
        <TransformationCTA/>
      </div>
    </main>
  )
}
