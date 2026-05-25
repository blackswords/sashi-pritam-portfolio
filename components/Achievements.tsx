"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Award, Medal, Star, Zap, Crown } from "lucide-react"

const achievements = [
  {
    title: "Winner - December Schneider (HackNova) Hackathon",
    description:
      "Developed a smart energy management solution using IoT sensors and real-time analytics for industrial environments, hosted by Schneider Electric",
    icon: Trophy,
    category: "Hackathon Victory",
    date: "December 2024",
    recognition: "1st Place among 200+ teams",
  },
  {
    title: "National Championship in Karate",
    description:
      "Achieved national-level recognition in martial arts, demonstrating discipline, dedication, and competitive excellence",
    icon: Medal,
    category: "Sports Achievement",
    date: "2018",
    recognition: "National Level Champion",
  },
  {
    title: "Multiple Research Publications",
    description:
      "Co-authored book chapter and presented papers at international conferences on cybersecurity and technology",
    icon: Star,
    category: "Academic Recognition",
    date: "2024-2025",
    recognition: "5 Publications & Presentations",
  },
  {
    title: "Hackathon Participant - HackNite & HackSky",
    description:
      "Consistently participated in competitive hackathons, building innovative solutions in cybersecurity and collaborative platforms",
    icon: Zap,
    category: "Innovation & Competition",
    date: "2024",
    recognition: "Top Performer",
  },
  {
    title: "Abacus Proficiency - Level 7",
    description:
      "Completed advanced level training in mental mathematics and calculation techniques, enhancing cognitive abilities",
    icon: Crown,
    category: "Skill Mastery",
    date: "Early Education",
    recognition: "Advanced Level Certification",
  },
  {
    title: "Technical Excellence Recognition",
    description:
      "Recognized for outstanding performance in multiple internships at leading tech companies including NTT DATA, Intel, and Corizo",
    icon: Award,
    category: "Professional Recognition",
    date: "2024-2025",
    recognition: "Industry Appreciation",
  },
]

const Achievements = () => {
  return (
    <section id="achievements" className="py-24 bg-secondary/30 text-foreground relative overflow-hidden border-t border-border/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-foreground">
            Achievements
          </h2>
          <p className="text-lg text-muted-foreground">
            Milestones and recognition across technical and extracurricular domains
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-md transition-all duration-300 border border-border/50 bg-card/50 backdrop-blur-sm group hover:border-border flex flex-col">
                <CardHeader className="pb-3 flex-grow-0">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 rounded-lg bg-background border border-border/50 text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                      <achievement.icon className="h-5 w-5" />
                    </div>
                    <Badge variant="outline" className="text-[10px] border-border/50 bg-background/50 text-muted-foreground">
                      {achievement.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-sm font-semibold group-hover:text-primary transition-colors duration-300 leading-snug">
                    {achievement.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col pt-0">
                  <p className="text-muted-foreground text-xs leading-relaxed mb-4 flex-grow">{achievement.description}</p>
                  <div className="flex items-center justify-between text-[11px] font-medium text-muted-foreground pt-4 border-t border-border/30 mt-auto">
                    <span>{achievement.date}</span>
                    <span className="text-foreground">{achievement.recognition}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Achievement Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="border border-border/50 bg-card/30 rounded-2xl p-8 backdrop-blur-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { number: "1", label: "National Championship", icon: Medal },
                { number: "1", label: "Hackathon Victory", icon: Trophy },
                { number: "5+", label: "Publications", icon: Star },
                { number: "4", label: "Tech Roles", icon: Award },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="flex flex-col items-center">
                    <stat.icon className="h-6 w-6 text-muted-foreground mb-3" />
                    <div className="text-2xl font-bold text-foreground mb-1">{stat.number}</div>
                    <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{stat.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Achievements
