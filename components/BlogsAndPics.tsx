"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Calendar,
  Eye,
  Heart,
  MessageCircle,
  Camera,
  FileText,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
} from "lucide-react"
import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { getAllBlogPosts } from "@/lib/blog-data"

const galleryImages = [
  {
    title: "HackNova Victory",
    description: "Celebrating our win at the Schneider Electric hackathon with the team",
    image: "/images/gallery/hackathon-victory.jpg",
    category: "Hackathons",
  },
  {
    title: "Tech Fest 2025 Planning",
    description: "Behind the scenes of organizing MIT-BLR's major technical festival",
    image: "/images/gallery/tech-fest-planning.jpg",
    category: "Leadership",
  },
  {
    title: "NTT DATA Internship",
    description: "Working on graph-based RAG systems during my internship",
    image: "/images/gallery/ntt-data-internship.jpg",
    category: "Internships",
  },
  {
    title: "ACM Chapter Events",
    description: "Organizing technical workshops as General Secretary",
    image: "/images/gallery/acm-events.jpg",
    category: "Leadership",
  },
  {
    title: "Research Presentation",
    description: "Presenting at conferences",
    image: "/images/gallery/research-presentation.jpg",
    category: "Research",
  },
  {
    title: "NSS",
    description: "Leading media outreach and event coverage for social service activities.",
    image: "/images/gallery/nss.jpg",
    category: "Outreach",
  },
  {
    title: "Team Collaboration",
    description: "Working with fellow team members on innovative projects",
    image: "/images/gallery/team-collaboration.jpg",
    category: "Projects",
  },
  {
    title: "Educator",
    description: "Teaching at Government School",
    image: "/images/gallery/workshop-teaching.jpg",
    category: "Teaching",
  },
  {
    title: "Award Ceremony",
    description: "Receiving recognition for academic excellence",
    image: "/images/gallery/award-ceremony.jpg",
    category: "Achievements",
  },
  {
    title: "MBOSC Contribution",
    description: "Contributing to open source projects with MBOSC team",
    image: "/images/gallery/open-source.jpg",
    category: "Open Source",
  },
]

