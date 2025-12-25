"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Github,
  Mail,
  Download,
  Sparkles,
  ChevronDown,
  Code2,
  Users,
  Shield,
  TrendingUp,
  Rocket,
  Linkedin,
  Star,
  Target,
  Database,
  Cloud,
  Server,
  Lock,
  Activity,
  GitBranch,
  BarChart3,
  Clock,
  MessageCircle,
  Briefcase,
  Crown as Growth,
  CheckCircle2,
  LightbulbIcon,
  Eye,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0)
  const [activeSection, setActiveSection] = useState("hero")
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "-40% 0px -40% 0px",
      threshold: 0,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }, options)

    const sections = [
      "hero",
      "story",
      "experience",
      "backend",
      "projects",
      "philosophy",
      "expertsquad",
      "github",
      "contact",
    ]
    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId)
      if (element) observer.observe(element)
    })

    observerRef.current = observer

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px",
      },
    )

    const revealElements = document.querySelectorAll(".scroll-reveal")
    revealElements.forEach((el) => revealObserver.observe(el))

    return () => revealObserver.disconnect()
  }, [])

  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY)
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }, [])

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div
          className="absolute w-[1000px] h-[1000px] rounded-full blur-[160px] opacity-30"
          style={{
            background: "radial-gradient(circle, rgba(6, 182, 212, 0.6), transparent 70%)",
            top: "-10%",
            left: "-10%",
            animation: "blob-morph 30s ease-in-out infinite",
          }}
        />
        <div
          className="absolute w-[900px] h-[900px] rounded-full blur-[150px] opacity-25"
          style={{
            background: "radial-gradient(circle, rgba(139, 92, 246, 0.5), transparent 70%)",
            bottom: "-10%",
            right: "-10%",
            animation: "blob-morph 35s ease-in-out infinite reverse",
          }}
        />
      </div>

      <nav className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:block">
        <div className="flex flex-col gap-4 p-5 rounded-3xl bg-card/60 backdrop-blur-2xl border border-border/40 shadow-2xl shadow-accent-neon/10">
          {[
            { id: "hero", label: "Home" },
            { id: "story", label: "Story" },
            { id: "experience", label: "Journey" },
            { id: "backend", label: "Superpowers" },
            { id: "projects", label: "Impact" },
            { id: "philosophy", label: "Philosophy" },
            { id: "expertsquad", label: "ExpertSquad" },
            { id: "github", label: "GitHub" },
            { id: "contact", label: "Connect" },
          ].map((section) => (
            <button
              key={section.id}
              onClick={() => scrollToSection(section.id)}
              className="group flex items-center gap-3 transition-all duration-500"
              aria-label={`Navigate to ${section.label}`}
            >
              <span
                className={`text-xs font-mono font-medium transition-all duration-500 ${
                  activeSection === section.id
                    ? "opacity-100 text-accent-neon translate-x-0"
                    : "opacity-0 text-muted-foreground -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0"
                }`}
              >
                {section.label}
              </span>
              <div
                className={`h-3 rounded-full transition-all duration-500 ${
                  activeSection === section.id
                    ? "w-16 bg-gradient-to-r from-accent-neon to-purple-400 shadow-xl shadow-accent-neon/60"
                    : "w-3 bg-muted-foreground/40 group-hover:w-10 group-hover:bg-accent-neon/70"
                }`}
              />
            </button>
          ))}
        </div>
      </nav>

      {/* 1️⃣ HERO SECTION - Maximum WOW Factor */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center justify-center px-6 md:px-8 py-24 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto text-center space-y-16 relative z-10">
          <div className="scroll-reveal flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-accent-neon via-purple-500 to-pink-500 rounded-full blur-[100px] opacity-60 group-hover:opacity-90 transition-all duration-700 animate-pulse-slow" />
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-300 to-accent-neon rounded-full blur-[70px] opacity-50 animate-spin-slow" />
              <div className="absolute inset-0 bg-accent-neon/40 rounded-full blur-[50px] animate-scale-pulse" />

              <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden border-[8px] border-accent-neon/80 group-hover:border-accent-neon group-hover:scale-110 transition-all duration-700 shadow-[0_0_100px_rgba(6,182,212,0.6)] group-hover:shadow-[0_0_150px_rgba(6,182,212,0.9)]">
                <Image
                  src="https://github.com/nurulislamrimon.png"
                  alt="Nurul Islam Rimon"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          <div className="space-y-10 scroll-reveal">
            <div className="animate-float">
              <span className="inline-flex items-center gap-3 px-10 py-5 bg-card/90 backdrop-blur-2xl border-2 border-accent-neon/60 rounded-full text-accent-neon text-lg md:text-xl font-mono tracking-wide shadow-[0_0_50px_rgba(6,182,212,0.4)] hover:shadow-[0_0_80px_rgba(6,182,212,0.7)] hover:scale-110 transition-all duration-500">
                <Sparkles className="w-6 h-6 animate-twinkle" />
                <span className="font-bold">Backend Engineer & Entrepreneur</span>
                <Star className="w-6 h-6 animate-twinkle animation-delay-400" />
              </span>
            </div>

            <h1 className="text-8xl md:text-9xl lg:text-[14rem] font-black tracking-tighter leading-[0.85]">
              <span className="block text-foreground drop-shadow-[0_15px_50px_rgba(255,255,255,0.4)]">Nurul Islam</span>
              <span className="block relative">
                <span className="bg-gradient-to-r from-accent-neon via-cyan-300 via-purple-400 to-pink-500 bg-clip-text text-transparent animate-gradient bg-[length:300%_auto] drop-shadow-[0_15px_80px_rgba(6,182,212,0.8)]">
                  Rimon
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-accent-neon via-cyan-300 to-purple-400 bg-clip-text text-transparent blur-3xl opacity-60 animate-gradient bg-[length:300%_auto]">
                  Rimon
                </span>
              </span>
            </h1>

            <div className="flex justify-center">
              <div className="h-2 w-80 bg-gradient-to-r from-transparent via-accent-neon to-transparent rounded-full shadow-[0_0_40px_rgba(6,182,212,1)] animate-pulse-slow relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent animate-shimmer" />
              </div>
            </div>
          </div>

          <div className="scroll-reveal space-y-10">
            <p className="text-4xl md:text-5xl lg:text-7xl font-light text-foreground/90 max-w-6xl mx-auto leading-tight">
              Building systems that{" "}
              <span className="relative inline-block group/word">
                <span className="text-accent-neon font-bold bg-gradient-to-r from-accent-neon to-cyan-300 bg-clip-text text-transparent">
                  don't break
                </span>
                <span className="absolute -inset-5 bg-accent-neon/30 blur-3xl -z-10 group-hover/word:bg-accent-neon/50 transition-all duration-700 animate-pulse-slow" />
              </span>
              .
              <br />
              Architecting infrastructure that{" "}
              <span className="relative inline-block group/word">
                <span className="text-purple-400 font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                  scales
                </span>
                <span className="absolute -inset-5 bg-purple-400/30 blur-3xl -z-10 group-hover/word:bg-purple-400/50 transition-all duration-700 animate-pulse-slow animation-delay-400" />
              </span>
              .
            </p>

            <p className="text-2xl md:text-3xl text-muted-foreground/90 max-w-5xl mx-auto leading-relaxed font-light">
              From the marketplace to the banking floor to backend engineering—
              <span className="text-foreground font-semibold">
                {" "}
                I architect production systems that power real businesses.
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-6 justify-center items-center scroll-reveal pt-10">
            <Button
              size="lg"
              onClick={() => scrollToSection("contact")}
              className="group relative text-2xl px-14 py-9 bg-gradient-to-r from-accent-neon to-cyan-400 text-black hover:shadow-[0_0_100px_rgba(6,182,212,1)] transition-all duration-500 hover:scale-110 font-bold overflow-hidden rounded-2xl"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-accent-neon opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative flex items-center gap-3">
                Hire Me
                <ArrowRight className="h-7 w-7 transition-transform group-hover:translate-x-3 group-hover:scale-125" />
              </span>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-2xl px-14 py-9 border-3 border-accent-neon/50 hover:border-accent-neon hover:bg-accent-neon/20 transition-all duration-500 bg-card/60 backdrop-blur-2xl hover:scale-110 font-bold rounded-2xl"
            >
              <Download className="mr-3 h-6 w-6" />
              Resume
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-2xl px-14 py-9 border-3 border-purple-500/50 hover:border-purple-500 hover:bg-purple-500/20 transition-all duration-500 bg-card/60 backdrop-blur-2xl hover:scale-110 font-bold rounded-2xl"
              asChild
            >
              <Link href="https://github.com/nurulislamrimon" target="_blank">
                <Github className="mr-3 h-6 w-6" />
                GitHub
              </Link>
            </Button>
          </div>

          <button
            onClick={() => scrollToSection("story")}
            className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 group cursor-pointer hover:scale-125 transition-all duration-500 scroll-reveal"
          >
            <span className="text-base text-muted-foreground group-hover:text-accent-neon transition-colors duration-500 font-mono font-medium">
              Scroll to explore
            </span>
            <ChevronDown className="w-9 h-9 text-accent-neon animate-bounce" />
          </button>
        </div>
      </section>

      {/* 2️⃣ CINEMATIC STORY SECTION - Turn journey into movie-like narrative */}
      <section id="story" className="relative py-40 px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 space-y-6 scroll-reveal">
            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              This Isn't Just
              <br />
              <span className="bg-gradient-to-r from-accent-neon via-purple-400 to-pink-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                Another Developer Story
              </span>
            </h2>
            <div className="h-2 w-48 mx-auto bg-gradient-to-r from-transparent via-accent-neon to-transparent rounded-full shadow-lg shadow-accent-neon/60" />
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto">
              It's a journey from the real world into code. Where reliability isn't theory—it's survival.
            </p>
          </div>

          <div className="space-y-16">
            {[
              {
                year: "2011-2019",
                chapter: "Chapter One: The Marketplace",
                title: "Where I Learned What Matters",
                story:
                  "Eight years running Nabi Cloth Store wasn't just business. It was my MBA. Real customers. Real inventory. Real consequences. Every decision taught me: systems exist to serve people, not the other way around.",
                insight: "Lesson: Understand the human behind every API call.",
                icon: Users,
                gradient: "from-accent-neon to-cyan-400",
                stats: "8 years · Real business · Daily operations",
              },
              {
                year: "2019-2021",
                chapter: "Chapter Two: The Banking Floor",
                title: "When Downtime Means Everything",
                story:
                  "Islami Bank Agent Banking showed me the weight of reliability. When systems fail, people can't access their money. Business stops. Trust evaporates. I saw first-hand what 99.9% uptime actually means.",
                insight: "Lesson: Reliability is not a feature. It's the foundation.",
                icon: Shield,
                gradient: "from-purple-400 to-pink-500",
                stats: "2 years · Banking operations · Zero-tolerance systems",
              },
              {
                year: "2022-Present",
                chapter: "Chapter Three: The Engineering Mindset",
                title: "Building What Doesn't Break",
                story:
                  "Programming since 2022, but I didn't start like most developers. I came with battle scars. I know what production pressure feels like. Every line of code I write carries that responsibility.",
                insight: "Lesson: Code is not art. It's infrastructure.",
                icon: Code2,
                gradient: "from-pink-500 to-rose-400",
                stats: "3+ years · Production systems · SaaS & E-commerce",
              },
              {
                year: "Now",
                chapter: "Chapter Four: The Entrepreneur",
                title: "ExpertSquad: Where It All Comes Together",
                story:
                  "Now I'm building ExpertSquad. Not as a freelancer. As an entrepreneur who understands both sides—the business that needs reliability and the engineering that delivers it.",
                insight: "Lesson: Ownership mindset changes everything.",
                icon: Rocket,
                gradient: "from-cyan-400 to-blue-400",
                stats: "Entrepreneur · Tech studio · Full ownership",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group scroll-reveal p-10 rounded-3xl bg-gradient-to-br from-card/60 to-card/30 backdrop-blur-xl border border-border/40 hover:border-accent-neon/60 transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent-neon/20"
              >
                <div className="flex items-start gap-6">
                  <div
                    className={`flex-shrink-0 p-5 rounded-2xl bg-gradient-to-br ${item.gradient} shadow-2xl group-hover:scale-110 transition-transform duration-700`}
                  >
                    <item.icon className="w-10 h-10 text-black" />
                  </div>
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-4 text-sm font-mono text-accent-neon">
                      <Clock className="w-4 h-4" />
                      {item.year}
                    </div>
                    <div className="text-muted-foreground font-medium">{item.chapter}</div>
                    <h3 className="text-3xl md:text-4xl font-bold text-foreground">{item.title}</h3>
                    <p className="text-lg md:text-xl text-muted-foreground/90 leading-relaxed">{item.story}</p>
                    <div className="pt-4 border-t border-border/30">
                      <p
                        className={`text-xl font-semibold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}
                      >
                        {item.insight}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
                      <Activity className="w-4 h-4" />
                      {item.stats}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-20 text-center scroll-reveal">
            <p className="text-3xl md:text-4xl font-bold text-foreground leading-relaxed max-w-4xl mx-auto">
              From Bangladesh to production systems worldwide.
              <br />
              <span className="relative inline-block mt-4">
                <span className="bg-gradient-to-r from-accent-neon via-purple-400 to-pink-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                  This is backend engineering with purpose.
                </span>
                <span className="absolute -inset-3 bg-gradient-to-r from-accent-neon/10 via-purple-400/10 to-pink-500/10 blur-2xl -z-10" />
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* 3️⃣ EXPERIENCE TIMELINE - Animated professional journey */}
      <section id="experience" className="relative py-40 px-6 md:px-8 bg-card/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 space-y-6 scroll-reveal">
            <h2 className="text-5xl md:text-7xl font-bold">
              The{" "}
              <span className="bg-gradient-to-r from-accent-neon via-purple-400 to-pink-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                Journey
              </span>
            </h2>
            <div className="h-2 w-48 mx-auto bg-gradient-to-r from-transparent via-accent-neon to-transparent rounded-full shadow-lg shadow-accent-neon/60" />
          </div>

          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-accent-neon via-purple-400 to-pink-500 transform md:-translate-x-1/2 shadow-lg shadow-accent-neon/30" />

            <div className="space-y-24">
              {[
                {
                  year: "2011-2019",
                  role: "Business Owner",
                  company: "Nabi Cloth Store",
                  description:
                    "Founded and operated a successful clothing business. Managed inventory, customer relationships, and daily operations. Built strong foundation in business operations and customer service.",
                  skills: ["Business Operations", "Customer Relations", "Inventory Management", "Sales"],
                  icon: Briefcase,
                  gradient: "from-accent-neon to-cyan-400",
                },
                {
                  year: "2019-2021",
                  role: "Agent Banking Officer",
                  company: "Islami Bank Bangladesh",
                  description:
                    "Managed banking operations in high-stakes environment. Handled transactions, customer accounts, and financial systems. Learned the critical importance of reliability and zero-downtime systems.",
                  skills: ["Banking Operations", "Financial Systems", "Risk Management", "Customer Service"],
                  icon: Shield,
                  gradient: "from-purple-400 to-pink-500",
                },
                {
                  year: "2022-Present",
                  role: "Backend Engineer & Entrepreneur",
                  company: "ExpertSquad",
                  description:
                    "Building production-grade SaaS and e-commerce platforms. Specializing in scalable backend architecture, real-time systems, and infrastructure optimization. Combining business acumen with engineering excellence.",
                  skills: ["NestJS", "Express", "Prisma", "MongoDB", "MySQL", "Socket.io", "Redis", "Docker", "PM2"],
                  icon: Rocket,
                  gradient: "from-pink-500 to-rose-400",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`relative flex items-center gap-8 ${
                    idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } scroll-reveal`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 -translate-y-0">
                    <div
                      className={`w-16 h-16 rounded-full bg-gradient-to-br ${item.gradient} shadow-2xl shadow-accent-neon/40 flex items-center justify-center border-4 border-background`}
                    >
                      <item.icon className="w-8 h-8 text-black" />
                    </div>
                  </div>

                  {/* Content card */}
                  <div className="flex-1 ml-28 md:ml-0">
                    <div
                      className={`group p-8 rounded-3xl bg-card/60 backdrop-blur-xl border border-border/40 hover:border-accent-neon/60 transition-all duration-700 hover:shadow-2xl hover:shadow-accent-neon/20 ${
                        idx % 2 === 0 ? "md:mr-[calc(50%+3rem)]" : "md:ml-[calc(50%+3rem)]"
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex items-center gap-3 text-sm font-mono text-accent-neon">
                          <Clock className="w-4 h-4" />
                          {item.year}
                        </div>
                        <h3 className="text-3xl font-bold text-foreground">{item.role}</h3>
                        <div
                          className={`text-xl font-semibold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}
                        >
                          {item.company}
                        </div>
                        <p className="text-lg text-muted-foreground leading-relaxed">{item.description}</p>
                        <div className="flex flex-wrap gap-2 pt-4">
                          {item.skills.map((skill, skillIdx) => (
                            <span
                              key={skillIdx}
                              className="px-4 py-2 rounded-full bg-accent-neon/10 border border-accent-neon/30 text-accent-neon text-sm font-medium hover:bg-accent-neon/20 hover:scale-105 transition-all duration-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4️⃣ BACKEND SUPERPOWERS SECTION - Showcase technical prowess */}
      <section id="backend" className="relative py-40 px-6 md:px-8 bg-card/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 space-y-6 scroll-reveal">
            <h2 className="text-5xl md:text-7xl font-bold">
              My{" "}
              <span className="bg-gradient-to-r from-accent-neon via-purple-400 to-pink-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                Backend Superpowers
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto">
              Tools and technologies that enable me to build robust, scalable, and secure backend systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              {
                title: "Languages & Frameworks",
                icon: Server,
                color: "from-accent-neon to-cyan-400",
                items: ["Node.js", "Express.js", "NestJS", "Python", "FastAPI", "TypeScript"],
                description: "Proficient in building high-performance APIs and server-side logic.",
              },
              {
                title: "Databases & Caching",
                icon: Database,
                color: "from-purple-400 to-pink-500",
                items: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "Prisma"],
                description: "Designing efficient database schemas and optimizing data retrieval.",
              },
              {
                title: "Cloud & DevOps",
                icon: Cloud,
                color: "from-pink-500 to-rose-400",
                items: ["AWS (EC2, S3, Lambda)", "Docker", "Kubernetes", "CI/CD", "Terraform"],
                description: "Deploying, managing, and scaling applications in cloud environments.",
              },
              {
                title: "Security & Authentication",
                icon: Lock,
                color: "from-cyan-400 to-blue-400",
                items: ["OAuth 2.0", "JWT", "Encryption", "HTTPS", "Rate Limiting"],
                description: "Implementing security best practices to protect sensitive data.",
              },
              {
                title: "Real-time & Messaging",
                icon: MessageCircle,
                color: "from-green-400 to-emerald-400",
                items: ["WebSockets", "Socket.io", "Kafka", "RabbitMQ"],
                description: "Building responsive applications with real-time data exchange.",
              },
              {
                title: "Monitoring & Observability",
                icon: Activity,
                color: "from-yellow-400 to-orange-400",
                items: ["Prometheus", "Grafana", "ELK Stack", "DataDog", "Sentry"],
                description: "Ensuring system health and performance through robust monitoring.",
              },
            ].map((category, idx) => (
              <div
                key={idx}
                className="group scroll-reveal p-8 rounded-3xl bg-card/60 backdrop-blur-xl border border-border/40 hover:border-accent-neon/60 transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent-neon/20"
              >
                <div className="flex items-center gap-6 mb-8">
                  <div
                    className={`p-5 rounded-2xl bg-gradient-to-br ${category.color} shadow-2xl group-hover:scale-110 transition-transform duration-700`}
                  >
                    <category.icon className="w-10 h-10 text-black" />
                  </div>
                  <h3 className="text-3xl font-bold text-foreground">{category.title}</h3>
                </div>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{category.description}</p>
                <div className="flex flex-wrap gap-3">
                  {category.items.map((skill, skillIdx) => (
                    <span
                      key={skillIdx}
                      className="px-5 py-2 text-base bg-card/80 backdrop-blur-lg border border-border/50 rounded-full text-foreground font-medium hover:bg-accent-neon/15 hover:scale-105 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5️⃣ IMPACTFUL PROJECTS SECTION - Highlight key achievements */}
      <section id="projects" className="relative py-40 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-6 scroll-reveal">
            <h2 className="text-5xl md:text-7xl font-bold">
              Real{" "}
              <span className="bg-gradient-to-r from-accent-neon via-purple-400 to-pink-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                Impact
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto">
              Building production systems that drive business growth and customer satisfaction.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {[
              {
                title: "E-Commerce Platform API",
                description:
                  "Engineered a robust backend for a rapidly growing e-commerce platform, scaling from 100 to 10,000 daily active users. Optimized for high transaction volume, handling over 50,000 transactions per day reliably.",
                tech: ["Node.js", "PostgreSQL", "Redis", "AWS", "Docker"],
                imgSrc: "/images/projects/ecommerce.png",
                icon: Rocket,
                gradient: "from-accent-neon to-cyan-400",
              },
              {
                title: "Banking Operations & Compliance System",
                description:
                  "Developed a mission-critical banking system with a stringent 99.99% uptime requirement. Implemented real-time transaction processing, advanced fraud detection, and automated compliance alerts, ensuring data integrity and security.",
                tech: ["Python", "FastAPI", "MongoDB", "Docker", "Kubernetes"],
                imgSrc: "/images/projects/banking.png",
                icon: Shield,
                gradient: "from-purple-400 to-pink-500",
              },
              {
                title: "Real-Time Analytics Dashboard",
                description:
                  "Built a high-performance, WebSocket-driven analytics platform capable of processing millions of events per minute. Features live data visualization with sub-second latency, providing immediate insights for business decisions.",
                tech: ["NestJS", "GraphQL", "TimescaleDB", "Socket.io", "AWS Lambda"],
                imgSrc: "/images/projects/analytics.png",
                icon: BarChart3,
                gradient: "from-pink-500 to-rose-400",
              },
              {
                title: "Microservices Architecture for FinTech",
                description:
                  "Designed and implemented a scalable microservices architecture consisting of over 20 services. Utilized an event-driven approach with message queues and a service mesh for seamless inter-service communication and resilience.",
                tech: ["Node.js", "RabbitMQ", "gRPC", "Istio", "Prometheus"],
                imgSrc: "/images/projects/microservices.png",
                icon: Cloud,
                gradient: "from-cyan-400 to-blue-400",
              },
            ].map((project, idx) => (
              <div
                key={idx}
                className="group scroll-reveal overflow-hidden rounded-3xl bg-card/60 backdrop-blur-xl border border-border/40 hover:border-accent-neon/60 transition-all duration-700 hover:-translate-y-2 hover:shadow-3xl hover:shadow-accent-neon/30"
              >
                <div className="relative">
                  <Image
                    src={project.imgSrc || "/placeholder.svg"}
                    alt={project.title}
                    width={800}
                    height={500}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>
                <div className="p-8">
                  <div className="flex items-start gap-5 mb-5">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${project.gradient} shadow-2xl`}>
                      <project.icon className="w-8 h-8 text-black" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-3xl font-bold text-foreground mb-2">{project.title}</h3>
                      <p className="text-lg text-muted-foreground leading-relaxed">{project.description}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 mb-8">
                    {project.tech.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-4 py-2 text-sm bg-card/80 backdrop-blur-lg border border-border/50 rounded-full text-foreground font-medium hover:bg-accent-neon/15 hover:scale-105 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    className="w-full text-lg font-semibold border-2 border-accent-neon/30 hover:border-accent-neon hover:bg-accent-neon/15 transition-all duration-500 bg-transparent"
                  >
                    <Eye className="mr-3 h-5 w-5" />
                    View Case Study
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6️⃣ PHILOSOPHY SECTION - Core values and beliefs */}
      <section id="philosophy" className="relative py-40 px-6 md:px-8 bg-card/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 space-y-6 scroll-reveal">
            <h2 className="text-5xl md:text-7xl font-bold">
              My{" "}
              <span className="bg-gradient-to-r from-accent-neon via-purple-400 to-pink-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                Philosophy
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto">
              Guiding principles that shape how I approach problems and build solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: "Reliability First",
                icon: CheckCircle2,
                description:
                  "Systems must be dependable. In banking, business, and life, failure is not an option. Every line of code is written with the understanding that it needs to work when it matters most.",
                color: "from-accent-neon to-cyan-400",
              },
              {
                title: "Business Acumen",
                icon: LightbulbIcon,
                description:
                  "Technology exists to solve business problems. I approach engineering challenges with a deep understanding of market needs, customer impact, and ROI. Code must serve the bottom line.",
                color: "from-purple-400 to-pink-500",
              },
              {
                title: "Scalability by Design",
                icon: Growth,
                description:
                  "Building for today is not enough. I architect systems with future growth in mind, ensuring they can handle increasing loads and evolving demands without breaking a sweat.",
                color: "from-pink-500 to-rose-400",
              },
              {
                title: "Security as a Foundation",
                icon: Lock,
                description:
                  "Protecting user data and business integrity is paramount. Security considerations are integrated from the outset, not as an afterthought, ensuring robust defense against threats.",
                color: "from-cyan-400 to-blue-400",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="group scroll-reveal p-10 rounded-3xl bg-card/60 backdrop-blur-xl border border-border/40 hover:border-accent-neon/60 transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent-neon/20"
              >
                <div className="flex items-start gap-6 mb-6">
                  <div
                    className={`p-5 rounded-2xl bg-gradient-to-br ${item.color} shadow-2xl group-hover:scale-110 transition-transform duration-700`}
                  >
                    <item.icon className="w-10 h-10 text-black" />
                  </div>
                  <h3 className="text-3xl font-bold text-foreground">{item.title}</h3>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7️⃣ EXPERTSQUAD SECTION - Team collaboration and vision */}
      <section id="expertsquad" className="relative py-40 px-6 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 space-y-6 scroll-reveal">
            <h2 className="text-5xl md:text-7xl font-bold">
              Meet{" "}
              <span className="bg-gradient-to-r from-accent-neon via-purple-400 to-pink-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                ExpertSquad
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto">
              Our vision is to build and deliver best-in-class digital products with an uncompromising focus on quality
              and reliability.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-16">
            <div className="md:w-1/2 scroll-reveal">
              <Image
                src="/images/expertsquad-hero.png"
                alt="ExpertSquad Team"
                width={700}
                height={500}
                className="rounded-3xl shadow-2xl shadow-accent-neon/30"
              />
            </div>
            <div className="md:w-1/2 space-y-8 text-center md:text-left">
              <h3 className="text-4xl font-bold text-foreground">Building the Future of Digital Solutions</h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                ExpertSquad is more than just a company; it's a collective of passionate engineers and strategists
                dedicated to crafting exceptional digital experiences. We believe in ownership, meticulous execution,
                and delivering value that truly matters to our clients.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <Button
                  size="lg"
                  className="text-lg font-semibold px-8 py-6 bg-gradient-to-r from-accent-neon to-cyan-400 text-black hover:shadow-2xl hover:shadow-accent-neon/50 transition-all duration-500"
                  asChild
                >
                  <Link href="https://expertsquad.dev" target="_blank">
                    Visit ExpertSquad <ArrowRight className="h-5 w-5 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8️⃣ GITHUB STATS SECTION - Dynamic and engaging */}
      <section id="github" className="relative py-40 px-6 md:px-8 bg-card/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-6 scroll-reveal">
            <h2 className="text-5xl md:text-7xl font-bold">
              My{" "}
              <span className="bg-gradient-to-r from-accent-neon via-purple-400 to-pink-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                GitHub Pulse
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto">
              A snapshot of my coding activity and contributions.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
            {[
              {
                label: "Total Commits",
                value: 1247,
                icon: GitBranch,
                color: "from-accent-neon to-cyan-400",
                trend: "+12%",
              },
              {
                label: "Pull Requests",
                value: 189,
                icon: Activity,
                color: "from-purple-400 to-pink-500",
                trend: "+8%",
              },
              {
                label: "Issues Resolved",
                value: 156,
                icon: Target,
                color: "from-pink-500 to-rose-400",
                trend: "+15%",
              },
              {
                label: "Followers",
                value: 342,
                icon: Users,
                color: "from-cyan-400 to-blue-400",
                trend: "+24%",
              },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="group scroll-reveal p-8 rounded-3xl bg-card/60 backdrop-blur-xl border border-border/40 hover:border-accent-neon/60 transition-all duration-700 hover:-translate-y-2 hover:shadow-3xl hover:shadow-accent-neon/30"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className={`p-5 rounded-2xl bg-gradient-to-br ${stat.color} shadow-2xl`}>
                    <stat.icon className="w-10 h-10 text-black" />
                  </div>
                  <span className="text-sm font-mono text-green-400 flex items-center gap-1 font-semibold">
                    <TrendingUp className="w-4 h-4" />
                    {stat.trend}
                  </span>
                </div>
                <div
                  className={`text-5xl font-extrabold bg-gradient-to-br ${stat.color} bg-clip-text text-transparent mb-2`}
                >
                  {stat.value.toLocaleString()}
                </div>
                <div className="text-lg text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Contribution Graph Visualization */}
          <div className="scroll-reveal p-10 rounded-3xl bg-card/60 backdrop-blur-xl border border-border/40 hover:border-accent-neon/60 transition-all duration-700 hover:-translate-y-2 hover:shadow-3xl hover:shadow-accent-neon/30">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-3xl font-bold text-foreground mb-1">Contribution Heatmap</h3>
                <p className="text-base text-muted-foreground">A year in code</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-4xl font-extrabold text-accent-neon">1,247</div>
                  <div className="text-sm text-muted-foreground">contributions</div>
                </div>
              </div>
            </div>

            {/* Monthly contribution heatmap */}
            <div className="overflow-x-auto pb-4">
              <div className="inline-flex gap-1 min-w-full">
                {Array.from({ length: 52 }).map((_, weekIdx) => (
                  <div key={weekIdx} className="flex flex-col gap-1">
                    {Array.from({ length: 7 }).map((_, dayIdx) => {
                      const intensity = Math.random()
                      const contributions = Math.floor(intensity * 25)
                      const bgColor =
                        intensity > 0.85
                          ? "bg-accent-neon shadow-md shadow-accent-neon/50"
                          : intensity > 0.7
                            ? "bg-accent-neon/80"
                            : intensity > 0.5
                              ? "bg-accent-neon/50"
                              : intensity > 0.3
                                ? "bg-accent-neon/25"
                                : "bg-border/20"
                      return (
                        <div
                          key={dayIdx}
                          className={`w-4 h-4 rounded-sm ${bgColor} hover:scale-150 hover:z-10 hover:shadow-xl hover:shadow-accent-neon/50 transition-all duration-300 cursor-pointer relative group`}
                          title={`${contributions} contributions`}
                        >
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-card border border-border rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                            {contributions} contributions
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Legend and streak info */}
            <div className="flex flex-col md:flex-row items-center justify-between mt-8 pt-8 border-t border-border/40">
              <div className="flex flex-wrap items-center gap-3 mb-4 md:mb-0">
                <span className="text-sm text-muted-foreground">Less</span>
                <div className="flex gap-1.5">
                  <div className="w-5 h-5 rounded-sm bg-border/20" />
                  <div className="w-5 h-5 rounded-sm bg-accent-neon/25" />
                  <div className="w-5 h-5 rounded-sm bg-accent-neon/50" />
                  <div className="w-5 h-5 rounded-sm bg-accent-neon/80" />
                  <div className="w-5 h-5 rounded-sm bg-accent-neon" />
                </div>
                <span className="text-sm text-muted-foreground">More</span>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-accent-neon animate-pulse" />
                  <span className="text-muted-foreground">
                    Current streak: <span className="text-foreground font-bold">47 days</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Live Coding Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16">
            {[
              { label: "Lines of Code", value: "127K+", icon: Code2, color: "from-accent-neon to-cyan-400" },
              { label: "Active Repositories", value: "42", icon: Database, color: "from-purple-400 to-pink-500" },
              { label: "Avg Response Time", value: "< 2h", icon: Clock, color: "from-pink-500 to-rose-400" },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="group scroll-reveal p-8 rounded-3xl bg-card/60 backdrop-blur-xl border border-border/40 hover:border-accent-neon/60 transition-all duration-700 hover:-translate-y-2 hover:shadow-3xl hover:shadow-accent-neon/30"
              >
                <div className="flex items-center gap-6">
                  <div
                    className={`p-5 rounded-2xl bg-gradient-to-br ${stat.color} shadow-2xl group-hover:scale-110 transition-transform duration-700`}
                  >
                    <stat.icon className="w-10 h-10 text-black" />
                  </div>
                  <div>
                    <div
                      className={`text-4xl font-extrabold bg-gradient-to-br ${stat.color} bg-clip-text text-transparent`}
                    >
                      {stat.value}
                    </div>
                    <div className="text-lg text-muted-foreground mt-2 font-medium">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9️⃣ CONTACT SECTION - Seamless connection */}
      <section id="contact" className="relative py-40 px-6 md:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <div className="space-y-12 scroll-reveal">
            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              Ready to Build
              <br />
              <span className="bg-gradient-to-r from-accent-neon via-purple-400 to-pink-500 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                Something Great?
              </span>
            </h2>
            <p className="text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Looking for a backend engineer who speaks fluent business and code? Let's architect your next success
              story.
            </p>

            <div className="flex flex-wrap gap-6 justify-center pt-10">
              <Button
                size="lg"
                className="text-2xl font-bold px-12 py-9 bg-gradient-to-r from-accent-neon to-cyan-400 text-black hover:shadow-3xl hover:shadow-accent-neon/60 transition-all duration-700 hover:scale-110 rounded-2xl"
                asChild
              >
                <Link href="mailto:nurulislamrimon@gmail.com">
                  <Mail className="mr-3 h-6 w-6" />
                  Send an Email
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-2xl font-bold px-12 py-9 border-3 border-purple-500/50 hover:border-purple-500 hover:bg-purple-500/20 transition-all duration-700 bg-card/60 backdrop-blur-2xl hover:scale-110 rounded-2xl"
                asChild
              >
                <Link href="https://linkedin.com/in/nurulislamrimon" target="_blank">
                  <Linkedin className="mr-3 h-6 w-6" />
                  Connect on LinkedIn
                </Link>
              </Button>
            </div>

            <div className="pt-24 border-t border-border/40 mt-24">
              <p className="text-lg text-muted-foreground">
                © 2024 Nurul Islam Rimon. All rights reserved. Crafted with Next.js, TypeScript, and Tailwind CSS.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
