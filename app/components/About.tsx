"use client";

import Image from "next/image";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { Variants } from "framer-motion";

/* ── Animation variants ───────────────────────────────────────────────────── */
const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] } },
};

const stagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.13 } },
};

const cardVariant: Variants = {
  hidden:  { opacity: 0, y: 32, scale: 0.97 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number,number,number,number] } },
};

/* ── Highlight card data ──────────────────────────────────────────────────── */
const CARDS = [
  {
    title:   "AI Engineer",
    desc:    "RAG pipelines, multi-agent systems, LLM fine-tuning and production AI infra.",
    accent:  "cyan" as const,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4z"/>
        <circle cx="9"  cy="13" r="1"/><circle cx="15" cy="13" r="1"/>
        <path d="M9 17c.83.67 1.67 1 3 1s2.17-.33 3-1"/>
      </svg>
    ),
  },
  {
    title:   "Full Stack Builder",
    desc:    "Next.js, React, Supabase, Node — end-to-end from schema to deployment.",
    accent:  "purple" as const,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
        <line x1="12" y1="2" x2="12" y2="22" opacity=".4"/>
      </svg>
    ),
  },
  {
    title:   "Fast Learner",
    desc:    "2nd-year AI/ML student shipping real products. Bias for action over analysis paralysis.",
    accent:  "cyan" as const,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
  },
];

