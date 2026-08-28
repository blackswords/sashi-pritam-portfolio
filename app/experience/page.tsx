import type { Metadata } from "next"
import Experience from "@/components/Experience"

export const metadata: Metadata = {
  title: "Experience — Sashi Pritam Manandi Anand",
  description: "Professional journey across Incedo, NTT DATA, Intel, and Corizo.",
}

export default function ExperiencePage() {
  return (
    <main className="min-h-screen">
      <Experience />
    </main>
  )
}
