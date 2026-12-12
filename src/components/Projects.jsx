import { motion } from "framer-motion";
import { 
  ExternalLink, 
  Layers, 
  Activity, 
  Ticket, 
  Globe, 
  Film, 
  Sparkles, 
  CheckCircle2, 
  QrCode, 
  ArrowUpRight,
  Bot,
  Lock,
  Video,
  BrainCircuit,
  GraduationCap,
  ShieldCheck
} from "lucide-react";

function GithubIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

const flagshipProjects = [
  {
    id: "intervia",
    badge: "🧪 AI Interview Infrastructure",
    badgeColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    borderGlow: "border-cyan-500/20 hover:border-cyan-500/40",
    title: "Intervia — AI Technical Interview Platform",
    tagline: "Live Proctored Workspace, WebRTC Video Rail & Tamper-Evident Audit Trail",
    description: "An AI interview platform where candidates code in a live proctored workspace. Built the workspace itself: a Monaco editor with clipboard lockdown and anti-cheat signals, a WebRTC video rail, cross-tab audit sync, and an offline recovery engine that keeps an interview intact through disconnects.",
    keyIntegrationsTitle: "Key Architecture & Integrity:",
    keyIntegrations: "Implemented an HMAC-SHA256 tamper-evident log chain together with its verifier, so every proctoring event can be checked for tampering after the session ends.",
    highlights: [
      "Monaco editor with clipboard lockdown and anti-cheat",
      "WebRTC video rail with cross-tab audit sync",
      "HMAC-SHA256 tamper-evident log chain plus verifier",
      "Offline session recovery that survives disconnects"
    ],
    stack: ["React", "TypeScript", "FastAPI", "PostgreSQL", "NVIDIA Nemotron"],
    githubUrl: "https://github.com/Aman-00007/Intervia",
    icon: <ShieldCheck className="w-10 h-10 text-cyan-400" />,
    previewType: "intervia",
    previewTitle: "intervia-proctor:v1.8"
  },
  {
    id: "glassbox",
    badge: "🔬 LLM Interpretability",
    badgeColor: "text-violet-400 bg-violet-500/10 border-violet-500/20",
    borderGlow: "border-violet-500/20 hover:border-violet-500/40",
    title: "Glass Box — LLM Hallucination Detection",
    tagline: "Reading a Local Model's Internals to Report a Hallucination Probability",
    description: "A Python tool that inspects a local causal language model, reading its next-token distributions and hidden states, and reports a hallucination probability only when a compatible calibrated probe is loaded.",
    keyIntegrationsTitle: "Key Method & Evaluation:",
    keyIntegrations: "Evaluated detection on HaluEval and TruthfulQA against text baselines, with explicit caveats that keep token probability separate from factual confidence.",
    highlights: [
      "Next-token distribution and hidden-state readout",
      "No probability is shown unless a calibrated probe is loaded",
      "Benchmarked on HaluEval and TruthfulQA against text baselines",
      "Caveats that separate token probability from factual confidence"
    ],
    stack: ["Python", "PyTorch", "Qwen2.5-0.5B-Instruct", "HaluEval", "TruthfulQA"],
    githubUrl: "https://github.com/Aman-00007/LLM-hallucination-detection",
    icon: <BrainCircuit className="w-10 h-10 text-violet-400" />,
    previewType: "glassbox",
    previewTitle: "glassbox-probe:v0.9"
  },
  {
    id: "uninexus",
    badge: "🎓 Campus Community Network",
    badgeColor: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    borderGlow: "border-indigo-500/20 hover:border-indigo-500/40",
    title: "UniNexus — Centralized Campus Platform",
    tagline: "Clubs, Events and Student Communities in One Place",
    description: "A centralized platform for campus clubs, events and student communities. Developed the modular backend APIs and the structured feeds that carry club and event data through the app, with personalized AI recommendations in progress.",
    keyIntegrationsTitle: "Key Architecture & Integrations:",
    keyIntegrations: "Modular MVC backend with structured feed endpoints, so clubs, events and community posts are read in one consistent shape across the platform.",
    highlights: [
      "Modular backend APIs and structured feeds",
      "Club, event and community organization in one place",
      "Personalized AI recommendations in progress"
    ],
    stack: ["MERN Stack", "React.js", "Node.js", "Express.js", "MongoDB", "AI Feed"],
    githubUrl: "https://github.com/Aman-00007/UniNexus",
    icon: <GraduationCap className="w-10 h-10 text-indigo-400" />,
    previewType: "uninexus",
    previewTitle: "uninexus-campus:v1.2"
  },
  {
    id: "cineverse",
    badge: "🎬 Flagship Entertainment & AI Platform",
    badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/20",
    borderGlow: "border-rose-500/20 hover:border-rose-500/40",
    title: "CineVerse — 2026 Cinema & Ticket Booking Platform",
    tagline: "Next-Gen Multiplex Experience, Gemini 3.1 Flash AI Concierge & Thermal Ticket Pass Engine",
    description: "A modern full-stack cinema ticketing, movie discovery, and theatre management platform inspired by BookMyShow and AMC. Features real-time 2026 blockbuster bookings, physical tiered cinema seating architecture, dynamic printable thermal admission passes with QR verification, Google Gemini 3.1 Flash AI Concierge (CineBot), live multi-field search, in-seat gourmet food ordering, and dual payment gateways (UPI & Stripe).",
    keyIntegrationsTitle: "Key Architecture & AI Integrations:",
    keyIntegrations: "Powered by Google Gemini 3.1 Flash for conversational movie recommendations, an isolated iframe thermal admission pass generator (ticketPrinter.js) with instant QR verification, and automated PostgreSQL synchronizers for 2026 trailers, showtimes, and poster metadata.",
    highlights: [
      "JWT authentication, role-based admin controls, movie discovery, and seat reservations with concurrency handling",
      "Gemini AI recommendations and conversational cinema assistant (CineBot), plus booking management and cancellation",
      "Gourmet snack ordering, UPI QR / Stripe payment flows, and printable tickets with QR verification",
      "Curved ultra-wide auditorium screen with tiered physical pricing (Recliner, Executive, Classic)"
    ],
    stack: ["React 18 (Vite)", "Node.js", "Express.js", "PostgreSQL", "Sequelize ORM", "Gemini AI", "JWT & RBAC"],
    githubUrl: "https://github.com/Aman-00007/Movie-Ticket-web-app",
    icon: <Film className="w-10 h-10 text-rose-400" />,
    previewType: "cineverse",
    previewTitle: "cineverse-multiplex:2026"
  }
];

