"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { Variants } from "framer-motion";

/* ── Data ─────────────────────────────────────────────────────────────────── */
const PROJECTS = [
  {
    id:       "docmind",
    name:     "DocMind",
    tagline:  "RAG document intelligence app",
    desc:     "Upload any document and have a conversation with it. Powered by a retrieval-augmented generation pipeline with semantic chunking, vector search, and streaming responses.",
    tags:     ["LangChain", "FAISS", "Groq", "Next.js", "Python"],
    accent:   "cyan" as const,
    badge:    "Open Source",
    badgeColor: "cyan" as const,
    github:   "https://github.com/Palakjn0965/DocMind---AI-Document-Assistant",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
        <polyline points="14 2 14 8 20 8"/>
        <line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
        <polyline points="10 9 9 9 8 9"/>
      </svg>
    ),
  },

  {
    id:       "autonomousdev",
    name:     "AutonomousDev",
    tagline:  "Multi-agent code generation system",
    desc:     "Autonomous software engineering system using a crew of specialized AI agents — planner, coder, reviewer, and tester — that collaborate to build production-ready code from a single prompt.",
    tags:     ["CrewAI", "Groq", "Claude API", "Python", "FastAPI"],
    accent:   "purple" as const,
    badge:    "🏆 Hackathon Winner",
    badgeColor: "purple" as const,
    github:   "https://github.com/Palakjn0965/Autonomous-Dev-Agent",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4z"/>
        <circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/>
        <path d="M9 17c.83.67 1.67 1 3 1s2.17-.33 3-1"/>
      </svg>
    ),
  },
  
  {
    id:       "freightbridge",
    name:     "FreightBridge",
    tagline:  "AI-powered logistics matching platform",
    desc:     "End-to-end platform that matches shippers with carriers using AI. Features real-time load board, intelligent route optimization, and automated contract generation.",
    tags:     ["FastAPI", "Supabase", "React", "Python", "PostgreSQL"],
    accent:   "cyan" as const,
    badge:    "In Progress",
    badgeColor: "cyan" as const,
    github:   "https://github.com/Palakjn0965/FreightBridge",
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="3" width="15" height="13" rx="1"/>
        <path d="M16 8h4l3 4v4h-7V8z"/>
        <circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
    ),
  },
];

/* ── Animation variants ───────────────────────────────────────────────────── */
const headerVariant: Variants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] } },
};

const stagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
};

const cardVariant: Variants = {
  hidden:  { opacity: 0, y: 48, scale: 0.96 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] },
  },
};

/* ── GitHub icon ──────────────────────────────────────────────────────────── */
function GithubIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
    </svg>
  );
}

/* ── Project card ─────────────────────────────────────────────────────────── */
function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const isCyan  = project.accent === "cyan";
  const rgb     = isCyan ? "0,245,255" : "191,0,255";
  const color   = isCyan ? "#00f5ff"   : "#bf00ff";

  return (
    <motion.article
      variants={cardVariant}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position:   "relative",
        borderRadius: 20,
        padding:    "1px",             // border via gradient wrapper
        background: hovered
          ? `linear-gradient(135deg, rgba(${rgb},0.55) 0%, rgba(${rgb},0.1) 50%, rgba(${rgb},0.02) 100%)`
          : `linear-gradient(135deg, rgba(${rgb},0.18) 0%, rgba(${rgb},0.04) 100%)`,
        transition: "background 0.4s ease",
        boxShadow:  hovered
          ? `0 0 40px rgba(${rgb},0.2), 0 24px 48px rgba(0,0,0,0.5)`
          : "0 8px 32px rgba(0,0,0,0.35)",
      }}
    >
      {/* Inner card */}
      <div
        style={{
          borderRadius:   19,
          background:     hovered
            ? `rgba(${rgb},0.04)`
            : "rgba(12,12,20,0.85)",
          backdropFilter: "blur(16px)",
          padding:        "2rem",
          height:         "100%",
          display:        "flex",
          flexDirection:  "column",
          gap:            "1.25rem",
          transition:     "background 0.4s ease",
        }}
      >
        {/* Top row: icon + badge + index */}
        <div className="flex items-start justify-between">
          <div
            style={{
              width: 52, height: 52, borderRadius: 14,
              background: `rgba(${rgb},0.1)`,
              border:     `1px solid rgba(${rgb},0.25)`,
              display:    "flex", alignItems: "center", justifyContent: "center",
              color,
              boxShadow:  hovered ? `0 0 20px rgba(${rgb},0.25)` : "none",
              transition: "box-shadow 0.4s ease",
            }}
          >
            {project.icon}
          </div>

          <div className="flex items-center gap-2">
            {/* Status badge */}
            <span
              style={{
                fontFamily:    "monospace",
                fontSize:      "0.65rem",
                letterSpacing: "0.1em",
                padding:       "3px 10px",
                borderRadius:  "999px",
                border:        `1px solid rgba(${rgb},0.35)`,
                color,
                background:    `rgba(${rgb},0.08)`,
              }}
            >
              {project.badge}
            </span>

            {/* Card number */}
            <span
              style={{
                fontFamily: "monospace",
                fontSize:   "0.7rem",
                color:      `rgba(${rgb},0.35)`,
              }}
            >
              0{index + 1}
            </span>
          </div>
        </div>

        {/* Name + tagline */}
        <div>
          <h3
            style={{
              fontSize:     "1.25rem",
              fontWeight:   800,
              color:        hovered ? color : "#e8e8f0",
              lineHeight:   1.2,
              marginBottom: "0.35rem",
              transition:   "color 0.3s ease",
            }}
          >
            {project.name}
          </h3>
          <p style={{ fontSize: "0.78rem", color, fontWeight: 500, fontFamily: "monospace", opacity: 0.8 }}>
            {project.tagline}
          </p>
        </div>

        {/* Description */}
        <p style={{ fontSize: "0.88rem", color: "#7a7a8a", lineHeight: 1.75, flexGrow: 1 }}>
          {project.desc}
        </p>

        {/* Tech tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontFamily:  "monospace",
                fontSize:    "0.7rem",
                padding:     "3px 10px",
                borderRadius: "6px",
                background:  "rgba(255,255,255,0.04)",
                border:      "1px solid rgba(255,255,255,0.08)",
                color:       "#9999aa",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: `linear-gradient(90deg, rgba(${rgb},0.2), transparent)` }} />

        {/* GitHub button */}
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display:        "inline-flex",
            alignItems:     "center",
            gap:            "0.5rem",
            padding:        "0.55rem 1.1rem",
            borderRadius:   8,
            border:         `1px solid rgba(${rgb},${hovered ? "0.45" : "0.2"})`,
            color:          hovered ? color : "#9999aa",
            background:     hovered ? `rgba(${rgb},0.08)` : "transparent",
            fontFamily:     "monospace",
            fontSize:       "0.75rem",
            letterSpacing:  "0.05em",
            textDecoration: "none",
            transition:     "all 0.25s ease",
            alignSelf:      "flex-start",
            boxShadow:      hovered ? `0 0 16px rgba(${rgb},0.2)` : "none",
          }}
        >
          <GithubIcon />
          View on GitHub
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M7 17L17 7M17 7H7M17 7v10"/>
          </svg>
        </a>
      </div>

      {/* Corner accent glow */}
      {hovered && (
        <div
          aria-hidden
          style={{
            position:   "absolute",
            top:        0,
            right:      0,
            width:      160,
            height:     160,
            borderRadius: "0 19px 0 0",
            background: `radial-gradient(circle at top right, rgba(${rgb},0.15) 0%, transparent 70%)`,
            pointerEvents: "none",
          }}
        />
      )}
    </motion.article>
  );
}