/* ── Avatar component ─────────────────────────────────────────────────────── */
function Avatar() {
  return (
    <div className="relative flex items-center justify-center">
      {/* Outer rotating ring */}
      <motion.div
        className="absolute rounded-full avatar-outer"
        style={{
          width: 300, height: 300,
          background: "conic-gradient(from 0deg, #00f5ff, #bf00ff, #00f5ff)",
          padding: 2,
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-full h-full rounded-full" style={{ background: "#0a0a0f" }} />
      </motion.div>

      {/* Middle static ring */}
      <div
        className="absolute rounded-full"
        style={{
          width: 268, height: 268,
          background: "rgba(0,245,255,0.04)",
          border: "1px solid rgba(0,245,255,0.12)",
          boxShadow: "0 0 40px rgba(0,245,255,0.12), inset 0 0 40px rgba(0,245,255,0.04)",
        }}
      />

      {/* Avatar circle */}
      <div
        className="relative rounded-full flex items-center justify-center overflow-hidden avatar-inner"
        style={{
          width: 240, height: 240,
          background: "linear-gradient(145deg, #111118 0%, #1a1a28 100%)",
          border: "1px solid rgba(0,245,255,0.18)",
          boxShadow: "0 0 60px rgba(0,245,255,0.15), 0 0 120px rgba(191,0,255,0.08)",
        }}
      >
        {/* Scanline overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,245,255,0.015) 4px)",
          }}
        />

        <Image
          src="/myimage.jpeg"
          alt="Palak Jain"
          width={240}
          height={240}
          style={{ objectFit: "cover", borderRadius: "50%" }}
          priority
        />
      </div>

      {/* Floating badges */}
      <motion.div
        className="absolute -bottom-2 -right-2"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono"
          style={{
            background: "rgba(10,10,15,0.9)",
            border: "1px solid rgba(0,245,255,0.3)",
            color: "#00f5ff",
            boxShadow: "0 0 16px rgba(0,245,255,0.2)",
            backdropFilter: "blur(10px)",
          }}
        >
          <span style={{ width:7, height:7, borderRadius:"50%", background:"#00f5ff", boxShadow:"0 0 6px #00f5ff", display:"inline-block" }} />
          Building
        </div>
      </motion.div>

      <motion.div
        className="absolute -top-2 -left-4"
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono"
          style={{
            background: "rgba(10,10,15,0.9)",
            border: "1px solid rgba(191,0,255,0.3)",
            color: "#bf00ff",
            boxShadow: "0 0 16px rgba(191,0,255,0.2)",
            backdropFilter: "blur(10px)",
          }}
        >
          <span style={{ width:7, height:7, borderRadius:"50%", background:"#bf00ff", boxShadow:"0 0 6px #bf00ff", display:"inline-block" }} />
          AI/ML Student
        </div>
      </motion.div>
    </div>
  );
}

/* ── Main component ───────────────────────────────────────────────────────── */
export default function About() {
  const ref        = useRef<HTMLElement>(null);
  const headerRef  = useRef<HTMLDivElement>(null);
  const colRef     = useRef<HTMLDivElement>(null);
  const cardsRef   = useRef<HTMLDivElement>(null);

  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });
  const colInView    = useInView(colRef,    { once: true, margin: "-80px" });
  const cardsInView  = useInView(cardsRef,  { once: true, margin: "-60px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden"
      style={{ background: "#0a0a0f", paddingTop: "clamp(5rem,10vw,8rem)", paddingBottom: "clamp(5rem,10vw,8rem)", paddingLeft: "clamp(1rem,5vw,1.5rem)", paddingRight: "clamp(1rem,5vw,1.5rem)" }}
    >
      {/* Background glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div style={{ position:"absolute", top:"-5%", right:"-5%", width:500, height:500,
          borderRadius:"50%", background:"radial-gradient(circle, rgba(191,0,255,0.07) 0%, transparent 70%)", filter:"blur(60px)" }} />
        <div style={{ position:"absolute", bottom:"10%", left:"-8%", width:380, height:380,
          borderRadius:"50%", background:"radial-gradient(circle, rgba(0,245,255,0.06) 0%, transparent 70%)", filter:"blur(60px)" }} />
      </div>

      <div className="max-w-6xl mx-auto">

        {/* ── Section heading ─────────────────────── */}
        <motion.div
          ref={headerRef}
          variants={fadeUp}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
          className="mb-20"
        >
          <p className="font-mono text-xs tracking-[0.2em] uppercase mb-4" style={{ color:"rgba(0,245,255,0.6)" }}>
            {`// 01 — about me`}
          </p>

          <h2 className="font-black tracking-tight" style={{ fontSize:"clamp(2.4rem,6vw,3.8rem)", color:"#e8e8f0", lineHeight:1.1 }}>
            About{" "}
            <span style={{ color:"#00f5ff", textShadow:"0 0 30px rgba(0,245,255,0.45)" }}>
              Me
            </span>
          </h2>

          {/* Neon cyan underline */}
          <div className="mt-5 flex items-center gap-3">
            <div style={{ height:2, width:64, background:"linear-gradient(90deg,#00f5ff,rgba(0,245,255,0.1))", borderRadius:2, boxShadow:"0 0 10px rgba(0,245,255,0.5)" }} />
            <div style={{ height:2, width:16, background:"rgba(0,245,255,0.2)", borderRadius:2 }} />
            <div style={{ height:2, width:6,  background:"rgba(0,245,255,0.1)", borderRadius:2 }} />
          </div>
        </motion.div>

        {/* ── Two-column layout ───────────────────── */}
        <motion.div
          ref={colRef}
          variants={stagger}
          initial="hidden"
          animate={colInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center"
        >
          {/* LEFT — Avatar */}
          <motion.div variants={fadeUp} className="flex justify-center lg:justify-start">
            <Avatar />
          </motion.div>

          {/* RIGHT — Bio */}
          <motion.div variants={fadeUp} className="flex flex-col gap-6">
            {/* Bio text */}
            <p className="text-lg leading-[1.85]" style={{ color:"#9999aa" }}>
              I&apos;m a{" "}
              <span style={{ color:"#e8e8f0", fontWeight:600 }}>second-year AI/ML student</span>{" "}
              and{" "}
              <span style={{ color:"#00f5ff", fontWeight:600 }}>AI engineer</span>.
              I build{" "}
              <span style={{ color:"#e8e8f0", fontWeight:500 }}>RAG pipelines</span>,{" "}
              <span style={{ color:"#e8e8f0", fontWeight:500 }}>multi-agent systems</span>, and{" "}
              <span style={{ color:"#e8e8f0", fontWeight:500 }}>full-stack AI products</span>.
            </p>

            <p className="text-lg leading-[1.85]" style={{ color:"#9999aa" }}>
              Currently building{" "}
              <span
                style={{
                  color:"#bf00ff", fontWeight:700,
                  textShadow:"0 0 16px rgba(191,0,255,0.4)",
                  borderBottom:"1px solid rgba(191,0,255,0.3)",
                  paddingBottom:1,
                }}
              >
                FreightBridge
              </span>{" "}
              — a logistics matching platform powered by AI.
            </p>

            {/* Detail chips */}
            <div className="flex flex-wrap gap-2 mt-2">
              {["2nd Year AI/ML", "RAG Pipelines", "Multi-Agent Systems", "Next.js", "Supabase"].map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs px-3 py-1.5 rounded-full"
                  style={{
                    background: "rgba(0,245,255,0.05)",
                    border: "1px solid rgba(0,245,255,0.15)",
                    color: "#9999aa",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Currently working on */}
            <div
              className="mt-2 flex items-start gap-3 rounded-xl p-4"
              style={{
                background: "rgba(0,245,255,0.03)",
                border: "1px solid rgba(0,245,255,0.1)",
              }}
            >
              <span
                className="mt-0.5 w-2 h-2 rounded-full shrink-0"
                style={{ background:"#00f5ff", boxShadow:"0 0 8px #00f5ff", marginTop:6 }}
              />
              <p className="font-mono text-sm" style={{ color:"#9999aa" }}>
                <span style={{ color:"#00f5ff" }}>Currently:</span> shipping FreightBridge v1 and going deep on agentic AI architecture.
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* ── Highlight cards ─────────────────────── */}
        <motion.div
          ref={cardsRef}
          variants={stagger}
          initial="hidden"
          animate={cardsInView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-20"
        >
          {CARDS.map(({ title, desc, accent, icon }) => {
            const isCyan = accent === "cyan";
            const color  = isCyan ? "#00f5ff" : "#bf00ff";
            const rgba   = isCyan ? "0,245,255" : "191,0,255";

            return (
              <motion.div
                key={title}
                variants={cardVariant}
                whileHover={{ y: -5, transition: { duration: 0.25 } }}
                className="relative rounded-2xl p-7 flex flex-col gap-4 overflow-hidden group cursor-default"
                style={{
                  background: `rgba(${rgba},0.03)`,
                  border: `1px solid rgba(${rgba},0.13)`,
                  backdropFilter: "blur(14px)",
                  boxShadow: `0 8px 32px rgba(0,0,0,0.3), 0 0 0 0 rgba(${rgba},0)`,
                  transition: "box-shadow 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    `0 16px 48px rgba(0,0,0,0.4), 0 0 30px rgba(${rgba},0.12)`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow =
                    `0 8px 32px rgba(0,0,0,0.3), 0 0 0 0 rgba(${rgba},0)`;
                }}
              >
                {/* Corner glow */}
                <div
                  aria-hidden
                  className="absolute top-0 right-0 w-28 h-28 rounded-full pointer-events-none"
                  style={{ background:`radial-gradient(circle at top right, rgba(${rgba},0.1) 0%, transparent 70%)` }}
                />

                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: `rgba(${rgba},0.1)`,
                    border: `1px solid rgba(${rgba},0.22)`,
                    color,
                  }}
                >
                  {icon}
                </div>

                {/* Title */}
                <h3
                  className="font-bold text-base tracking-tight"
                  style={{ color:"#e8e8f0" }}
                >
                  {title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed" style={{ color:"#7a7a8a" }}>
                  {desc}
                </p>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] rounded-b-2xl"
                  style={{
                    background: `linear-gradient(90deg, rgba(${rgba},0.6) 0%, rgba(${rgba},0.1) 60%, transparent 100%)`,
                    boxShadow: `0 0 8px rgba(${rgba},0.3)`,
                  }}
                />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
