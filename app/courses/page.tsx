import type { Metadata } from "next";
import CoursesGrid from "./CoursesGrid";
import GoldenCareerPath from "./GoldenCareerPath";
import GoldenEducationStandards from "./GoldenEducationStandards";
import OurCourses from "./OurCourses";

export const metadata: Metadata = {
  title: "Beauty & Makeup Courses in Balachaur",
  description:
    "Explore beauty and makeup education programs at GSO Bridal Studio in Balachaur, Punjab.",
  alternates: {
    canonical: "/courses"
  },
  openGraph: {
    title: "Beauty & Makeup Courses in Balachaur",
    description:
      "Explore beauty and makeup education programs at GSO Bridal Studio in Balachaur, Punjab.",
    url: "/courses"
  },
  twitter: {
    title: "Beauty & Makeup Courses in Balachaur",
    description:
      "Explore beauty and makeup education programs at GSO Bridal Studio in Balachaur, Punjab."
  }
};

export default function CoursesPage(){
  return (
    <main className="min-h-screen bg-[#713600] text-[#FDFBD4] flex items-start">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-12">
        <OurCourses/>
        <CoursesGrid/>
        <GoldenEducationStandards/>
        <GoldenCareerPath/>
      </div>
    </main>
  )
}
