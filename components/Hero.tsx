"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { TiltCard } from "@/components/ui/tilt-card"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { Github, Linkedin, Mail, Download, FileText, ArrowRight } from "lucide-react"

const Hero3D = dynamic(() => import("@/components/Hero3D"), { ssr: false })

const Hero = () => {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background text-foreground pt-20"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-primary/10 blur-[120px]"></div>
      <div className="absolute -bottom-40 -right-20 w-[32rem] h-[32rem] rounded-full bg-primary/[0.06] blur-[140px]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:w-3/5 text-center lg:text-left flex flex-col items-center lg:items-start"
        >
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-border/50 bg-secondary/30 backdrop-blur-sm text-xs font-medium text-muted-foreground mb-8">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2"></span>
            Available for Opportunities
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight mb-6 text-foreground leading-[1.1]">
            Sashi Pritam
            <br />
            <span className="text-muted-foreground font-normal">
              Manandi Anand
            </span>
          </h1>

          <h2 className="text-xl sm:text-2xl md:text-3xl text-foreground font-medium mb-6">
            Software Engineer & AI Specialist
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-10">
            Passionate technology innovator with expertise in AI/ML, data science, and software engineering. Proven
            track record at leading companies including <span className="text-foreground">Incedo</span>, <span className="text-foreground">NTT DATA</span>, <span className="text-foreground">Intel</span>, and <span className="text-foreground">Corizo</span>. Committed to creating impactful solutions and driving technological advancement.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
            <Button
              size="lg"
              className="w-full sm:w-auto bg-foreground text-background hover:bg-foreground/90 font-medium px-8 h-12 rounded-lg"
              asChild
            >
              <a href="/resume.pdf" download="Sashi_Pritam_Resume.pdf">
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-border/50 bg-transparent hover:bg-secondary/50 font-medium px-8 h-12 rounded-lg text-foreground"
              asChild
            >
              <Link href="/contact">
                Let's Connect
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="https://linkedin.com/in/sashipritam-ma"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              title="Connect on LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="https://github.com/blackswords"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              title="View GitHub Profile"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="mailto:sashipritam@gmail.com"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              title="Send Email"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href="/cover-letter.pdf"
              download="Sashi_Pritam_Cover_Letter.pdf"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200 ml-2 border-l border-border pl-6 flex items-center text-sm font-medium"
            >
              <FileText className="mr-2 h-4 w-4" />
              Cover Letter
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:w-2/5 flex justify-center lg:justify-end"
        >
          <div className="relative">
            {!prefersReducedMotion && (
              <div className="absolute -inset-14 sm:-inset-16 -z-10" aria-hidden>
                <Hero3D />
              </div>
            )}
            <TiltCard maxTilt={7} className="rounded-2xl">
              <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden border border-border/50 bg-secondary/20 backdrop-blur-sm p-2 shadow-warm">
                <div className="w-full h-full rounded-xl overflow-hidden bg-muted">
                  <img
                    src="/profile-photo.png"
                    alt="Sashi Pritam Manandi Anand"
                    className="w-full h-full object-cover object-[33%_center] grayscale-[20%] hover:grayscale-0 transition-all duration-500"
                    loading="eager"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      if (target.src.includes(".png")) {
                        target.src = "/profile-photo.jpg"
                      } else {
                        target.src = "/placeholder.svg?height=400&width=400&text=SP"
                      }
                    }}
                  />
                </div>
              </div>
            </TiltCard>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero

