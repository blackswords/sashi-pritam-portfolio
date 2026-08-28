import type { Metadata } from "next"
import Achievements from "@/components/Achievements"
import Certifications from "@/components/Certifications"
import Publications from "@/components/Publications"

export const metadata: Metadata = {
  title: "Credentials — Sashi Pritam Manandi Anand",
  description: "Achievements, certifications, and academic publications.",
}

export default function CredentialsPage() {
  return (
    <main className="min-h-screen">
      <Achievements />
      <Certifications />
      <Publications />
    </main>
  )
}
