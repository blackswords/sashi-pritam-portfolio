"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, ExternalLink, Code, Database, Brain, Shield, Music, Truck, BarChart3, FileText, MapPin } from "lucide-react"

const projects = [
  {
    title: "AI Sensitive Data Governance Pipeline",
    description:
      "AI-native sensitive data governance system that ingests, cleans, and standardizes enterprise datasets, automatically detecting PII with spaCy/Presidio NLP and applying configurable tokenization and cryptographic masking rules.",
    icon: Shield,
    techStack: ["FastAPI", "Streamlit", "Pandas", "spaCy NLP", "Presidio", "Fernet Cryptography", "SQLite"],
    github: "https://github.com/blackswords/sashi-pritam-portfolio",
    category: "Cybersecurity",
  },
  {
    title: "Aegis-Migrate: Neural SQL Transpiler",
    description:
      "Autonomous database migration engine providing zero-downtime replication to Google BigQuery via Debezium CDC and Kafka, translating legacy PL/SQL and T-SQL logic into standard SQL using AST parsing and LLM neural fallbacks.",
    icon: Truck,
    techStack: ["Python", "Debezium", "Apache Kafka", "Google BigQuery", "SQLGlot", "Llama 3", "Apache Airflow"],
    github: "https://github.com/blackswords/sashi-pritam-portfolio",
    category: "AI/ML",
  },
  {
    title: "Autonomous AI Data Analysis Agent",
    description:
      "AI-powered tabular analytics platform utilizing a Text-to-Code paradigm (Llama-3.3-70b/Groq) to compile and execute Python code in a secure sandboxed environment with a self-healing retry loop.",
    icon: BarChart3,
    techStack: ["Python", "Streamlit", "Groq API", "Llama 3.3", "Pandas", "Plotly Express", "scikit-learn"],
    github: "https://github.com/blackswords/sashi-pritam-portfolio",
    category: "AI/ML",
  },
  {
    title: "NLP Semantic Documentation Analytics",
    description:
      "AI-powered semantic validation pipeline to detect documentation drift and ensure alignment between software documentation and source code within CI/CD workflows.",
    icon: FileText,
    techStack: ["Python", "SentenceTransformers", "ChromaDB", "LLMs", "AST Parsing"],
    github: "https://github.com/blackswords/sashi-pritam-portfolio",
    category: "AI/ML",
  },
  {
    title: "Zomato Urban Logistics Pipeline",
    description:
      "Cloud-native urban logistics analytics pipeline to optimize food delivery operations, identify high-demand zones, and improve metropolitan delivery intelligence.",
    icon: MapPin,
    techStack: ["MySQL", "PySpark", "AWS S3", "AWS Glue", "Apache Airflow"],
    github: "https://github.com/blackswords/sashi-pritam-portfolio",
    category: "Data Engineering",
  },
  {
    title: "Graph-Based RAG System",
    description:
      "Hybrid Retrieval-Augmented Generation platform integrating graph databases, semantic search, and LLMs for enterprise knowledge management.",
    icon: Database,
    techStack: ["Python", "Neo4j", "LLMs", "FastAPI", "React"],
    github: "https://github.com/sashipritam/graph-rag-system",
    category: "AI/ML",
  },
  {
    title: "AI Stock Market Assistant",
    description:
      "Voice-controlled web platform leveraging LLMs and real-time stock data to democratize financial insights for Indian retail investors.",
    icon: Brain,
    techStack: ["Python", "Llama3", "yfinance", "FastAPI", "React"],
    github: "https://github.com/sashipritam/ai-stock-assistant",
    category: "AI/ML",
  },
  {
    title: "Prompt-to-API Generator",
    description:
      "Natural language interface using FLAN-T5 that generates production-ready FastAPI backend code from plain English prompts.",
    icon: Code,
    techStack: ["Python", "FLAN-T5", "FastAPI", "Next.js", "Tailwind CSS"],
    github: "https://github.com/sashipritam/prompt-to-api",
    category: "AI/ML",
  },
  {
    title: "Pharma Supply Chain System",
    description: "Supply chain for safe distribution of medicines using Blockchain and AI technologies.",
    icon: Truck,
    techStack: ["JavaScript", "Solidity", "CSS", "HTML", "Blockchain"],
    github: "https://github.com/sashipritam/pharma-supply-chain",
    category: "Blockchain",
  },
  {
    title: "Smart Backpack",
    description:
      "Smart backpack integrating RFID technology with Flutter mobile application for automated inventory tracking and real-time notifications.",
    icon: Shield,
    techStack: ["Flutter", "RFID", "Arduino", "Dart", "IoT"],
    github: "https://github.com/sashipritam/smart-backpack",
    category: "IoT",
  },
  {
    title: "Intrusion Detection Hybrid",
    description:
      "Intrusion detection system built using hybrid model approach, combining supervised and unsupervised techniques for enhanced accuracy.",
    icon: Shield,
    techStack: ["Python", "Machine Learning", "Scikit-learn", "TensorFlow"],
    github: "https://github.com/sashipritam/intrusion-detection",
    category: "Cybersecurity",
  },
  {
    title: "Email Phishing Detection",
    description:
      "AI-driven system to enhance threat detection and response through advanced analytics and real-time automated interventions.",
    icon: Shield,
    techStack: ["Python", "NLP", "Machine Learning", "Flask"],
    github: "https://github.com/sashipritam/phishing-detection",
    category: "Cybersecurity",
  },
  {
    title: "FastAPI Generator & Dashboard",
    description:
      "Full-stack AI application that dynamically generates FastAPI endpoints from natural language prompts with interactive dashboards.",
    icon: Code,
    techStack: ["Python", "FastAPI", "React", "MongoDB", "Excel Integration"],
    github: "https://github.com/sashipritam/fastapi-generator",
    category: "Full Stack",
  },
  {
    title: "Spotify Song Genre Prediction",
    description:
      "Applied supervised and unsupervised ML techniques to classify Spotify songs by genre using audio feature data.",
    icon: Music,
    techStack: ["Python", "Scikit-learn", "Pandas", "Spotify API"],
    github: "https://github.com/sashipritam/spotify-genre-prediction",
    category: "AI/ML",
  },
]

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
            A showcase of my engineering projects spanning AI/ML, data engineering, and full-stack systems
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full flex flex-col hover:shadow-md transition-all duration-300 border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden group hover:border-border">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-4">
                    <project.icon className="h-6 w-6 text-foreground/70 group-hover:text-foreground transition-colors duration-300" />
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
                  <div className="flex space-x-3 mt-auto">
                    <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent hover:bg-secondary/50 border-border/50 text-foreground h-8 text-xs font-medium">
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-3 w-3" />
                        Code
                      </a>
                    </Button>
                    <Button asChild variant="outline" size="sm" className="bg-transparent hover:bg-secondary/50 border-border/50 text-foreground h-8 w-12 px-0">
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
