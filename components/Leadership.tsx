"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, Target, Award, BookOpen, Lightbulb, Heart, Megaphone } from "lucide-react"

const leadershipRoles = [
  {
    title: "General Secretary",
    organization: "ACM Student Chapter",
    duration: "2024 - Present",
    icon: Users,
    description: "Leading technical initiatives and coordinating member engagement activities.",
    activities: [
      "Organized 15+ technical workshops and coding competitions",
      "Increased chapter membership by 40% through strategic outreach",
      "Coordinated with industry professionals for guest lectures",
      "Managed a team of 25+ active members across different committees",
    ],
    impact: "Enhanced technical skills of 200+ students through various programs",
  },
  {
    title: "Vice President",
    organization: "Tech Fest 2025",
    duration: "2024 - 2025",
    icon: Award,
    description: "Overseeing planning and execution of the institute's major technical festival.",
    activities: [
      "Leading a team of 100+ volunteers across multiple departments",
      "Coordinating with 50+ sponsors and industry partners",
      "Managing budget allocation and resource distribution",
      "Organizing 20+ technical events and competitions",
    ],
    impact: "Expected participation of 5000+ students from 100+ colleges",
  },
  {
    title: "Media Head",
    organization: "National Service Scheme (NSS)",
    duration: "2023 - Present",
    icon: Megaphone,
    description: "Leading media outreach and event coverage for social service activities.",
    activities: [
      "Created digital content for 30+ social service campaigns",
      "Managed social media presence with 10K+ followers",
      "Documented community service activities and impact stories",
      "Coordinated with local media for event coverage",
    ],
    impact: "Increased NSS visibility and volunteer participation by 60%",
  },
  {
    title: "Educator & Volunteer",
    organization: "Volunteer Service Organization (VSO)",
    duration: "2022 - Present",
    icon: Heart,
    description: "Teaching underprivileged students and organizing volunteer initiatives.",
    activities: [
      "Taught 50+ underprivileged children in mathematics and science",
      "Organized educational material distribution drives",
      "Conducted career guidance sessions for rural students",
      "Led weekend teaching programs in nearby villages",
    ],
    impact: "Improved academic performance of 80+ students from disadvantaged backgrounds",
  },
  {
    title: "Vice Chair",
    organization: "MIT Bengaluru Open Source Community (MBOSC)",
    duration: "2024 - Present",
    icon: Lightbulb,
    description: "Fostering open-source culture through collaboration, mentorship, and contributions.",
    activities: [
      "Mentored 30+ students in open-source contributions",
      "Organized hackathons and coding bootcamps",
      "Facilitated collaboration on 15+ open-source projects",
      "Conducted Git/GitHub workshops for beginners",
    ],
    impact: "Helped students make 200+ contributions to open-source projects",
  },
  {
    title: "Vice President",
    organization: "Electoral Literacy Club (ELC)",
    duration: "2023 - 2024",
    icon: Target,
    description: "Educating and raising awareness about electoral processes and democratic participation.",
    activities: [
      "Organized voter registration drives for 500+ students",
      "Conducted workshops on electoral processes and voter rights",
      "Collaborated with Election Commission for awareness campaigns",
      "Led mock election simulations and debates",
    ],
    impact: "Achieved 85% voter registration rate among eligible students",
  },
  {
    title: "Editor-in-Chief",
    organization: "Avalokana (MIT-BLR's Official Magazine)",
    duration: "2024 - Present",
    icon: BookOpen,
    description: "Managing editorial team and content for the official campus publication.",
    activities: [
      "Led editorial team of 20+ writers and designers",
      "Published 2 annual issues with 50+ articles each",
      "Established content guidelines and quality standards",
      "Coordinated with faculty and administration for institutional content",
    ],
    impact: "Increased magazine readership by 150% and digital engagement by 200%",
  },
]

const Leadership = () => {
  return (
    <section
      id="leadership"
      className="py-24 bg-background relative overflow-hidden text-foreground border-t border-border/30"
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
            Leadership & Community
          </h2>
          <p className="text-lg text-muted-foreground">
            Driving positive change through leadership roles in technical, social, and academic organizations
          </p>
        </motion.div>

        <div className="space-y-6">
          {leadershipRoles.map((role, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-md transition-all duration-300 border border-border/50 bg-card/30 backdrop-blur-sm group hover:border-border">
                <CardHeader className="pb-3">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex items-start space-x-4">
                      <div className="p-2.5 rounded-lg bg-background border border-border/50 text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                        <role.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors leading-tight">
                          {role.title}
                        </CardTitle>
                        <div className="font-medium text-sm text-foreground mt-1.5">
                          {role.organization}
                        </div>
                        <p className="text-muted-foreground mt-1 text-sm">{role.description}</p>
                      </div>
                    </div>
                    <div className="md:mt-0">
                      <div className="flex items-center text-muted-foreground text-xs font-medium uppercase tracking-widest bg-secondary/50 px-2.5 py-1 rounded-md border border-border/30">
                        <Calendar className="h-3 w-3 mr-1.5" />
                        <span>{role.duration}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6 pt-2">
                    <div>
                      <h4 className="font-medium text-xs uppercase tracking-widest mb-3 flex items-center text-muted-foreground">
                        <Target className="h-3 w-3 mr-1.5" />
                        Key Activities
                      </h4>
                      <ul className="space-y-2">
                        {role.activities.map((activity, idx) => (
                          <li key={idx} className="flex items-start text-sm text-foreground">
                            <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full mt-1.5 mr-2.5 flex-shrink-0"></span>
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-xs uppercase tracking-widest mb-3 flex items-center text-muted-foreground">
                        <Award className="h-3 w-3 mr-1.5" />
                        Impact & Results
                      </h4>
                      <div className="p-3.5 rounded-lg bg-background/50 border border-border/30 border-l-2 border-l-primary/50">
                        <p className="text-foreground font-medium text-sm leading-relaxed">{role.impact}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Leadership Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { number: "7+", label: "Leadership Roles", icon: Users },
            { number: "500+", label: "Students Impacted", icon: Heart },
            { number: "50+", label: "Events Organized", icon: Calendar },
            { number: "3+", label: "Years Experience", icon: Award },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-5 h-full flex flex-col items-center text-center border border-border/50 bg-card/30 backdrop-blur-sm group hover:bg-card/50 transition-colors">
                <stat.icon className="h-6 w-6 text-muted-foreground group-hover:text-foreground transition-colors mb-3" />
                <div className="text-2xl font-bold text-foreground mb-1">{stat.number}</div>
                <div className="text-xs font-medium uppercase tracking-widest text-muted-foreground">{stat.label}</div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Leadership
