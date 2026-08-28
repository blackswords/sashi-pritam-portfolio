"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, Users, Calendar, MapPin, ExternalLink } from "lucide-react"

const publications = [
  {
    title: "Analysis of various cyber security challenges, issues, and counter measures in military application",
    type: "Book Chapter",
    role: "Co-Author",
    description:
      "Comprehensive analysis of cybersecurity challenges in military applications and proposed countermeasures.",
    url: "https://www.routledge.com/Artificial-Intelligence-for-Military-Applications-with-Blockchain/HL-M-AV-HB/p/book/9781032712703",
  },
  {
    title: "Analysis of Network Traffic Characteristic in Malicious and Benign Flows",
    type: "Conference Paper",
    role: "Presenter",
    conference: "2nd International Conference on New Frontiers in Communication, Automation, Management and Security",
    date: "July 12-13, 2025",
    venue: "Presidency University",
    url: "https://www.researchgate.net/publication/397932624_Analysis_of_Network_Traffic_Characteristics_in_Malicious_and_Benign_Flows",
  },
  {
    title: "Advanced Phishing Using Machine Learning",
    type: "Conference Paper",
    role: "Presenter",
    conference: "2nd International Conference on New Frontiers in Communication, Automation, Management and Security",
    date: "July 12-13, 2025",
    venue: "Presidency University",
    url: "https://www.researchgate.net/publication/397932541_Advanced_Phishing_Detection_through_Machine_Learning_A_comprehensive_Evaluation_of_Algorithms_and_Interpretability",
  },
  {
    title: "Traffic Volume Analysis and Reduction Strategies in Urban Environments",
    type: "Conference Paper",
    role: "Presenter",
    conference: "2nd International Conference on New Frontiers in Communication, Automation, Management and Security",
    date: "July 12-13, 2025",
    venue: "Presidency University",
    url: "https://www.researchgate.net/publication/397928223_Traffic_Volume_Analysis_and_Reduction_Strategies_in_Urban_Environments",
  },
  {
    title:
      "Balancing Security and Energy Efficiency for IoT Devices Using Hybrid Cryptographic Schemes Merging Traditional and Post-Quantum Cryptography",
    type: "Poster Presentation",
    role: "Presenter",
    conference: "Indian Symposium on Computer Systems (IndoSys)",
    venue: "MIT-Bengaluru",
    url: null,
  },
]

const Publications = () => {
  return (
    <section id="publications" className="py-24 bg-background relative overflow-hidden text-foreground border-t border-border/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-foreground">
            Publications
          </h2>
          <p className="text-lg text-muted-foreground">
            Academic research and contributions in cybersecurity and technology
          </p>
        </motion.div>

        <div className="space-y-6">
          {publications.map((pub, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
            >
              <Card className="hover:shadow-md transition-all duration-300 border border-border/50 bg-card/30 backdrop-blur-sm hover:border-border group relative overflow-hidden">
                {pub.url && (
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 z-10"
                    aria-label={`Read "${pub.title}" (opens in a new tab)`}
                  />
                )}
                <CardHeader className="pb-3">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center mb-3 space-x-2">
                        <div className="p-1.5 rounded-md bg-background border border-border/50 text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                          <FileText className="h-4 w-4" />
                        </div>
                        <Badge variant="outline" className="text-[10px] border-border/50 bg-background/50 text-muted-foreground uppercase tracking-widest font-medium">
                          {pub.type}
                        </Badge>
                        <Badge variant="secondary" className="text-[10px] bg-secondary/50 text-foreground border border-border/30 uppercase tracking-widest font-medium">
                          {pub.role}
                        </Badge>
                      </div>
                      <CardTitle className="text-lg font-medium text-foreground leading-snug group-hover:text-primary transition-colors flex items-start gap-2">
                        <span>{pub.title}</span>
                        {pub.url && (
                          <ExternalLink className="h-4 w-4 mt-1 flex-shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
                        )}
                      </CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  {pub.description && <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{pub.description}</p>}
                  {pub.conference && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-y-2 gap-x-6 text-xs text-muted-foreground pt-4 border-t border-border/30">
                      <div className="flex items-center">
                        <Users className="h-3.5 w-3.5 mr-2" />
                        <span className="font-medium text-foreground">{pub.conference}</span>
                      </div>
                      {pub.date && (
                        <div className="flex items-center">
                          <Calendar className="h-3.5 w-3.5 mr-2" />
                          <span>{pub.date}</span>
                        </div>
                      )}
                      <div className="flex items-center">
                        <MapPin className="h-3.5 w-3.5 mr-2" />
                        <span>{pub.venue}</span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Publications
