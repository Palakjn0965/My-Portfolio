"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/* ─── Typing hook ─────────────────────────────────────────────────────────── */
function useTypingSequence(
  lines: string[],
  speed = 55,
  pauseAfter = 900
): { text: string; lineIndex: number; done: boolean } {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const current = lines[lineIndex];
    if (charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), speed);
      return () => clearTimeout(t);
    }
    if (lineIndex < lines.length - 1) {
      const t = setTimeout(() => {
        setLineIndex((l) => l + 1);
        setCharIndex(0);
      }, pauseAfter);
      return () => clearTimeout(t);
    }
    setDone(true);
  }, [charIndex, lineIndex, done, lines, speed, pauseAfter]);

  return { text: lines[lineIndex].slice(0, charIndex), lineIndex, done };
}

/* ─── Particle canvas ─────────────────────────────────────────────────────── */
function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type P = { x: number; y: number; vx: number; vy: number; r: number; alpha: number; cyan: boolean };
    const pts: P[] = Array.from({ length: 70 }, () => ({
      x:     Math.random() * canvas.width,
      y:     Math.random() * canvas.height,
      vx:    (Math.random() - 0.5) * 0.35,
      vy:    (Math.random() - 0.5) * 0.35,
      r:     Math.random() * 1.4 + 0.4,
      alpha: Math.random() * 0.45 + 0.08,
      cyan:  Math.random() > 0.35,
    }));

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // lines
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d  = Math.hypot(dx, dy);
          if (d < 130) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(0,245,255,${0.055 * (1 - d / 130)})`;
            ctx.lineWidth   = 0.5;
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      // dots
      pts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.cyan
          ? `rgba(0,245,255,${p.alpha})`
          : `rgba(191,0,255,${p.alpha})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, [prefersReduced]);

  return <canvas ref={ref} className="absolute inset-0 w-full h-full" aria-hidden="true" />;
}

/* ─── Blinking cursor ─────────────────────────────────────────────────────── */
function Cursor({ visible }: { visible: boolean }) {
  const [on, setOn] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setOn((v) => !v), 530);
    return () => clearInterval(t);
  }, []);
  if (!visible) return null;
  return (
    <span
      aria-hidden="true"
      style={{
        display:     "inline-block",
        width:       "2px",
        height:      "1.1em",
        background:  "#00f5ff",
        marginLeft:  "3px",
        verticalAlign: "middle",
        boxShadow:   "0 0 8px #00f5ff, 0 0 18px rgba(0,245,255,0.5)",
        opacity:     on ? 1 : 0,
        transition:  "opacity 0.08s",
      }}
    />
  );
}

/* ─── Framer variants ─────────────────────────────────────────────────────── */
import type { Variants } from "framer-motion";

const fadeUp = (delay = 0): Variants => ({
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number,number,number,number], delay } },
});

const fadeIn = (delay = 0): Variants => ({
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" as const, delay } },
});

