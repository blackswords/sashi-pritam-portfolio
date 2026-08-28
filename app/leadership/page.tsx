import type { Metadata } from "next"
import Leadership from "@/components/Leadership"

export const metadata: Metadata = {
  title: "Leadership — Sashi Pritam Manandi Anand",
  description: "Leadership roles across technical, social, and academic organizations.",
}

export default function LeadershipPage() {
  return (
    <main className="min-h-screen">
      <Leadership />
    </main>
  )
}
