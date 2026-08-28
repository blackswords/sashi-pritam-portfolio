"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TiltCard } from "@/components/ui/tilt-card"
import { Github, Lock, Code, Database, Brain, Shield, Music, Truck, BarChart3, FileText, MapPin, Bot, Dumbbell } from "lucide-react"

const projects = [
  {
    title: "Jarvis — Personal AI Assistant",
    description:
      "JARVIS-style personal assistant with text and voice interaction and system-level control, built on the Claude Agent SDK. Runs fully local speech-to-text and text-to-speech, wake-word activation, persistent conversation memory across sessions, and a FastAPI backend for a future mobile client — all gated behind strict permission confirmation for anything that touches the system.",
    icon: Bot,
    techStack: ["Python", "Claude Agent SDK", "FastAPI", "faster-whisper", "Kokoro-82M", "openWakeWord", "Silero VAD"],
    github: null,
    category: "AI Agents",
    featured: true,
  },
  {
    title: "FitOS — AI Fitness Coach",
    description:
      "Fitness platform that logs macros from a food photo or barcode scan and generates personalized workout programs through an LLM coach grounded in a research corpus of exercise-science literature (RAG over a curated set of studies and workout data), rather than generic templates.",
    icon: Dumbbell,
    techStack: ["Next.js", "React Native", "FastAPI", "PostgreSQL", "Groq LLMs", "ChromaDB", "RAG"],
    github: null,
    category: "AI/ML",
    featured: true,
  },
  {
    title: "AI Sensitive Data Governance Pipeline",
    description:
      "AI-native sensitive data governance system that ingests, cleans, and standardizes enterprise datasets, automatically detecting PII with spaCy/Presidio NLP and applying configurable tokenization and cryptographic masking rules.",
    icon: Shield,
    techStack: ["FastAPI", "Streamlit", "Pandas", "spaCy NLP", "Presidio", "Fernet Cryptography", "SQLite"],
    github: null,
    category: "Cybersecurity",
  },
  {
    title: "Aegis-Migrate: Neural SQL Transpiler",
    description:
      "Autonomous database migration engine providing zero-downtime replication to Google BigQuery via Debezium CDC and Kafka, translating legacy PL/SQL and T-SQL logic into standard SQL using AST parsing and LLM neural fallbacks.",
    icon: Truck,
    techStack: ["Python", "Debezium", "Apache Kafka", "Google BigQuery", "SQLGlot", "Llama 3", "Apache Airflow"],
    github: null,
    category: "AI/ML",
  },
  {
    title: "Autonomous AI Data Analysis Agent",
    description:
      "AI-powered tabular analytics platform utilizing a Text-to-Code paradigm (Llama-3.3-70b/Groq) to compile and execute Python code in a secure sandboxed environment with a self-healing retry loop.",
    icon: BarChart3,
    techStack: ["Python", "Streamlit", "Groq API", "Llama 3.3", "Pandas", "Plotly Express", "scikit-learn"],
    github: null,
    category: "AI/ML",
  },
  {
    title: "NLP Semantic Documentation Analytics",
    description:
      "AI-powered semantic validation pipeline to detect documentation drift and ensure alignment between software documentation and source code within CI/CD workflows.",
    icon: FileText,
    techStack: ["Python", "SentenceTransformers", "ChromaDB", "LLMs", "AST Parsing"],
    github: null,
    category: "AI/ML",
  },
  {
    title: "Zomato Urban Logistics Pipeline",
    description:
      "Cloud-native urban logistics analytics pipeline to optimize food delivery operations, identify high-demand zones, and improve metropolitan delivery intelligence.",
    icon: MapPin,
    techStack: ["MySQL", "PySpark", "AWS S3", "AWS Glue", "Apache Airflow"],
    github: null,
    category: "Data Engineering",
  },
  {
    title: "Graph-Based RAG System",
    description:
      "Hybrid Retrieval-Augmented Generation platform integrating graph databases, semantic search, and LLMs for enterprise knowledge management.",
    icon: Database,
    techStack: ["Python", "Neo4j", "LLMs", "FastAPI", "React"],
    github: "https://github.com/blackswords/graph_based_Rag",
    category: "AI/ML",
  },
  {
    title: "AI Stock Market Assistant",
    description:
      "Voice-controlled web platform leveraging LLMs and real-time stock data to democratize financial insights for Indian retail investors.",
    icon: Brain,
    techStack: ["Python", "Llama3", "yfinance", "FastAPI", "React"],
    github: null,
    category: "AI/ML",
  },
  {
    title: "Prompt-to-API Generator",
    description:
      "Natural language interface using FLAN-T5 that generates production-ready FastAPI backend code from plain English prompts.",
    icon: Code,
    techStack: ["Python", "FLAN-T5", "FastAPI", "Next.js", "Tailwind CSS"],
    github: null,
    category: "AI/ML",
  },
  {
    title: "Pharma Supply Chain System",
    description: "Supply chain for safe distribution of medicines using Blockchain and AI technologies.",
    icon: Truck,
    techStack: ["JavaScript", "Solidity", "CSS", "HTML", "Blockchain"],
    github: null,
    category: "Blockchain",
  },
  {
    title: "Smart Backpack",
    description:
      "Smart backpack integrating RFID technology with Flutter mobile application for automated inventory tracking and real-time notifications.",
    icon: Shield,
    techStack: ["Flutter", "RFID", "Arduino", "Dart", "IoT"],
    github: null,
    category: "IoT",
  },
  {
    title: "Intrusion Detection Hybrid",
    description:
      "Intrusion detection system built using hybrid model approach, combining supervised and unsupervised techniques for enhanced accuracy.",
    icon: Shield,
    techStack: ["Python", "Machine Learning", "Scikit-learn", "TensorFlow"],
    github: null,
    category: "Cybersecurity",
  },
  {
    title: "Email Phishing Detection",
    description:
      "AI-driven system to enhance threat detection and response through advanced analytics and real-time automated interventions.",
    icon: Shield,
    techStack: ["Python", "NLP", "Machine Learning", "Flask"],
    github: null,
    category: "Cybersecurity",
  },
  {
    title: "FastAPI Generator & Dashboard",
    description:
      "Full-stack AI application that dynamically generates FastAPI endpoints from natural language prompts with interactive dashboards.",
    icon: Code,
    techStack: ["Python", "FastAPI", "React", "MongoDB", "Excel Integration"],
    github: null,
    category: "Full Stack",
  },
  {
    title: "Spotify Song Genre Prediction",
    description:
      "Applied supervised and unsupervised ML techniques to classify Spotify songs by genre using audio feature data.",
    icon: Music,
    techStack: ["Python", "Scikit-learn", "Pandas", "Spotify API"],
    github: null,
    category: "AI/ML",
  },
]