/* ─── Main component ──────────────────────────────────────────────────────── */
export default function Hero() {
  const LINES = ["Hi, I'm Palak", "AI Engineer & Builder"];
  const { text, lineIndex } = useTypingSequence(LINES, 58, 820);

  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  // Split display: first line big, second line as subtitle
  const line0Done = lineIndex >= 1;
  const displayLine0 = lineIndex === 0 ? text : LINES[0];
  const displayLine1 = lineIndex === 1 ? text : lineIndex > 1 ? LINES[1] : "";

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "#0a0a0f" }}
    >
      {/* ── Background layers ─────────────────────── */}
      {/* dot-grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,245,255,0.07) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Particles */}
      <ParticleCanvas />

      {/* Glow orbs — floating */}
      <motion.div
        aria-hidden="true"
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 480, height: 480,
          top: "10%", left: "8%",
          background: "radial-gradient(circle, rgba(0,245,255,0.13) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{ y: [0, -22, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 380, height: 380,
          bottom: "12%", right: "6%",
          background: "radial-gradient(circle, rgba(191,0,255,0.13) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{ y: [0, 18, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 260, height: 260,
          top: "55%", left: "55%",
          background: "radial-gradient(circle, rgba(0,245,255,0.07) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
        animate={{ y: [0, -14, 0], x: [0, 10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />

      {/* ── Content ───────────────────────────────── */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">

        {/* Status badge */}
        <motion.div
          variants={fadeIn(0.1)}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-10"
          style={{
            background:  "rgba(0,245,255,0.05)",
            border:      "1px solid rgba(0,245,255,0.18)",
            boxShadow:   "0 0 20px rgba(0,245,255,0.06)",
          }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: "#00f5ff", boxShadow: "0 0 6px #00f5ff", animation: "pulse 2s infinite" }}
          />
          <span className="font-mono text-[11px] tracking-[0.18em] uppercase" style={{ color: "#00f5ff" }}>
            Open to work
          </span>
        </motion.div>

        {/* ── Headline: "Hi, I'm Palak" ── */}
        <motion.div variants={fadeUp(0.2)} initial="hidden" animate="visible">
          <h1
            className="font-black leading-none tracking-tight"
            style={{ fontSize: "clamp(2.6rem, 8vw, 5.5rem)" }}
          >
            <span style={{ color: "#e8e8f0" }}>{displayLine0}</span>
            {!line0Done && <Cursor visible={!line0Done} />}
          </h1>
        </motion.div>

        {/* ── Subtitle: "AI Engineer & Builder" ── */}
        <motion.div variants={fadeUp(0.35)} initial="hidden" animate="visible">
          <p
            className="mt-4 font-semibold tracking-wide"
            style={{
              fontSize:   "clamp(1.1rem, 3.5vw, 1.85rem)",
              background: "linear-gradient(135deg, #00f5ff 0%, #bf00ff 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              minHeight:  "2.2rem",
            }}
          >
            {displayLine1}
            <Cursor visible={lineIndex === 1} />
          </p>
        </motion.div>

        {/* ── One-liner ── */}
        <motion.p
          variants={fadeUp(0.5)}
          initial="hidden"
          animate="visible"
          className="mt-7 text-base sm:text-lg max-w-xl mx-auto leading-relaxed"
          style={{ color: "#9999aa" }}
        >
          I build{" "}
          <span style={{ color: "#e8e8f0", fontWeight: 500 }}>AI products</span>{" "}
          that solve real problems.
        </motion.p>

        {/* ── CTA buttons ── */}
        <motion.div
          variants={fadeUp(0.65)}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12"
        >
          {/* View Projects — cyan outline */}
          <button
            onClick={() => scrollTo("#projects")}
            className="group relative w-full sm:w-auto px-8 py-3.5 rounded font-mono text-sm tracking-wide overflow-hidden transition-all duration-300"
            style={{
              border:  "1px solid #00f5ff",
              color:   "#00f5ff",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(0,245,255,0.08)";
              (e.currentTarget as HTMLButtonElement).style.boxShadow  = "0 0 24px rgba(0,245,255,0.35), inset 0 0 24px rgba(0,245,255,0.04)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              (e.currentTarget as HTMLButtonElement).style.boxShadow  = "none";
            }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              View Projects
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </button>

          {/* Contact Me — filled purple */}
          <button
            onClick={() => scrollTo("#contact")}
            className="group w-full sm:w-auto px-8 py-3.5 rounded font-mono text-sm tracking-wide transition-all duration-300"
            style={{
              background: "#bf00ff",
              color:      "#ffffff",
              border:     "1px solid #bf00ff",
              boxShadow:  "0 0 20px rgba(191,0,255,0.3)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#cc22ff";
              (e.currentTarget as HTMLButtonElement).style.boxShadow  = "0 0 32px rgba(191,0,255,0.55), 0 0 60px rgba(191,0,255,0.2)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "#bf00ff";
              (e.currentTarget as HTMLButtonElement).style.boxShadow  = "0 0 20px rgba(191,0,255,0.3)";
            }}
          >
            <span className="flex items-center justify-center gap-2">
              Contact Me
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </span>
          </button>
        </motion.div>

        {/* ── Scroll hint ── */}
        <motion.div
          variants={fadeIn(1.1)}
          initial="hidden"
          animate="visible"
          className="mt-24 flex flex-col items-center gap-2"
          style={{ color: "#9999aa", opacity: 0.55 }}
        >
          <span className="font-mono text-[10px] tracking-[0.22em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
