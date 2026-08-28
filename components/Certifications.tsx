"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TiltCard } from "@/components/ui/tilt-card"
import { Award } from "lucide-react"

const certifications = [
  {
    title: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services (AWS)",
    category: "Cloud & AI",
  },
  {
    title: "Python for Data Science, AI & Development",
    issuer: "IBM",
    category: "Data Science",
  },
  {
    title: "Object-Oriented Hierarchies in Java",
    issuer: "LearnQuest",
    category: "Programming",
  },
  {
    title: "Computer and Peripheral Hardware",
    issuer: "Illinois Tech",
    category: "Hardware",
  },
  {
    title: "The Bits and Bytes of Computer Networking",
    issuer: "Google",
    category: "Networking",
  },
  {
    title: "Introduction to Software Engineering",
    issuer: "IBM",
    category: "Software Engineering",
  },
  {
    title: "Introduction to HTML, CSS, & JavaScript",
    issuer: "IBM",
    category: "Web Development",
  },
  {
    title: "Introduction to Cloud Computing",
    issuer: "IBM",
    category: "Cloud Computing",
  },
]

const Certifications = () => {
  return (
    <section
      id="certifications"
      className="py-24 bg-background relative overflow-hidden text-foreground"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-foreground">
            Certifications
          </h2>
          <p className="text-lg text-muted-foreground">
            Professional credentials and continuous learning
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <TiltCard maxTilt={6} className="h-full rounded-xl">
                <Card className="h-full border-0 border-l-2 border-l-primary/40 bg-card/40 backdrop-blur-sm group hover:bg-card/70 hover:border-l-primary transition-all duration-300 rounded-xl">
                  <CardHeader className="pb-2 pt-4 px-4">
                    <div className="flex items-start justify-between gap-2">
                      <Award className="h-5 w-5 text-foreground/50 group-hover:text-primary transition-colors flex-shrink-0" />
                      <Badge variant="outline" className="text-[10px] border-border/50 bg-background/50 text-muted-foreground font-medium">
                        {cert.category}
                      </Badge>
                    </div>
                    <CardTitle className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors mt-3 leading-snug">
                      {cert.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-4 pb-4">
                    <p className="text-muted-foreground font-medium text-xs">{cert.issuer}</p>
                  </CardContent>
                </Card>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
