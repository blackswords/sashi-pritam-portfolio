import type { Metadata } from "next"
import BlogsAndPics from "@/components/BlogsAndPics"

export const metadata: Metadata = {
  title: "Blog & Gallery — Sashi Pritam Manandi Anand",
  description: "Writings on AI development, community service, and professional growth, plus a photo gallery.",
}

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <BlogsAndPics />
    </main>
  )
}
