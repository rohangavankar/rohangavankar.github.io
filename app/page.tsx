"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Mail, Phone } from "lucide-react";

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.009-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.154-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

function LinkedinIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const experience = [
  {
    company: "JP Morgan Chase",
    logo: "/jpmc.png",
    role: "Software Engineer I",
    location: "Jersey City, NJ",
    period: "Feb 2026 – Present",
    tag: "Current",
    bullets: [
      "Full-time software engineer on the Infrastructure Platforms team, building a network monitoring API for JP Morgan devices",
      "Using Kafka to consume and produce event data across the API pipeline",
      "Hosting and managing services on Kubernetes",
    ],
  },
  {
    company: "JP Morgan Chase",
    logo: "/jpmc.png",
    role: "Software Engineer Intern",
    location: "Chicago, IL",
    period: "Jun 2025 – Aug 2025",
    tag: "",
    bullets: [
      "Built 30+ host tester endpoints for the Athena Credit Trading team, automating Unix-based config checks via Python subprocess — cutting manual diagnostics by 40% across 300+ servers",
      "Built a React & TypeScript dashboard to asynchronously query real-time endpoint health for all Credit Linux servers, with region filtering and color-coded error indicators",
      "Implemented a Tornado middleware service layer to secure backend APIs and streamline data delivery",
    ],
  },
  {
    company: "COUNTRY Financial",
    logo: "/country financial.png",
    role: "Software / Data Engineer Intern",
    location: "Champaign, IL",
    period: "May 2023 – Dec 2023, Aug 2024 – Dec 2024",
    tag: "",
    bullets: [
      "Managed 6 engineers; built a Zena Job graph app with batch API calls for real-time and historical data",
      "Built a CI/CD pipeline with Salesforce CLI to automate scratch org creation, Apex testing, and GitLab deployment",
      "Automated source data extraction from Policy Pro for 40% faster test validation using Robot and Selenium",
    ],
  },
  {
    company: "Illinois Business Consulting",
    logo: "/ibc.png",
    role: "Technical Project Manager",
    location: "Champaign, IL",
    period: "Sep 2023 – Dec 2024",
    tag: "",
    bullets: [
      "Led a team of 10 engineers to build out a MySQL database for IBC information in partnership with the College of Business",
      "Constructed embeddings for project docs and computed similarity searches using Pinecone Vector DB",
      "Deployed a working internal Slackbot to production using Slack SDK and Azure App Service",
      "Built a Flask dashboard to visualize the applicant pool — cut recruitment time by 50%",
    ],
  },
  {
    company: "JP Morgan Chase",
    logo: "/jpmc.png",
    role: "Software Engineer Intern",
    location: "Chicago, IL",
    period: "Jun 2024 – Aug 2024",
    tag: "",
    bullets: [
      "Automated field OCR extraction from loan agreements by fine-tuning a BERT model on Instabase with 95% accuracy",
      "Built Java APIs to generate flows, extract Instabase results, and configure JSON for Adobe Acroforms",
      "Reduced manual agreement processing from 50 minutes to 2 minutes end-to-end",
      "Placed 1st out of 14 Chicago Tech Center intern teams at the Intern Showcase",
    ],
  },
];