/* ── Main section ─────────────────────────────────────────────────────────── */
export default function Projects() {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef   = useRef<HTMLDivElement>(null);

  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const gridInView   = useInView(gridRef,   { once: true, margin: "-60px" });

  return (
    <section
      id="projects"
      className="relative overflow-hidden"
      style={{ background: "#0a0a0f", paddingTop: "clamp(5rem,10vw,8rem)", paddingBottom: "clamp(5rem,10vw,8rem)", paddingLeft: "clamp(1rem,5vw,1.5rem)", paddingRight: "clamp(1rem,5vw,1.5rem)" }}
    >
      {/* Background glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div style={{
          position: "absolute", bottom: "0%", left: "-5%",
          width: 500, height: 400, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,245,255,0.07) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}/>
        <div style={{
          position: "absolute", top: "10%", right: "-8%",
          width: 360, height: 360, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(191,0,255,0.07) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}/>
      </div>

      <div className="max-w-6xl mx-auto">

        {/* ── Section heading ─────────────────────── */}
        <motion.div
          ref={headerRef}
          variants={headerVariant}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
          className="mb-20"
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase mb-4" style={{ color: "rgba(0,245,255,0.6)" }}>
            {`// 02 — projects`}
          </p>

          <h2
            className="font-black tracking-tight"
            style={{ fontSize: "clamp(2.4rem,6vw,3.8rem)", color: "#e8e8f0", lineHeight: 1.1 }}
          >
            My{" "}
            <span style={{ color: "#00f5ff", textShadow: "0 0 30px rgba(0,245,255,0.45)" }}>
              Projects
            </span>
          </h2>

          {/* Neon cyan underline */}
          <div className="mt-5 flex items-center gap-3">
            <div style={{ height: 2, width: 64, background: "linear-gradient(90deg,#00f5ff,rgba(0,245,255,0.1))", borderRadius: 2, boxShadow: "0 0 10px rgba(0,245,255,0.5)" }}/>
            <div style={{ height: 2, width: 16, background: "rgba(0,245,255,0.2)", borderRadius: 2 }}/>
            <div style={{ height: 2, width: 6,  background: "rgba(0,245,255,0.1)", borderRadius: 2 }}/>
          </div>
        </motion.div>

        {/* ── Cards grid ──────────────────────────── */}
        <motion.div
          ref={gridRef}
          variants={stagger}
          initial="hidden"
          animate={gridInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </motion.div>

        {/* ── Footer note ─────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={gridInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-14 flex items-center justify-center gap-3"
        >
          <div style={{ height: 1, width: 40, background: "rgba(0,245,255,0.15)", borderRadius: 1 }}/>
          <p className="font-mono text-xs" style={{ color: "rgba(153,153,170,0.6)" }}>
            More projects on{" "}
            <a
              href="https://github.com/Palakjn0965"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#00f5ff", textDecoration: "none", borderBottom: "1px solid rgba(0,245,255,0.3)" }}
            >
              GitHub
            </a>
          </p>
          <div style={{ height: 1, width: 40, background: "rgba(0,245,255,0.15)", borderRadius: 1 }}/>
        </motion.div>

      </div>
    </section>
  );
}