const otherProjects = [
  {
    title: "Sphere",
    subtitle: "Unified Bank & Loan Management Platform",
    category: "Flagship FinTech Architecture",
    description: "Multi-bank account aggregation (SBI, HDFC, BOI, PNB, CBI, ICICI, Axis) with automated loan eligibility scoring, live credit health and DTI analyzers, drag-and-drop document uploads, interactive Payoff Accelerators, and dual borrower/admin access. Setu Account Aggregator runs in a testing sandbox for consent-driven data retrieval.",
    stack: ["React (Vite)", "Node.js", "Express.js", "PostgreSQL", "Setu AA Sandbox", "REST APIs"],
    githubUrl: "https://github.com/Aman-00007/Sphere",
    icon: <Globe className="w-8 h-8 text-emerald-400" />,
    badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
  },
  {
    title: "YatraMitra",
    subtitle: "Travel Ticket Booking Platform",
    category: "Travel & Transit Architecture",
    description: "Built a travel booking platform supporting buses, trains, and flights, with authentication and REST APIs. Implemented CRUD operations and modular MVC-based backend architecture.",
    stack: ["Node.js", "Express.js (MVC)", "MongoDB", "REST APIs"],
    githubUrl: "https://github.com/Aman-00007/Yatramitra",
    icon: <Ticket className="w-8 h-8 text-emerald-400" />,
    badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
  },
  {
    title: "Real-Time ECG Monitoring & Diagnostic System",
    subtitle: "IoT & Healthcare ML",
    category: "IoT & Healthcare ML",
    description: "Built an ECG monitoring system using ESP32 and AD8232, streaming sensor data to a web dashboard for visualization. Explored machine learning for cardiac abnormality prediction.",
    stack: ["ESP32", "AD8232 Sensor", "Machine Learning", "Web Dashboard"],
    icon: <Activity className="w-8 h-8 text-rose-400" />,
    badgeColor: "text-rose-400 bg-rose-500/10 border-rose-500/20"
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-primary/10 text-primary border border-primary/20">
              Featured Engineering
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Work & Projects</h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-indigo-500 to-rose-500 rounded-full mb-4" />
          <p className="text-muted-foreground text-lg max-w-2xl">
            A proctored AI interview workspace, LLM interpretability tooling, campus infrastructure, and AI-powered entertainment systems, all built end to end.
          </p>
        </motion.div>

        {/* Flagship Projects Showcase */}
        <div className="space-y-16 mb-20">
          {flagshipProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className={`relative glass-panel rounded-3xl p-8 md:p-12 border-2 ${project.borderGlow} overflow-hidden project-card-containment`}
            >
              <div className="relative z-10 grid lg:grid-cols-12 gap-10 items-center">
                
                {/* Left Column: Details */}
                <div className="lg:col-span-7 space-y-6">
                  
                  {/* Top Badge & Header */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`px-3.5 py-1 rounded-full text-xs font-bold border tracking-wide uppercase ${project.badgeColor}`}>
                        {project.badge}
                      </span>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="p-3.5 bg-secondary/80 rounded-2xl shrink-0 border border-border/50">
                        {project.icon}
                      </div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-extrabold text-foreground leading-tight">
                          {project.title}
                        </h3>
                        <p className="text-sm font-medium text-muted-foreground mt-1">
                          {project.tagline}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Integrations Callout */}
                  <div className="bg-secondary/40 p-5 rounded-2xl border border-border/50">
                    <h4 className="font-semibold text-foreground text-sm flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4 text-primary" />
                      {project.keyIntegrationsTitle}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.keyIntegrations}
                    </p>
                    
                    {/* Architectural Highlights Bullet Points */}
                    <div className="grid sm:grid-cols-2 gap-2 mt-3 pt-3 border-t border-border/30">
                      {project.highlights.map((item, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2 text-xs text-foreground/90">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.stack.map(tech => (
                      <span 
                        key={tech} 
                        className="px-3.5 py-1.5 rounded-full bg-secondary/80 text-foreground text-xs font-semibold border border-border/60 hover:border-primary/40 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-4 pt-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 px-6 py-3 rounded-full bg-foreground text-background font-semibold hover:bg-primary transition-all duration-300 shadow-lg hover:shadow-primary/20 group"
                    >
                      <GithubIcon className="w-5 h-5 transition-transform group-hover:scale-110" />
                      <span>View GitHub Repository</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-3 rounded-full glass text-foreground text-sm font-semibold hover:bg-secondary/80 border border-border/60 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>README & Architecture Docs</span>
                    </a>
                  </div>

                </div>

                {/* Right Column: Interactive UI Architecture Mockup */}
                <div className="lg:col-span-5 h-full">
                  <div className="rounded-2xl bg-gradient-to-br from-secondary/40 via-background/80 to-secondary/20 border border-border/60 p-5 shadow-2xl backdrop-blur-md relative overflow-hidden group">
                    
                    {/* Window Controls Header */}
                    <div className="flex items-center justify-between pb-4 mb-4 border-b border-border/40">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                        <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                        <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                      </div>
                      <span className="text-xs font-mono text-muted-foreground/80">
                        {project.previewTitle}
                      </span>
                    </div>

                    {/* Intervia UI Preview */}
                    {project.previewType === "intervia" && (
                      <div className="space-y-4">
                        <div className="p-3.5 rounded-xl bg-card/60 border border-border/50">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Session Integrity</span>
                            <span className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-semibold">
                              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Chain Verified
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-center text-xs font-semibold">
                            <div className="p-2 rounded-lg bg-secondary/80 border border-border/40 text-foreground">HMAC-SHA256</div>
                            <div className="p-2 rounded-lg bg-secondary/80 border border-border/40 text-foreground">Cross-tab sync</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <div className="col-span-2 p-3 rounded-xl bg-card/60 border border-border/50">
                            <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground mb-2">
                              <span>solution.ts</span>
                              <span className="text-cyan-400">Monaco</span>
                            </div>
                            <div className="space-y-1.5">
                              {[72, 88, 54, 78, 42].map((w, i) => (
                                <div key={i} className="h-1.5 rounded-full bg-secondary/90" style={{ width: `${w}%` }} />
                              ))}
                            </div>
                            <div className="mt-2 flex items-center gap-1.5 text-[10px] text-muted-foreground">
                              <Lock className="w-3 h-3 text-cyan-400" /> Clipboard locked
                            </div>
                          </div>

                          <div className="space-y-2">
                            <div className="p-2 rounded-xl bg-secondary/80 border border-border/50 text-center">
                              <Video className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                              <span className="text-[9px] font-semibold text-muted-foreground">Interviewer</span>
                            </div>
                            <div className="p-2 rounded-xl bg-secondary/80 border border-border/50 text-center">
                              <Video className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
                              <span className="text-[9px] font-semibold text-muted-foreground">Candidate</span>
                            </div>
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-between text-xs">
                          <span className="flex items-center gap-2 text-emerald-400 font-semibold">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Session recovered</span>
                          </span>
                          <span className="text-[10px] text-muted-foreground font-mono">offline-safe</span>
                        </div>
                      </div>
                    )}

                    {/* Glass Box UI Preview */}
                    {project.previewType === "glassbox" && (
                      <div className="space-y-4">
                        <div className="p-3.5 rounded-xl bg-card/60 border border-border/50">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Hallucination Probability</span>
                            <span className="flex items-center gap-1.5 text-[11px] text-violet-300 font-semibold">
                              <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" /> Probe Loaded
                            </span>
                          </div>
                          <div className="flex items-end gap-2">
                            <span className="text-3xl font-black text-violet-300">0.72</span>
                            <span className="text-xs text-muted-foreground mb-1">calibrated</span>
                          </div>
                          <div className="mt-2 h-2 rounded-full bg-secondary/90 overflow-hidden">
                            <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400" />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="p-3 rounded-xl bg-card/60 border border-border/50">
                            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Hidden states</span>
                            <div className="mt-2 flex items-end gap-1 h-8">
                              {[40, 65, 30, 80, 55, 72, 48].map((h, i) => (
                                <div key={i} className="w-2 rounded-sm bg-violet-500/60" style={{ height: `${h}%` }} />
                              ))}
                            </div>
                          </div>
                          <div className="p-3 rounded-xl bg-card/60 border border-border/50">
                            <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide">Next-token</span>
                            <div className="mt-2 space-y-1.5">
                              {[80, 55, 34].map((w, i) => (
                                <div key={i} className="h-1.5 rounded-full bg-secondary/90" style={{ width: `${w}%` }} />
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="p-3 rounded-xl bg-violet-500/10 border border-violet-500/20 text-center font-semibold text-violet-300 text-[11px]">HaluEval</div>
                          <div className="p-3 rounded-xl bg-secondary/80 border border-border/50 text-center font-semibold text-foreground text-[11px]">TruthfulQA</div>
                        </div>
                      </div>
                    )}

                    {/* UniNexus UI Preview */}
                    {project.previewType === "uninexus" && (
                      <div className="space-y-4">
                        <div className="p-3.5 rounded-xl bg-card/60 border border-border/50">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Clubs & Communities</span>
                            <span className="flex items-center gap-1.5 text-[11px] text-indigo-300 font-semibold">
                              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" /> Live feed
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
                            {["Coding Club", "Robotics", "Dance", "Quiz"].map((club) => (
                              <span key={club} className="px-2.5 py-1 rounded-lg bg-secondary/80 border border-border/40 text-foreground">
                                {club}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-card/60 border border-border/50 space-y-2.5">
                          {["Coding Club posted an event", "Robotics workshop added to the feed"].map((line, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <div className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500/30 shrink-0" />
                              <div className="flex-1">
                                <div className="h-1.5 w-2/3 rounded-full bg-secondary/90 mb-1.5" />
                                <span className="text-[10px] text-muted-foreground">{line}</span>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-between text-xs">
                          <span className="flex items-center gap-2 text-indigo-300 font-semibold">
                            <Sparkles className="w-4 h-4" />
                            <span>AI recommendations</span>
                          </span>
                          <span className="text-[10px] text-muted-foreground font-mono">in progress</span>
                        </div>
                      </div>
                    )}

                    {/* CineVerse UI Preview */}
                    {project.previewType === "cineverse" && (
                      <div className="space-y-4">
                        {/* Curved Screen Simulation */}
                        <div className="relative pt-2 pb-3 text-center">
                          <div className="w-full h-2.5 bg-gradient-to-r from-transparent via-rose-500/60 to-transparent rounded-full shadow-[0_0_15px_rgba(244,63,94,0.5)] mb-1.5" />
                          <span className="text-[10px] tracking-widest uppercase font-bold text-muted-foreground">
                            CURVED ULTRA-WIDE AUDITORIUM SCREEN
                          </span>
                        </div>

                        {/* Tiered Cinema Seats Grid */}
                        <div className="p-3 rounded-xl bg-card/60 border border-border/50 space-y-2">
                          <div className="flex items-center justify-between text-[11px] font-semibold">
                            <span className="text-amber-400">Royal Recliners (₹450)</span>
                            <span className="text-muted-foreground font-mono">Rows G-H</span>
                          </div>
                          <div className="flex justify-center gap-2">
                            {[1, 2, 3, 4].map(s => (
                              <div key={s} className="w-7 h-5 rounded bg-amber-500/20 border border-amber-500/40 text-[9px] font-mono flex items-center justify-center text-amber-300">
                                R{s}
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center justify-between text-[11px] font-semibold pt-1">
                            <span className="text-indigo-400">Executive Tier (₹350)</span>
                            <span className="text-muted-foreground font-mono">Rows D-F</span>
                          </div>
                          <div className="flex justify-center gap-1.5">
                            {[1, 2, 3, 4, 5, 6].map(s => (
                              <div key={s} className="w-6 h-4 rounded bg-indigo-500/20 border border-indigo-500/40 text-[9px] font-mono flex items-center justify-center text-indigo-300">
                                E{s}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* CineBot & Thermal Ticket Highlights */}
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 flex flex-col justify-between">
                            <div className="flex items-center gap-1.5 text-rose-400 font-bold mb-1">
                              <Bot className="w-3.5 h-3.5" />
                              <span className="text-[11px]">CineBot AI</span>
                            </div>
                            <p className="text-[10px] text-muted-foreground leading-tight">
                              Gemini 3.1 Flash mood-based film curation
                            </p>
                          </div>

                          <div className="p-3 rounded-xl bg-secondary/80 border border-border/50 flex flex-col justify-between">
                            <div className="flex items-center gap-1.5 text-foreground font-bold mb-1">
                              <QrCode className="w-3.5 h-3.5 text-primary" />
                              <span className="text-[11px]">Thermal Pass</span>
                            </div>
                            <p className="text-[10px] text-muted-foreground leading-tight">
                              Instant thermal receipt & PDF admission pass
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Section Divider & Heading for More Projects */}
        <div className="pt-8 mb-10">
          <h3 className="text-2xl md:text-3xl font-bold mb-2">More Engineering Projects</h3>
          <p className="text-muted-foreground text-sm">
            A FinTech aggregation platform, a travel booking system, and an IoT healthcare pipeline.
          </p>
        </div>

        {/* Other Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {otherProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-8 rounded-3xl border border-border/40 hover:border-primary/50 transition-all duration-300 group flex flex-col h-full project-card-containment hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="p-4 bg-secondary/70 rounded-2xl group-hover:scale-110 transition-transform duration-300 border border-border/40">
                  {project.icon}
                </div>
                
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full bg-secondary/80 text-foreground/80 hover:text-primary hover:bg-secondary transition-all"
                    aria-label={`View ${project.title} on GitHub`}
                    title="View GitHub Repository"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>
                )}
              </div>

              <span className={`px-3 py-1 rounded-full text-[11px] font-bold border tracking-wider uppercase w-max mb-3 ${project.badgeColor || "text-muted-foreground bg-secondary/50 border-border/40"}`}>
                {project.category}
              </span>

              <h4 className="text-xl font-bold mb-1 text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h4>
              <p className="text-xs text-muted-foreground font-medium mb-3">
                {project.subtitle}
              </p>

              <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mt-auto pt-5 border-t border-border/40">
                {project.stack.map(tech => (
                  <span key={tech} className="px-2.5 py-1 rounded-md bg-secondary text-xs font-medium text-secondary-foreground">
                    {tech}
                  </span>
                ))}
              </div>

              {project.githubUrl && (
                <div className="pt-4 mt-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline group/link"
                  >
                    <span>Explore on GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
