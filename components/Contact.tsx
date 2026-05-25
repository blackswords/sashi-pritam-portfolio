"use client"

import { Linkedin, Mail, Phone, MapPin, Clock } from "lucide-react"
import { motion } from "framer-motion"

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 bg-background relative overflow-hidden text-foreground border-t border-border/30"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-foreground">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground">
            Let's discuss opportunities or collaborations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto"
        >
          {/* Email */}
          <a
            href="mailto:sashipritam@gmail.com"
            className="flex items-center p-4 bg-card/30 border border-border/50 rounded-xl hover:bg-card/80 transition-all duration-300 group"
          >
            <div className="p-2.5 rounded-lg bg-background border border-border/50 text-muted-foreground mr-4 group-hover:text-foreground transition-colors duration-300">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium text-[11px] text-muted-foreground uppercase tracking-widest mb-0.5">
                Email
              </p>
              <p className="text-foreground font-medium text-sm transition-colors">
                sashipritam@gmail.com
              </p>
            </div>
          </a>

          {/* Phone */}
          <a
            href="tel:+919343934320"
            className="flex items-center p-4 bg-card/30 border border-border/50 rounded-xl hover:bg-card/80 transition-all duration-300 group"
          >
            <div className="p-2.5 rounded-lg bg-background border border-border/50 text-muted-foreground mr-4 group-hover:text-foreground transition-colors duration-300">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium text-[11px] text-muted-foreground uppercase tracking-widest mb-0.5">
                Phone
              </p>
              <p className="text-foreground font-medium text-sm transition-colors">
                +91 9343934320
              </p>
            </div>
          </a>

          {/* Location */}
          <div className="flex items-center p-4 bg-card/30 border border-border/50 rounded-xl">
            <div className="p-2.5 rounded-lg bg-background border border-border/50 text-muted-foreground mr-4">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium text-[11px] text-muted-foreground uppercase tracking-widest mb-0.5">
                Location
              </p>
              <p className="text-foreground font-medium text-sm">
                Bengaluru, India
              </p>
            </div>
          </div>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/sashipritam-ma"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center p-4 bg-card/30 border border-border/50 rounded-xl hover:bg-card/80 transition-all duration-300 group"
          >
            <div className="p-2.5 rounded-lg bg-background border border-border/50 text-muted-foreground mr-4 group-hover:text-foreground transition-colors duration-300">
              <Linkedin className="h-5 w-5" />
            </div>
            <div>
              <p className="font-medium text-[11px] text-muted-foreground uppercase tracking-widest mb-0.5">
                LinkedIn
              </p>
              <p className="text-foreground font-medium text-sm transition-colors">
                /in/sashipritam-ma
              </p>
            </div>
          </a>
        </motion.div>

        {/* Availability Block */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 max-w-2xl mx-auto"
        >
          <div className="p-4 border border-border/30 bg-secondary/20 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center text-muted-foreground text-xs font-medium">
              <Clock className="w-4 h-4 mr-2" />
              Usually responds within 24 hours
            </div>
            <div className="flex items-center bg-background border border-border/50 py-1.5 px-3 rounded-full">
              <div className="w-2 h-2 bg-emerald-500 rounded-full mr-2 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
              <span className="text-foreground text-[10px] font-medium uppercase tracking-widest">
                Available for Roles
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
