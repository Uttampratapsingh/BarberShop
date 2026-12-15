import type { Metadata } from "next";
import CoursesGrid from "./CoursesGrid";
import GoldenCareerPath from "./GoldenCareerPath";
import GoldenEducationStandards from "./GoldenEducationStandards";
import OurCourses from "./OurCourses";
import SeoJsonLd from "../components/SeoJsonLd";
import FaqJsonLd from "../components/FaqJsonLd";

const courseJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "GSO Beauty Academy courses",
  itemListElement: [
    "Hair Designing",
    "Nail Artistry",
    "Skin Care Expertise",
    "Advance Makeup"
  ].map((name, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Course",
      name,
      description: `Professional ${name} training at GSO Beauty Academy in Balachaur.`,
      provider: {
        "@type": "Organization",
        "@id": "https://www.gsobridalstudio.com/#organization",
        name: "GSO Bridal Studio"
      }
    }
  }))
};

export const metadata: Metadata = {
  title: "Makeup Artist & Beauty Courses in Balachaur",
  description:
    "Learn hair designing, makeup artistry, nail art, skin care, and bridal makeup through professional courses at GSO Beauty Academy in Balachaur.",
  alternates: {
    canonical: "/courses"
  },
  openGraph: {
    title: "Beauty & Makeup Courses in Balachaur",
    description:
      "Explore beauty and makeup education programs at GSO Bridal Studio in Balachaur, Punjab.",
    url: "/courses",
    images: ["/og-image.jpg"]
  },
  twitter: {
    card: "summary_large_image",
    title: "Beauty & Makeup Courses in Balachaur",
    description:
      "Explore beauty and makeup education programs at GSO Bridal Studio in Balachaur, Punjab."
  }
};

export default function CoursesPage(){
  return (
    <main className="min-h-screen bg-[#713600] text-[#FDFBD4] flex items-start">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(courseJsonLd).replace(/</g, "\\u003c")
        }}
      />
      <SeoJsonLd breadcrumbs={[
        { name: "Home", item: "https://www.gsobridalstudio.com/" },
        { name: "Courses", item: "https://www.gsobridalstudio.com/courses" }
      ]} />
      <FaqJsonLd faqs={[
        {
          question: "Which beauty courses are offered at GSO Bridal Studio?",
          answer: "The academy offers hair designing, nail artistry, skin care expertise, and advanced makeup courses."
        },
        {
          question: "Are the makeup courses suitable for beginners?",
          answer: "Course suitability depends on the selected program. Contact the academy to discuss your experience and training goals."
        },
        {
          question: "Do the courses include practical training?",
          answer: "GSO Bridal Studio provides practical beauty education designed to build hands-on skills. Ask about course-specific practical sessions before enrollment."
        },
        {
          question: "How can I enroll in a beauty course?",
          answer: "Contact GSO Bridal Studio by phone or through the admissions form to ask about availability, fees, schedules, and the enrollment process."
        }
      ]} />
      <div className="mx-auto w-full max-w-[1200px] px-6 py-12">
        <OurCourses/>
        <CoursesGrid/>
        <GoldenEducationStandards/>
        <GoldenCareerPath/>
      </div>
    </main>
  )
}