const projects = [
  {
    name: "Agentic AI Employee Assistant",
    description:
      "An employee-assisting AI agent built on Claude 3.7 Sonnet via Amazon Bedrock. Reverse-engineered seat-reservation and attendance APIs by inspecting network traffic, then built end-to-end automation. Staff can view attendance, reserve seats, cancel bookings, and schedule PTO — cutting desk-management time by 60%.",
    tech: ["Python", "Google ADK", "LiteLLM", "Amazon Bedrock", "Claude Sonnet"],
    highlight: "4th place · JPMC Global Hackathon, Chicago",
    github: null,
    featured: true,
  },
  {
    name: "IlliniProf",
    description:
      "A professor and course rating system with a MySQL backend on Google Cloud SQL. Designed with advanced stored procedures, triggers, and transactions. Implemented query indexing strategies that cut execution time and cost by 90%.",
    tech: ["Python", "Flask", "SQLAlchemy", "MySQL", "Google Cloud SQL", "HTML"],
    highlight: "",
    github: "https://github.com/rohangavankar/IlliniProfProject",
    featured: true,
  },
  {
    name: "Splitify",
    description:
      "A web app that connects to your Spotify account and splits playlists by BPM, genre, or danceability — creating new playlists automatically based on audio features. Built with React and Express.js using Spotify OAuth.",
    tech: ["JavaScript", "React", "Express.js", "Spotify API", "OAuth"],
    highlight: "",
    github: "https://github.com/rohangavankar/Splitify",
    featured: false,
  },
  {
    name: "Algorithmic Trading Strategy Optimization",
    description:
      "Python implementation of pair trading strategies for correlated asset pairs. Modular codebase covering strategy development, backtesting, and optimization across multiple periods.",
    tech: ["Python"],
    highlight: "",
    github: "https://github.com/rohangavankar/Algorithmic-Trading-Strategy-Optimization",
    featured: false,
  },
  {
    name: "Bank Deposit Prediction",
    description:
      "ETL pipeline and ML pipeline to predict customer deposit behavior from bank data. Trained and compared individual classifiers (decision tree, naive Bayes, logistic regression) against voting, bagging, and stacking ensembles — stacking achieved 90% accuracy.",
    tech: ["Python", "Sklearn", "Pandas", "NumPy"],
    highlight: "",
    github: "https://github.com/rohangavankar/BankModeling",
    featured: false,
  },
  {
    name: "Voter Fatigue in Sports Awards",
    description:
      "Statistical research examining whether voter fatigue influences award outcomes in professional sports. Applied regression modeling to identify key predictors of NBA and MLB award winners and detect historical voting pattern shifts.",
    tech: ["R", "Regression", "Statistical Modeling"],
    highlight: "",
    github: "https://github.com/rohangavankar/VoterFatigueSportsAwards",
    featured: false,
  },
  {
    name: "Bayesian Hierarchical Modeling",
    description:
      "Research project applying Bayesian hierarchical models to real-world data. Explores prior specification, posterior inference, and model comparison in a structured statistical framework.",
    tech: ["R", "Bayesian Inference", "Hierarchical Models"],
    highlight: "",
    github: "https://github.com/rohangavankar/Bayesian-Hierarchical-Modeling-Research-Project",
    featured: false,
  },
];