// Blog Grid Component - Perfect for 4 posts
const BlogGrid = () => {
  const blogPosts = getAllBlogPosts()

  return (
    <div className="relative">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center">
          <FileText className="h-5 w-5 text-muted-foreground mr-3" />
          <h3 className="text-xl font-medium text-foreground">Featured Blog Posts</h3>
        </div>
        <div className="text-sm font-medium text-muted-foreground">
          {blogPosts.length} {blogPosts.length === 1 ? "post" : "posts"}
        </div>
      </div>

      {/* Blog Grid - 2x2 layout for 4 posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {blogPosts.map((post, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            viewport={{ once: true }}
            className="group h-full"
          >
            <Card className="h-full flex flex-col hover:shadow-md transition-all duration-300 overflow-hidden border border-border/50 bg-card/30 backdrop-blur-sm hover:border-border">
              <div className="relative overflow-hidden aspect-[16/9]">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out opacity-80 group-hover:opacity-100"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = `/placeholder.svg?height=250&width=400&text=${encodeURIComponent(post.title)}`
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60" />
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="bg-background/80 backdrop-blur-md text-foreground border border-border/50 text-[10px] uppercase tracking-widest">{post.readTime}</Badge>
                </div>
              </div>

              <CardHeader className="flex-grow pt-5">
                <div className="flex items-center text-xs font-medium uppercase tracking-widest text-muted-foreground mb-3">
                  <Calendar className="h-3.5 w-3.5 mr-2" />
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
                <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors line-clamp-2 leading-snug text-foreground">
                  {post.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-0 flex flex-col justify-between flex-grow">
                <div>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-3 leading-relaxed">{post.excerpt}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {post.tags.slice(0, 3).map((tag, idx) => (
                      <Badge key={idx} variant="outline" className="text-[10px] bg-background/50 border-border/50 text-muted-foreground uppercase tracking-widest">
                        {tag}
                      </Badge>
                    ))}
                    {post.tags.length > 3 && (
                      <Badge variant="outline" className="text-[10px] border-transparent text-muted-foreground uppercase tracking-widest">
                        +{post.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border/30 mt-auto">
                  <div className="flex items-center space-x-4 text-xs font-medium text-muted-foreground">
                    <div className="flex items-center hover:text-foreground transition-colors cursor-pointer">
                      <Heart className="h-3.5 w-3.5 mr-1.5" />
                      {post.likes}
                    </div>
                    <div className="flex items-center hover:text-foreground transition-colors cursor-pointer">
                      <MessageCircle className="h-3.5 w-3.5 mr-1.5" />
                      {post.comments}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    asChild
                    className="h-8 text-xs font-medium hover:bg-secondary hover:text-foreground transition-colors"
                  >
                    <Link href={`/blog/${post.id}`}>
                      <Eye className="h-3.5 w-3.5 mr-2" />
                      Read
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
        className="mt-12"
      >
        <Card className="border border-border/50 bg-card/30 backdrop-blur-sm">
          <CardContent className="p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left">
              <h4 className="text-xl font-semibold mb-2 text-foreground">
                Enjoyed Reading?
              </h4>
              <p className="text-muted-foreground text-sm max-w-md leading-relaxed">
                These posts showcase my journey through AI development, community service, and professional growth.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium w-full sm:w-auto h-10 px-6">
                <Link href="/#contact">Get in Touch</Link>
              </Button>
              <Button variant="outline" asChild className="border-border/50 hover:bg-secondary text-foreground font-medium w-full sm:w-auto h-10 px-6">
                <a href="https://linkedin.com/in/sashipritam-ma" target="_blank" rel="noopener noreferrer">
                  Follow on LinkedIn
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}

// Gallery Carousel Component
const GalleryCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout>()

  const [itemsPerView, setItemsPerView] = useState(1)

  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1) // Mobile: 1 item
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2) // Tablet: 2 items
      } else {
        setItemsPerView(3) // Desktop: 3 items
      }
    }

    updateItemsPerView()
    window.addEventListener("resize", updateItemsPerView)
    return () => window.removeEventListener("resize", updateItemsPerView)
  }, [])

  const maxIndex = Math.max(0, galleryImages.length - itemsPerView)

  useEffect(() => {
    if (isPlaying && !isHovered) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
      }, 4000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isPlaying, isHovered, maxIndex])

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1))
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  return (
    <div className="relative" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      {/* Header with controls */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center">
          <Camera className="h-5 w-5 text-muted-foreground mr-3" />
          <h3 className="text-xl font-medium text-foreground">Photo Gallery</h3>
        </div>
        <div className="flex items-center space-x-1">
          <Button variant="ghost" size="icon" onClick={togglePlayPause} className="h-8 w-8 text-muted-foreground hover:text-foreground">
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={prevSlide} className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={nextSlide} className="h-8 w-8 text-muted-foreground hover:text-foreground">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Carousel */}
      <div className="overflow-hidden rounded-xl border border-border/30 bg-secondary/10 p-2">
        <motion.div
          className="flex"
          animate={{ x: `${-currentIndex * (100 / itemsPerView)}%` }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="flex-shrink-0 px-2"
              style={{ width: `${100 / itemsPerView}%` }}
            >
              <Card className="overflow-hidden border border-border/50 bg-card group relative aspect-[4/3]">
                <img
                  src={image.image || "/placeholder.svg"}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.src = `/placeholder.svg?height=300&width=400&text=${encodeURIComponent(image.title)}`
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80 transition-opacity duration-300" />
                <div className="absolute inset-0 p-4 flex flex-col justify-between">
                  <div className="flex justify-end">
                    <Badge variant="secondary" className="bg-background/80 backdrop-blur-md text-foreground border-border/50 text-[10px] uppercase tracking-widest font-medium">
                      {image.category}
                    </Badge>
                  </div>
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h4 className="font-semibold text-foreground text-sm mb-1 line-clamp-1">{image.title}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-2">{image.description}</p>
                  </div>
                </div>
              </Card>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Progress indicators */}
      <div className="flex justify-center mt-6 space-x-2">
        {Array.from({ length: maxIndex + 1 }).map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === currentIndex ? "bg-primary w-6" : "bg-border/50 w-1.5 hover:bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </div>
  )
}

const BlogsAndPics = () => {
  return (
    <section id="blogs" className="py-24 bg-background relative overflow-hidden text-foreground border-t border-border/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight mb-4 text-foreground">
            Writings & Gallery
          </h2>
          <p className="text-lg text-muted-foreground">
            Thoughts, experiences, and moments captured through my journey
          </p>
        </motion.div>

        {/* Blog Grid Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <BlogGrid />
        </motion.div>

        {/* Gallery Carousel Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <GalleryCarousel />
        </motion.div>
      </div>
    </section>
  )
}

export default BlogsAndPics
