import type { Metadata } from "next"
import About from "@/components/About"

export const metadata: Metadata = {
  title: "About — Sashi Pritam Manandi Anand",
  description: "AI/ML engineer background, core competencies, and professional skills.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <About />
    </main>
  )
}