const skills: Record<string, string[]> = {
  Languages: ["Python", "C++", "Java", "SQL", "R", "JavaScript", "TypeScript", "HTML/CSS"],
  "Frameworks & Libraries": ["React", "Next.js", "Flask", "Spring Boot", "Tornado", "Sklearn", "PyTorch", "Transformers", "Pandas", "NumPy", "SQLAlchemy"],
  "AI / ML": ["Fine-tuning", "BERT", "Embeddings", "Pinecone", "Google ADK", "Amazon Bedrock", "LiteLLM"],
  Infrastructure: ["Git", "Linux/Unix", "Google Cloud SQL", "Azure", "CI/CD", "GitLab", "Salesforce CLI", "Postman", "Kafka"],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = ["experience", "projects", "skills", "contact"];

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: "0 2rem",
        height: "60px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        backgroundColor: scrolled ? "rgba(10,10,10,0.85)" : "transparent",
        transition: "all 0.3s ease",
      }}
    >
      <a
        href="#top"
        style={{
          fontFamily: "var(--font-geist-mono)",
          fontSize: "0.85rem",
          color: "var(--text)",
          textDecoration: "none",
          letterSpacing: "0.02em",
        }}
      >
        rg<span style={{ color: "var(--accent)" }}>.</span>
      </a>

      {/* Desktop links */}
      <div
        style={{
          display: "flex",
          gap: "2rem",
          fontFamily: "var(--font-geist-mono)",
          fontSize: "0.75rem",
          letterSpacing: "0.08em",
        }}
        className="hidden sm:flex"
      >
        {links.map((l) => (
          <a
            key={l}
            href={`#${l}`}
            style={{
              color: "var(--text-2)",
              textDecoration: "none",
              textTransform: "uppercase",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "var(--text)")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "var(--text-2)")}
          >
            {l}
          </a>
        ))}
      </div>

      {/* Mobile menu button */}
      <button
        className="sm:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          background: "none",
          border: "none",
          color: "var(--text-2)",
          cursor: "pointer",
          fontFamily: "var(--font-geist-mono)",
          fontSize: "0.75rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        {menuOpen ? "close" : "menu"}
      </button>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            style={{
              position: "absolute",
              top: "60px",
              left: 0,
              right: 0,
              background: "var(--bg-2)",
              borderBottom: "1px solid var(--border)",
              padding: "1rem 2rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            {links.map((l) => (
              <a
                key={l}
                href={`#${l}`}
                onClick={() => setMenuOpen(false)}
                style={{
                  color: "var(--text-2)",
                  textDecoration: "none",
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.8rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                {l}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const [tick, setTick] = useState(true);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => !t), 600);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "8rem 2rem 4rem",
        maxWidth: "1100px",
        margin: "0 auto",
        width: "100%",
        position: "relative",
      }}
    >
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr auto",
        alignItems: "center",
        gap: "4rem",
        width: "100%",
      }}>
        {/* Text */}
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.72rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "1.5rem",
            }}
          >
            Software Engineer I @ JP Morgan Chase
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: "clamp(3.5rem, 9vw, 7.5rem)",
              fontWeight: 700,
              lineHeight: 0.92,
              letterSpacing: "-0.03em",
              color: "var(--text)",
              marginBottom: "1.5rem",
            }}
          >
            Rohan
            <br />
            Gavankar
            <span style={{ color: "var(--accent)" }}>
              {tick ? "_" : " "}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
              color: "var(--text-2)",
              maxWidth: "540px",
              lineHeight: 1.65,
              marginBottom: "2.5rem",
            }}
          >
            Software engineer with a stats backbone — CS & Statistics from UIUC.
            I&apos;ve built trading dashboards, agentic AI systems, and data pipelines
            at JP Morgan Chase and beyond.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}
          >
            <a
              href="#experience"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.65rem 1.25rem",
                background: "var(--accent)",
                color: "#000",
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.78rem",
                fontWeight: 600,
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                textDecoration: "none",
                borderRadius: "4px",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.85")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
            >
              View my work <ArrowUpRight size={14} />
            </a>
            <a
              href="mailto:rohan15@illinois.edu"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.65rem 1.25rem",
                background: "transparent",
                color: "var(--text-2)",
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.78rem",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                textDecoration: "none",
                border: "1px solid var(--border-2)",
                borderRadius: "4px",
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--text-3)";
                (e.currentTarget as HTMLElement).style.color = "var(--text)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-2)";
                (e.currentTarget as HTMLElement).style.color = "var(--text-2)";
              }}
            >
              Get in touch <Mail size={14} />
            </a>
            <a
              href="https://linkedin.com/in/rohangavankar"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.4rem",
                padding: "0.65rem 1.25rem",
                background: "transparent",
                color: "var(--text-2)",
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.78rem",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                textDecoration: "none",
                border: "1px solid var(--border-2)",
                borderRadius: "4px",
                transition: "border-color 0.2s, color 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--text-3)";
                (e.currentTarget as HTMLElement).style.color = "var(--text)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-2)";
                (e.currentTarget as HTMLElement).style.color = "var(--text-2)";
              }}
            >
              LinkedIn <LinkedinIcon size={14} />
            </a>
          </motion.div>
        </div>

        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:block"
          style={{
            width: "260px",
            height: "320px",
            position: "relative",
            flexShrink: 0,
            border: "1px solid var(--border-2)",
            overflow: "hidden",
          }}
        >
          <Image
            src="/IMG_0646 2.JPG"
            alt="Rohan Gavankar"
            fill
            sizes="260px"
            style={{ objectFit: "cover", objectPosition: "center top" }}
            priority
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          style={{
            width: "1px",
            height: "40px",
            background: "linear-gradient(to bottom, transparent, var(--text-3))",
          }}
        />
      </motion.div>
    </section>
  );
}

