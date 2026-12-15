import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify Student",
  robots: {
    index: false,
    follow: true
  },
  alternates: {
    canonical: "/verify-student"
  }
};

export default function VerifyStudentPage(){
  return (
    <main className="min-h-screen bg-[#713600] text-[#FDFBD4] flex items-start">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-12">
        <h1 className="text-3xl font-bold">Verify Student</h1>
      </div>
    </main>
  )
}
