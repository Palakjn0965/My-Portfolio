"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { Variants } from "framer-motion";

/* ── Data ─────────────────────────────────────────────────────────────────── */
const CATEGORIES = [
  {
    id:     "ai",
    label:  "AI Engineering",
    accent: "cyan" as const,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4z"/>
        <circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/>
        <path d="M9 17c.83.67 1.67 1 3 1s2.17-.33 3-1"/>
      </svg>
    ),
    skills: [
      { name: "LangChain",         level: 90 },
      { name: "CrewAI",            level: 85 },
      { name: "RAG Pipelines",     level: 92 },
      { name: "FAISS",             level: 80 },
      { name: "HuggingFace",       level: 78 },
      { name: "Groq",              level: 88 },
      { name: "Prompt Engineering",level: 95 },
    ],
  },
  {
    id:     "fullstack",
    label:  "Full Stack",
    accent: "purple" as const,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
        <line x1="12" y1="2" x2="12" y2="22" opacity=".4"/>
      </svg>
    ),
    skills: [
      { name: "Python",   level: 92 },
      { name: "FastAPI",  level: 85 },
      { name: "React",    level: 82 },
      { name: "Supabase", level: 80 },
    ],
  },
  {
    id:     "tools",
    label:  "Tools & Infra",
    accent: "cyan" as const,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
    skills: [
      { name: "Git",      level: 88 },
      { name: "GitHub",   level: 90 },
      { name: "Vercel",   level: 82 },
      { name: "VS Code",  level: 95 },
      { name: "Postman",  level: 78 },
    ],
  },
];

/* ── Variants ─────────────────────────────────────────────────────────────── */
const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const headerVariant: Variants = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const containerVariant: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const categoryVariant: Variants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};

const pillVariant: Variants = {
  hidden:  { opacity: 0, scale: 0.85 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease } },
};