// ─── Experience ───────────────────────────────────────────────────────────────

function Experience() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="experience"
      style={{
        padding: "6rem 2rem",
        maxWidth: "1100px",
        margin: "0 auto",
        width: "100%",
      }}
    >
      <FadeIn>
        <div style={{ marginBottom: "3rem" }}>
          <div className="section-label" style={{
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.7rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "0.75rem",
          }}>
            02 / Experience
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
            Where I&apos;ve worked
          </h2>
        </div>
      </FadeIn>

      <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
        {experience.map((job, i) => (
          <FadeIn key={i} delay={i * 0.05}>
            <div
              style={{
                borderTop: "1px solid var(--border)",
                ...(i === experience.length - 1 ? { borderBottom: "1px solid var(--border)" } : {}),
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "1.5rem 0",
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  alignItems: "center",
                  gap: "1rem",
                  textAlign: "left",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
                  {job.logo && (
                    <div style={{
                      width: "32px",
                      height: "32px",
                      position: "relative",
                      flexShrink: 0,
                      borderRadius: "6px",
                      overflow: "hidden",
                    }}>
                      <Image src={job.logo} alt={job.company} fill sizes="32px" style={{ objectFit: "contain", padding: "3px" }} />
                    </div>
                  )}
                  <span style={{
                    fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
                    fontWeight: 600,
                    color: "var(--text)",
                    letterSpacing: "-0.01em",
                  }}>
                    {job.company}
                  </span>
                  <span style={{
                    fontSize: "0.85rem",
                    color: "var(--text-2)",
                  }}>
                    {job.role}
                  </span>
                  {job.tag && (
                    <span style={{
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: "0.62rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--accent)",
                      border: "1px solid var(--accent)",
                      padding: "0.1rem 0.45rem",
                      borderRadius: "2px",
                    }}>
                      {job.tag}
                    </span>
                  )}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
                  <span style={{
                    fontFamily: "var(--font-geist-mono)",
                    fontSize: "0.72rem",
                    color: "var(--text-3)",
                    whiteSpace: "nowrap",
                  }}>
                    {job.period}
                  </span>
                  <motion.span
                    animate={{ rotate: open === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ color: "var(--text-3)", fontSize: "1.2rem", lineHeight: 1 }}
                  >
                    +
                  </motion.span>
                </div>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <ul
                      style={{
                        paddingBottom: "1.75rem",
                        paddingLeft: "0",
                        listStyle: "none",
                        display: "flex",
                        flexDirection: "column",
                        gap: "0.75rem",
                        maxWidth: "700px",
                      }}
                    >
                      {job.bullets.map((b, j) => (
                        <li key={j} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                          <span style={{ color: "var(--accent)", marginTop: "0.2rem", flexShrink: 0 }}>—</span>
                          <span style={{ color: "var(--text-2)", fontSize: "0.92rem", lineHeight: 1.65 }}>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────

function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      style={{
        padding: "6rem 2rem",
        maxWidth: "1100px",
        margin: "0 auto",
        width: "100%",
      }}
    >
      <FadeIn>
        <div style={{ marginBottom: "3rem" }}>
          <div style={{
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.7rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "0.75rem",
          }}>
            03 / Projects
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
            Things I&apos;ve built
          </h2>
        </div>
      </FadeIn>

      {/* Featured */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))",
          gap: "1px",
          background: "var(--border)",
          border: "1px solid var(--border)",
          marginBottom: "3rem",
        }}
      >
        {featured.map((p, i) => (
          <FadeIn key={p.name} delay={i * 0.08}>
            <ProjectCard project={p} index={i} />
          </FadeIn>
        ))}
      </div>

      {/* More from GitHub */}
      <FadeIn>
        <div style={{
          fontFamily: "var(--font-geist-mono)",
          fontSize: "0.68rem",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "var(--text-3)",
          marginBottom: "1.25rem",
        }}>
          More on GitHub
        </div>
      </FadeIn>
      <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
        {rest.map((p, i) => (
          <FadeIn key={p.name} delay={i * 0.04}>
            <div style={{ borderTop: "1px solid var(--border)", ...(i === rest.length - 1 ? { borderBottom: "1px solid var(--border)" } : {}) }}>
              <a
                href={p.github ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "1.1rem 0",
                  textDecoration: "none",
                  transition: "opacity 0.15s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.opacity = "0.7")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.opacity = "1")}
              >
                <div style={{ display: "flex", alignItems: "baseline", gap: "1rem", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--text)", letterSpacing: "-0.01em" }}>
                    {p.name}
                  </span>
                  {p.highlight && (
                    <span style={{
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: "0.62rem",
                      letterSpacing: "0.08em",
                      color: "var(--accent)",
                      textTransform: "uppercase",
                    }}>
                      {p.highlight}
                    </span>
                  )}
                  <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
                    {p.tech.map((t) => (
                      <span key={t} style={{
                        fontFamily: "var(--font-geist-mono)",
                        fontSize: "0.6rem",
                        color: "var(--text-3)",
                        letterSpacing: "0.04em",
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <ArrowUpRight size={14} style={{ color: "var(--text-3)", flexShrink: 0 }} />
              </a>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{ backgroundColor: hovered ? "var(--bg-3)" : "var(--bg)" }}
      transition={{ duration: 0.2 }}
      style={{
        padding: "2.5rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        position: "relative",
        height: "100%",
      }}
    >
      <div style={{
        fontFamily: "var(--font-geist-mono)",
        fontSize: "0.68rem",
        color: "var(--text-3)",
        letterSpacing: "0.12em",
      }}>
        0{index + 1}
      </div>

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "1rem" }}>
        <h3 style={{
          fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
          fontWeight: 600,
          letterSpacing: "-0.01em",
          color: "var(--text)",
          lineHeight: 1.2,
        }}>
          {project.name}
        </h3>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "var(--text-3)",
              flexShrink: 0,
              marginTop: "0.2rem",
              transition: "color 0.15s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-3)")}
          >
            <GithubIcon size={16} />
          </a>
        )}
      </div>

      {project.highlight && (
        <div style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.35rem",
          fontFamily: "var(--font-geist-mono)",
          fontSize: "0.65rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "var(--accent)",
        }}>
          <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--accent)", display: "inline-block" }} />
          {project.highlight}
        </div>
      )}

      <p style={{
        color: "var(--text-2)",
        fontSize: "0.9rem",
        lineHeight: 1.7,
        flex: 1,
      }}>
        {project.description}
      </p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", marginTop: "0.5rem" }}>
        {project.tech.map((t) => (
          <span
            key={t}
            style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.65rem",
              letterSpacing: "0.04em",
              color: "var(--text-3)",
              background: "var(--bg-3)",
              border: "1px solid var(--border-2)",
              padding: "0.2rem 0.5rem",
              borderRadius: "2px",
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────

function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: "6rem 2rem",
        maxWidth: "1100px",
        margin: "0 auto",
        width: "100%",
      }}
    >
      <FadeIn>
        <div style={{ marginBottom: "3rem" }}>
          <div style={{
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.7rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "0.75rem",
          }}>
            04 / Skills
          </div>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
            The toolkit
          </h2>
        </div>
      </FadeIn>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "2.5rem",
      }}>
        {Object.entries(skills).map(([category, items], i) => (
          <FadeIn key={category} delay={i * 0.06}>
            <div>
              <div style={{
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.68rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: "var(--text-3)",
                marginBottom: "1rem",
                paddingBottom: "0.75rem",
                borderBottom: "1px solid var(--border)",
              }}>
                {category}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                {items.map((item) => (
                  <span
                    key={item}
                    style={{
                      fontFamily: "var(--font-geist-mono)",
                      fontSize: "0.75rem",
                      color: "var(--text-2)",
                      padding: "0.3rem 0.65rem",
                      border: "1px solid var(--border-2)",
                      borderRadius: "3px",
                      letterSpacing: "0.02em",
                      transition: "color 0.15s, border-color 0.15s",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "var(--text)";
                      (e.currentTarget as HTMLElement).style.borderColor = "var(--text-3)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "var(--text-2)";
                      (e.currentTarget as HTMLElement).style.borderColor = "var(--border-2)";
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ─── Contact / Footer ─────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer
      id="contact"
      style={{
        borderTop: "1px solid var(--border)",
        padding: "5rem 2rem",
        maxWidth: "1100px",
        margin: "0 auto",
        width: "100%",
      }}
    >
      <FadeIn>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr auto",
          alignItems: "flex-end",
          gap: "2rem",
          flexWrap: "wrap",
        }}
        className="flex-wrap-footer"
        >
          <div>
            <div style={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--accent)",
              marginBottom: "0.75rem",
            }}>
              05 / Contact
            </div>
            <h2 style={{
              fontSize: "clamp(2rem, 5vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
              marginBottom: "1.25rem",
            }}>
              Let&apos;s talk.
            </h2>
            <p style={{ color: "var(--text-2)", maxWidth: "440px", lineHeight: 1.65, marginBottom: "2rem" }}>
              Software Engineer I at JP Morgan Chase, working on infrastructure and network monitoring.
              If you&apos;re working on something interesting, reach out.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <a
                href="mailto:rohan15@illinois.edu"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  color: "var(--text)",
                  textDecoration: "none",
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.85rem",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
              >
                <Mail size={14} style={{ color: "var(--text-3)" }} />
                rohan15@illinois.edu
              </a>
              <a
                href="tel:+16098192448"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  color: "var(--text-2)",
                  textDecoration: "none",
                  fontFamily: "var(--font-geist-mono)",
                  fontSize: "0.85rem",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-2)")}
              >
                <Phone size={14} style={{ color: "var(--text-3)" }} />
                (609) 819-2448
              </a>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "flex-end" }}>
            <a
              href="https://github.com/rohangavankar"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                color: "var(--text-2)",
                textDecoration: "none",
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.75rem",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-2)")}
            >
              GitHub <GithubIcon size={14} />
            </a>
            <a
              href="https://linkedin.com/in/rohangavankar"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                color: "var(--text-2)",
                textDecoration: "none",
                fontFamily: "var(--font-geist-mono)",
                fontSize: "0.75rem",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--text-2)")}
            >
              LinkedIn <LinkedinIcon size={14} />
            </a>
          </div>
        </div>

        <div style={{
          marginTop: "4rem",
          paddingTop: "1.5rem",
          borderTop: "1px solid var(--border)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.5rem",
        }}>
          <span style={{
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.68rem",
            color: "var(--text-3)",
            letterSpacing: "0.05em",
          }}>
            © 2025 Rohan Gavankar
          </span>
          <span style={{
            fontFamily: "var(--font-geist-mono)",
            fontSize: "0.68rem",
            color: "var(--text-3)",
            letterSpacing: "0.05em",
          }}>
            Princeton, NJ
          </span>
        </div>
      </FadeIn>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div style={{ position: "relative" }}>
      <Nav />
      <main style={{ position: "relative" }}>
        <Hero />
        <div style={{ borderTop: "1px solid var(--border)" }}>
          <Experience />
        </div>
        <div style={{ borderTop: "1px solid var(--border)" }}>
          <Projects />
        </div>
        <div style={{ borderTop: "1px solid var(--border)" }}>
          <Skills />
        </div>
      </main>
      <Footer />
    </div>
  );
}