const spotlightProjects = projects.filter((p) => p.featured)
const gridProjects = projects.filter((p) => !p.featured)

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-foreground">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground">
            A showcase of my engineering projects spanning AI/ML, data engineering, and full-stack systems. Not all
            repositories are public — private ones are marked accordingly.
          </p>
        </motion.div>

        {/* Spotlight: current personal builds */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {spotlightProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 120, damping: 18, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <TiltCard maxTilt={5} className="h-full rounded-xl">
                <Card className="h-full flex flex-col border border-primary/25 bg-gradient-to-b from-card/80 to-card/40 backdrop-blur-sm overflow-hidden group shadow-warm">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-xl bg-primary/10 border border-primary/25 text-primary">
                        <project.icon className="h-6 w-6" />
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="text-[10px] bg-primary/15 text-primary border border-primary/30 font-medium uppercase tracking-widest">
                          Building now
                        </Badge>
                        <Badge variant="outline" className="text-[10px] border-border/50 text-muted-foreground font-medium bg-background/50">
                          {project.category}
                        </Badge>
                      </div>
                    </div>
                    <CardTitle className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300 leading-tight">
                      {project.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col pt-0">
                    <p className="text-muted-foreground mb-6 flex-grow text-sm leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.map((tech, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-secondary/50 text-foreground text-xs py-0.5 px-2 rounded font-medium border border-border/30">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="mt-auto">
                      <div className="w-full flex items-center justify-center gap-2 h-8 rounded-md border border-border/30 bg-background/30 text-muted-foreground text-xs font-medium">
                        <Lock className="h-3 w-3" />
                        Private Repository
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center gap-4 mb-10">
          <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground">More Projects</span>
          <div className="h-px flex-1 bg-border/50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (index % 6) * 0.07 }}
              viewport={{ once: true }}
            >
              <TiltCard maxTilt={5} className="h-full rounded-xl">
                <Card className="h-full flex flex-col transition-all duration-300 border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden group hover:border-border">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between mb-4">
                      <project.icon className="h-6 w-6 text-foreground/70 group-hover:text-primary transition-colors duration-300" />
                      <Badge variant="outline" className="text-[10px] border-border/50 text-muted-foreground font-medium bg-background/50">
                        {project.category}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300 leading-tight">
                      {project.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow flex flex-col pt-0">
                    <p className="text-muted-foreground mb-6 flex-grow text-sm leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.map((tech, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-secondary/50 text-foreground text-xs py-0.5 px-2 rounded font-medium border border-border/30">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="mt-auto">
                      {project.github ? (
                        <Button asChild variant="outline" size="sm" className="w-full bg-transparent hover:bg-secondary/50 border-border/50 text-foreground h-8 text-xs font-medium">
                          <a href={project.github} target="_blank" rel="noopener noreferrer">
                            <Github className="mr-2 h-3 w-3" />
                            Code
                          </a>
                        </Button>
                      ) : (
                        <div className="w-full flex items-center justify-center gap-2 h-8 rounded-md border border-border/30 bg-background/30 text-muted-foreground text-xs font-medium">
                          <Lock className="h-3 w-3" />
                          Private Repository
                        </div>
                      )}
                    </div>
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

export default Projects