/* ── Skill pill ───────────────────────────────────────────────────────────── */
function SkillPill({
  name, level, accent,
}: {
  name: string;
  level: number;
  accent: "cyan" | "purple";
}) {
  const [hovered, setHovered] = useState(false);
  const isCyan = accent === "cyan";
  const rgb    = isCyan ? "0,245,255" : "191,0,255";
  const color  = isCyan ? "#00f5ff"   : "#bf00ff";

  return (
    <motion.div
      variants={pillVariant}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position:       "relative",
        display:        "inline-flex",
        flexDirection:  "column",
        gap:            "0.45rem",
        padding:        "0.6rem 1rem",
        borderRadius:   12,
        background:     hovered ? `rgba(${rgb},0.08)` : "rgba(255,255,255,0.03)",
        border:         `1px solid ${hovered ? `rgba(${rgb},0.45)` : "rgba(255,255,255,0.07)"}`,
        backdropFilter: "blur(12px)",
        boxShadow:      hovered
          ? `0 0 20px rgba(${rgb},0.2), 0 0 40px rgba(${rgb},0.07), inset 0 0 20px rgba(${rgb},0.03)`
          : "0 4px 16px rgba(0,0,0,0.2)",
        cursor:         "default",
        transition:     "all 0.25s ease",
        minWidth:       "fit-content",
      }}
    >
      {/* Name row */}
      <div style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}>
        {/* Dot */}
        <span
          style={{
            width:      6,
            height:     6,
            borderRadius: "50%",
            flexShrink: 0,
            background: hovered ? color : `rgba(${rgb},0.4)`,
            boxShadow:  hovered ? `0 0 6px ${color}` : "none",
            transition: "all 0.25s ease",
          }}
        />
        <span
          style={{
            fontFamily:    "monospace",
            fontSize:      "0.78rem",
            fontWeight:    500,
            color:         hovered ? color : "#c8c8d8",
            whiteSpace:    "nowrap",
            letterSpacing: "0.02em",
            transition:    "color 0.25s ease",
          }}
        >
          {name}
        </span>
      </div>

      {/* Mini progress bar */}
      <div
        style={{
          height:       2,
          borderRadius: 2,
          background:   "rgba(255,255,255,0.06)",
          overflow:     "hidden",
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${level}%` }}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
          style={{
            height:     "100%",
            borderRadius: 2,
            background: hovered
              ? `linear-gradient(90deg, ${color}, rgba(${rgb},0.4))`
              : `linear-gradient(90deg, rgba(${rgb},0.5), rgba(${rgb},0.15))`,
            boxShadow:  hovered ? `0 0 6px rgba(${rgb},0.6)` : "none",
            transition: "background 0.25s ease, box-shadow 0.25s ease",
          }}
        />
      </div>
    </motion.div>
  );
}

/* ── Category card ────────────────────────────────────────────────────────── */
function CategoryCard({
  category,
}: {
  category: typeof CATEGORIES[0];
}) {
  const isCyan = category.accent === "cyan";
  const rgb    = isCyan ? "0,245,255" : "191,0,255";
  const color  = isCyan ? "#00f5ff"   : "#bf00ff";

  const pillsRef    = useRef<HTMLDivElement>(null);
  const pillsInView = useInView(pillsRef, { once: true, margin: "-40px" });

  return (
    <motion.div
      variants={categoryVariant}
      style={{
        borderRadius:   20,
        background:     `rgba(${rgb},0.025)`,
        border:         `1px solid rgba(${rgb},0.12)`,
        backdropFilter: "blur(16px)",
        padding:        "1.75rem",
        boxShadow:      "0 8px 32px rgba(0,0,0,0.3)",
        position:       "relative",
        overflow:       "hidden",
      }}
    >
      {/* Top-right corner glow */}
      <div
        aria-hidden
        style={{
          position:   "absolute",
          top:        0,
          right:      0,
          width:      180,
          height:     180,
          background: `radial-gradient(circle at top right, rgba(${rgb},0.09) 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      {/* Bottom accent line */}
      <div
        aria-hidden
        style={{
          position:   "absolute",
          bottom:     0,
          left:       0,
          right:      0,
          height:     1.5,
          background: `linear-gradient(90deg, rgba(${rgb},0.5) 0%, rgba(${rgb},0.1) 50%, transparent 100%)`,
          boxShadow:  `0 0 8px rgba(${rgb},0.3)`,
          borderRadius: "0 0 20px 20px",
        }}
      />

      {/* Header */}
      <div
        style={{
          display:      "flex",
          alignItems:   "center",
          gap:          "0.75rem",
          marginBottom: "1.5rem",
        }}
      >
        <div
          style={{
            width:          40,
            height:         40,
            borderRadius:   11,
            background:     `rgba(${rgb},0.1)`,
            border:         `1px solid rgba(${rgb},0.22)`,
            display:        "flex",
            alignItems:     "center",
            justifyContent: "center",
            color,
            flexShrink:     0,
          }}
        >
          {category.icon}
        </div>

        <div>
          <h3
            style={{
              fontWeight: 700,
              fontSize:   "1rem",
              color:      "#e8e8f0",
              lineHeight: 1.2,
            }}
          >
            {category.label}
          </h3>
          <p
            style={{
              fontFamily: "monospace",
              fontSize:   "0.68rem",
              color:      `rgba(${rgb},0.6)`,
              marginTop:  2,
            }}
          >
            {category.skills.length} skills
          </p>
        </div>
      </div>

      {/* Pills grid */}
      <motion.div
        ref={pillsRef}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
        initial="hidden"
        animate={pillsInView ? "visible" : "hidden"}
        style={{
          display:   "flex",
          flexWrap:  "wrap",
          gap:       "0.5rem",
        }}
      >
        {category.skills.map((skill) => (
          <SkillPill
            key={skill.name}
            name={skill.name}
            level={skill.level}
            accent={category.accent}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}

/* ── Main section ─────────────────────────────────────────────────────────── */
export default function Skills() {
  const headerRef  = useRef<HTMLDivElement>(null);
  const gridRef    = useRef<HTMLDivElement>(null);

  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const gridInView   = useInView(gridRef,   { once: true, margin: "-60px" });

  return (
    <section
      id="skills"
      className="relative overflow-hidden"
      style={{ background: "#0a0a0f", paddingTop: "clamp(5rem,10vw,8rem)", paddingBottom: "clamp(5rem,10vw,8rem)", paddingLeft: "clamp(1rem,5vw,1.5rem)", paddingRight: "clamp(1rem,5vw,1.5rem)" }}
    >
      {/* Background glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div style={{
          position: "absolute", top: "5%", right: "-5%",
          width: 440, height: 440, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(191,0,255,0.07) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}/>
        <div style={{
          position: "absolute", bottom: "5%", left: "-5%",
          width: 380, height: 380, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}/>
      </div>

      <div className="max-w-6xl mx-auto">

        {/* ── Heading ─────────────────────────────── */}
        <motion.div
          ref={headerRef}
          variants={headerVariant}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
          className="mb-20"
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase mb-4" style={{ color: "rgba(0,245,255,0.6)" }}>
            {`// 03 — skills`}
          </p>

          <h2
            className="font-black tracking-tight"
            style={{ fontSize: "clamp(2.4rem,6vw,3.8rem)", color: "#e8e8f0", lineHeight: 1.1 }}
          >
            My{" "}
            <span style={{ color: "#00f5ff", textShadow: "0 0 30px rgba(0,245,255,0.45)" }}>
              Skills
            </span>
          </h2>

          {/* Neon underline */}
          <div className="mt-5 flex items-center gap-3">
            <div style={{ height: 2, width: 64, background: "linear-gradient(90deg,#00f5ff,rgba(0,245,255,0.1))", borderRadius: 2, boxShadow: "0 0 10px rgba(0,245,255,0.5)" }}/>
            <div style={{ height: 2, width: 16, background: "rgba(0,245,255,0.2)", borderRadius: 2 }}/>
            <div style={{ height: 2, width: 6,  background: "rgba(0,245,255,0.1)", borderRadius: 2 }}/>
          </div>
        </motion.div>

        {/* ── Category grid ───────────────────────── */}
        <motion.div
          ref={gridRef}
          variants={containerVariant}
          initial="hidden"
          animate={gridInView ? "visible" : "hidden"}
          style={{
            display:             "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap:                 "1.25rem",
          }}
        >
          {CATEGORIES.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </motion.div>

        {/* ── "Always learning" footer note ───────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={gridInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-14 flex items-center justify-center gap-3"
        >
          <div style={{ height: 1, width: 40, background: "rgba(0,245,255,0.15)", borderRadius: 1 }}/>
          <p className="font-mono text-xs" style={{ color: "rgba(153,153,170,0.55)" }}>
            Always learning · always building
          </p>
          <div style={{ height: 1, width: 40, background: "rgba(0,245,255,0.15)", borderRadius: 1 }}/>
        </motion.div>

      </div>
    </section>
  );
}
