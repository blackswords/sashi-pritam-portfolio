import type { Metadata } from "next"
import Projects from "@/components/Projects"

export const metadata: Metadata = {
  title: "Projects — Sashi Pritam Manandi Anand",
  description: "Engineering projects spanning AI/ML, data engineering, and full-stack systems.",
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen">
      <Projects />
    </main>
  )
}
