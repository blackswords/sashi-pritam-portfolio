"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Database, Server, Smartphone, Monitor, Brain, Cloud, Palette, Zap } from "lucide-react"

const skills = [
  { name: "Python", icon: Code, category: "Languages", level: 95 },
  { name: "Java", icon: Code, category: "Languages", level: 85 },
  { name: "JavaScript", icon: Code, category: "Languages", level: 90 },
  { name: "SQL", icon: Database, category: "Languages", level: 88 },
  { name: "FastAPI", icon: Server, category: "Frameworks", level: 92 },
  { name: "Next.js", icon: Monitor, category: "Frameworks", level: 87 },
  { name: "React", icon: Monitor, category: "Frameworks", level: 90 },
  { name: "Flutter", icon: Smartphone, category: "Frameworks", level: 75 },
  { name: "Machine Learning", icon: Brain, category: "Technologies", level: 93 },
  { name: "Neo4j", icon: Database, category: "Technologies", level: 80 },
  { name: "MongoDB", icon: Database, category: "Technologies", level: 85 },
  { name: "Cloud Computing", icon: Cloud, category: "Technologies", level: 82 },
]

const About = () => {
  return (
    <section
      id="about"
      className="py-24 bg-secondary/20 text-foreground relative overflow-hidden border-t border-border/30"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-foreground">
            About
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed">
            Technology professional with comprehensive experience in AI/ML engineering, data science, and
            software engineering. Currently pursuing B.Tech in Information Technology with specialization in Data
            Analytics at{" "}
            <span className="font-medium text-foreground">
              Manipal Institute of Technology, Bengaluru
            </span>
            .
          </p>
        </motion.div>

        {/* Core Competencies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="text-xl font-medium mb-6 text-foreground tracking-tight">
            Core Competencies
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Card className="h-full border border-border/50 bg-card/30 backdrop-blur-sm group hover:bg-card/60 transition-colors duration-300">
                  <CardContent className="p-5 flex items-center">
                    <div className="p-2.5 rounded-lg bg-background border border-border/50 text-muted-foreground mr-4 group-hover:text-foreground transition-colors duration-300">
                      <skill.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm text-foreground">{skill.name}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{skill.category}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Professional Attributes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          <Card className="border border-border/50 bg-card/30 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center mb-6">
                <Zap className="h-5 w-5 text-muted-foreground mr-3" />
                <h3 className="text-lg font-medium text-foreground">Professional Skills</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  "Strategic Thinking",
                  "Team Leadership",
                  "Project Management",
                  "Technical Architecture",
                  "Problem Solving",
                  "Communication",
                ].map((skill, index) => (
                  <div
                    key={index}
                    className="flex items-center p-3 bg-background/50 border border-border/30 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <div className="w-1 h-1 bg-primary/50 rounded-full mr-2"></div>
                    {skill}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border/50 bg-card/30 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center mb-6">
                <Palette className="h-5 w-5 text-muted-foreground mr-3" />
                <h3 className="text-lg font-medium text-foreground">Languages</h3>
              </div>
              <div className="space-y-3">
                {[
                  { lang: "English", level: "Native/Fluent" },
                  { lang: "Hindi", level: "Native" },
                  { lang: "Telugu", level: "Native" },
                  { lang: "Kannada", level: "Conversational" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-3 bg-background/50 border border-border/30 rounded-lg text-xs font-medium"
                  >
                    <div className="flex items-center">
                      <div className="w-1.5 h-1.5 bg-primary/50 rounded-full mr-2"></div>
                      <span className="text-foreground">{item.lang}</span>
                    </div>
                    <span className="text-muted-foreground">{item.level}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}

export default About
