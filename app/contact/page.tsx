import type { Metadata } from "next"
import Contact from "@/components/Contact"

export const metadata: Metadata = {
  title: "Contact — Sashi Pritam Manandi Anand",
  description: "Get in touch for opportunities or collaborations.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Contact />
    </main>
  )
}
