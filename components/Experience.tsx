"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Building } from "lucide-react"

const experiences = [
  {
    title: "Software Engineer Trainee",
    company: "Incedo Inc.",
    duration: "Jan 2026 - Present",
    location: "Chennai, India",
    description: [
      "Autonomous AI-Powered Data Analysis & Visualization Agent: Developed a metadata-driven Streamlit analytics platform using Llama-3.3-70b/Groq that translates natural language queries into executable Python code with static validation, local environment sandboxing, and a self-healing retry loop.",
      "AI-Native Sensitive Data Detection & Privacy Analytics System: Engineered a FastAPI/Streamlit data sanitization pipeline utilizing Presidio/spaCy NLP, custom regex patterns, and Fernet encryption, integrating an Informatica PowerCenter XML parser to auto-recommend column-level masking rules.",
      "Aegis-Migrate (Autonomous Database Migration Engine): Designed zero-downtime CDC replication using Debezium and Apache Kafka to stream write-ahead logs to BigQuery, with a dual-layered SQLGlot AST / LLM Transpiler and Airflow data validation DAGs."
    ],
    skills: [
      "Python", "FastAPI", "BigQuery", "Apache Kafka", "Apache Airflow", 
      "Llama 3.3", "Groq API", "Pandas", "Plotly", "Debezium", "SQLGlot", 
      "Presidio NLP", "Fernet Cryptography", "SQLite", "XML Parsing"
    ],
  },
  {
    title: "Associate Software Engineer / Research Intern",
    company: "NTT DATA",
    duration: "May 2025 - Aug 2025",
    location: "Bengaluru, India",
    description: [
      "Designed and developed a hybrid Retrieval-Augmented Generation (RAG) platform that integrates graph databases, semantic search, and LLMs for advanced enterprise knowledge management.",
      "Automated extraction and representation of entities/relationships from multi-format documents into a dynamic, queryable knowledge graph (Neo4j), enabling multi-hop reasoning and visualization.",
      "Improved enterprise search accuracy and efficiency by delivering context-rich, relationship-driven answers, with modular architecture for scalable future enhancements.",
    ],
    skills: ["Neo4j", "RAG", "LLMs", "Graph Databases", "Python"],
  },
  {
    title: "Project Intern",
    company: "Intel",
    duration: "Dec 2024 - Feb 2025",
    location: "Bengaluru, India",
    description: [
      "Evaluated Pre-built Retrieval-Augmented Generation pipeline on academic PDFs, analyzing retrieval and LLM response quality.",
      "Contributed to UI/UX discussions and improvements for better user experience.",
      "Worked on optimizing AI model performance for document processing tasks.",
    ],
    skills: ["RAG", "LLMs", "UI/UX", "Document Processing", "Python"],
  },
  {
    title: "Generative AI Specialist Intern",
    company: "Corizo",
    duration: "Aug 2024 - Oct 2024",
    location: "Remote",
    description: [
      "Developed and implemented innovative AI models, enhancing user interaction and optimizing performance across various applications.",
      "Worked on generative AI solutions and contributed to improving model efficiency.",
      "Collaborated with cross-functional teams to deliver AI-powered features.",
    ],
    skills: ["Generative AI", "Machine Learning", "Python", "Model Optimization"],
  },
]

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-foreground">
            Experience
          </h2>
          <p className="text-lg text-muted-foreground">
            Professional journey and technical contributions
          </p>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50"
            >
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-secondary/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
              
              <header className="z-10 mb-2 mt-1 text-sm font-semibold uppercase tracking-wide text-muted-foreground sm:col-span-2">
                {exp.duration}
              </header>

              <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-foreground text-lg flex items-center mb-1">
                  <div>
                    {exp.title} · <span className="text-foreground">{exp.company}</span>
                  </div>
                </h3>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4 font-medium">
                  <div className="flex items-center">
                    <MapPin className="h-3.5 w-3.5 mr-1" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-muted-foreground text-sm leading-relaxed">
                        {item.includes(":") ? (
                          <>
                            <strong className="text-foreground font-medium">
                              {item.split(":")[0]}:
                            </strong>
                            {item.substring(item.indexOf(":") + 1)}
                          </>
                        ) : (
                          item
                        )}
                      </span>
                    </li>
                  ))}
                </ul>

                <ul className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, idx) => (
                    <li key={idx}>
                      <Badge
                        variant="secondary"
                        className="bg-secondary/50 text-foreground text-xs py-1 px-3 rounded-full font-medium border-border/50 transition-colors hover:bg-secondary"
                      >
                        {skill}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
