"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { TiltCard } from "@/components/ui/tilt-card"
import { Button } from "@/components/ui/button"
import {
  User,
  Briefcase,
  FolderGit2,
  Users,
  Award,
  Newspaper,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react"

const links = [
  { href: "/about", label: "About", description: "Background, skills, and core competencies", icon: User },
  { href: "/experience", label: "Experience", description: "Incedo, NTT DATA, Intel, and Corizo", icon: Briefcase },
  { href: "/projects", label: "Projects", description: "AI/ML, data engineering, and full-stack builds", icon: FolderGit2 },
  { href: "/leadership", label: "Leadership", description: "Roles across technical and social organizations", icon: Users },
  { href: "/credentials", label: "Credentials", description: "Achievements, certifications, and publications", icon: Award },
  { href: "/blog", label: "Blog & Gallery", description: "Writing on AI development and community work", icon: Newspaper },
]

const QuickLinks = () => {
  return (
    <section className="py-24 bg-secondary/20 border-t border-border/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-foreground">
            Explore
          </h2>
          <p className="text-lg text-muted-foreground">
            A closer look at the work, the roles, and the writing behind it.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {links.map((link, index) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              viewport={{ once: true }}
            >
              <TiltCard maxTilt={5} className="h-full rounded-xl">
                <Link
                  href={link.href}
                  className="group h-full flex flex-col justify-between p-6 rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm hover:border-primary/40 hover:bg-card/70 transition-colors duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="p-2.5 rounded-lg bg-background border border-border/50 text-primary">
                        <link.icon className="h-5 w-5" />
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1.5">{link.label}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{link.description}</p>
                  </div>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/10 to-transparent"
        >
          <div className="text-center sm:text-left">
            <h3 className="text-xl font-semibold text-foreground mb-1">Have an opportunity in mind?</h3>
            <p className="text-muted-foreground text-sm">Usually responds within 24 hours.</p>
          </div>
          <Button asChild size="lg" className="bg-foreground text-background hover:bg-foreground/90 font-medium px-8 h-12 rounded-lg">
            <Link href="/contact">
              Get in Touch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

export default QuickLinks
