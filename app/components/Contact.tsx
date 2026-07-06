"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { Variants } from "framer-motion";

/* ── Types ────────────────────────────────────────────────────────────────── */
type FormState = { name: string; email: string; message: string };
type Status    = "idle" | "sending" | "sent" | "error";

/* ──    links ─────────────────────────────────────────────────────────── */
const SOCIALS = [
  {
    label: "GitHub",
    href:  "https://github.com/Palakjn0965",
    color: "#00f5ff",
    rgb:   "0,245,255",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href:  "https://www.linkedin.com/in/palak-jain-57b577372",
    color: "#bf00ff",
    rgb:   "191,0,255",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    label: "Email",
    href:  "https://mail.google.com/mail/?view=cm&fs=1&to=palakjn9879@gmail.com",
    color: "#00f5ff",
    rgb:   "0,245,255",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
];

/* ── Animation variants ───────────────────────────────────────────────────── */
const ease = [0.22, 1, 0.36, 1] as [number, number, number, number];

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const stagger: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.13 } },
};

const itemVariant: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

/* ── Glassmorphism input ──────────────────────────────────────────────────── */
function GlassInput({
  id, label, type = "text", value, onChange, placeholder, multiline = false, rows = 5,
}: {
  id:          string;
  label:       string;
  type?:       string;
  value:       string;
  onChange:    (v: string) => void;
  placeholder: string;
  multiline?:  boolean;
  rows?:       number;
}) {
  const [focused, setFocused] = useState(false);

  const baseStyle: React.CSSProperties = {
    width:          "100%",
    background:     focused ? "rgba(0,245,255,0.03)" : "rgba(255,255,255,0.03)",
    border:         `1px solid ${focused ? "rgba(0,245,255,0.5)" : "rgba(255,255,255,0.08)"}`,
    borderRadius:   12,
    padding:        multiline ? "0.85rem 1rem" : "0.8rem 1rem",
    color:          "#e8e8f0",
    fontFamily:     "inherit",
    fontSize:       "0.9rem",
    outline:        "none",
    resize:         multiline ? "vertical" : undefined,
    backdropFilter: "blur(12px)",
    boxShadow:      focused
      ? "0 0 0 1px rgba(0,245,255,0.2), 0 0 20px rgba(0,245,255,0.08), inset 0 0 20px rgba(0,245,255,0.02)"
      : "0 4px 16px rgba(0,0,0,0.2)",
    transition:     "border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease",
    minHeight:      multiline ? `${rows * 1.75}rem` : undefined,
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
      <label
        htmlFor={id}
        style={{
          fontFamily:    "monospace",
          fontSize:      "0.72rem",
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color:         focused ? "rgba(0,245,255,0.8)" : "rgba(153,153,170,0.8)",
          transition:    "color 0.25s ease",
        }}
      >
        {label}
      </label>

      {multiline ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={rows}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={{ ...baseStyle, lineHeight: 1.7 }}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          style={baseStyle}
        />
      )}
    </div>
  );
}

/* ── Social button ────────────────────────────────────────────────────────── */
function SocialButton({ label, href, color, rgb, icon }: typeof SOCIALS[0]) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      target={href.startsWith("mailto") ? undefined : "_blank"}
      rel="noopener noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display:        "flex",
        alignItems:     "center",
        gap:            "0.65rem",
        padding:        "0.75rem 1.2rem",
        borderRadius:   12,
        background:     hovered ? `rgba(${rgb},0.08)` : "rgba(255,255,255,0.03)",
        border:         `1px solid ${hovered ? `rgba(${rgb},0.4)` : "rgba(255,255,255,0.07)"}`,
        color:          hovered ? color : "#9999aa",
        textDecoration: "none",
        backdropFilter: "blur(12px)",
        boxShadow:      hovered ? `0 0 20px rgba(${rgb},0.18), 0 8px 24px rgba(0,0,0,0.3)` : "0 4px 16px rgba(0,0,0,0.2)",
        transition:     "all 0.25s ease",
        flex:           1,
        justifyContent: "center",
      }}
    >
      <span style={{ color: hovered ? color : "#7a7a8a", transition: "color 0.25s ease" }}>
        {icon}
      </span>
      <span style={{ fontFamily: "monospace", fontSize: "0.78rem", fontWeight: 500, letterSpacing: "0.04em" }}>
        {label}
      </span>
    </a>
  );
}

/* ── Main section ─────────────────────────────────────────────────────────── */
export default function Contact() {
  const headerRef  = useRef<HTMLDivElement>(null);
  const formRef    = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);

  const headerInView  = useInView(headerRef,  { once: true, margin: "-80px" });
  const formInView    = useInView(formRef,    { once: true, margin: "-60px" });
  const socialsInView = useInView(socialsRef, { once: true, margin: "-60px" });

  const [form,   setForm]   = useState<FormState>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [submitHovered, setSubmitHovered] = useState(false);

  const setField = (field: keyof FormState) => (v: string) =>
    setForm((f) => ({ ...f, [field]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/mgojqwwp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Formspree submission error:", error);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden"
      style={{ background: "#0a0a0f", paddingTop: "clamp(5rem,10vw,8rem)", paddingBottom: "clamp(5rem,10vw,8rem)", paddingLeft: "clamp(1rem,5vw,1.5rem)", paddingRight: "clamp(1rem,5vw,1.5rem)" }}
    >
      {/* Background glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div style={{
          position: "absolute", bottom: "-5%", left: "50%", transform: "translateX(-50%)",
          width: 600, height: 300, borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(0,245,255,0.07) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}/>
        <div style={{
          position: "absolute", top: "10%", right: "-5%",
          width: 360, height: 360, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(191,0,255,0.07) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}/>
      </div>

      <div className="max-w-2xl mx-auto">

        {/* ── Section heading ─────────────────────── */}
        <motion.div
          ref={headerRef}
          variants={stagger}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
          style={{ marginBottom: "3.5rem" }}
        >
          <motion.p
            variants={itemVariant}
            className="font-mono text-xs tracking-[0.2em] uppercase mb-4"
            style={{ color: "rgba(0,245,255,0.6)" }}
          >
            {`// 04 — contact`}
          </motion.p>

          <motion.h2
            variants={itemVariant}
            className="font-black tracking-tight"
            style={{ fontSize: "clamp(2.4rem,6vw,3.8rem)", color: "#e8e8f0", lineHeight: 1.1 }}
          >
            Contact{" "}
            <span style={{ color: "#00f5ff", textShadow: "0 0 30px rgba(0,245,255,0.45)" }}>
              Me
            </span>
          </motion.h2>

          {/* Neon underline */}
          <motion.div variants={itemVariant} className="mt-5 flex items-center gap-3">
            <div style={{ height: 2, width: 64, background: "linear-gradient(90deg,#00f5ff,rgba(0,245,255,0.1))", borderRadius: 2, boxShadow: "0 0 10px rgba(0,245,255,0.5)" }}/>
            <div style={{ height: 2, width: 16, background: "rgba(0,245,255,0.2)", borderRadius: 2 }}/>
            <div style={{ height: 2, width: 6,  background: "rgba(0,245,255,0.1)", borderRadius: 2 }}/>
          </motion.div>

          <motion.p
            variants={itemVariant}
            style={{ marginTop: "1.25rem", fontSize: "1rem", color: "#7a7a8a", lineHeight: 1.75, maxWidth: 480 }}
          >
            Have a project in mind or just want to connect?{" "}
            <span style={{ color: "#c8c8d8" }}>Let&apos;s talk.</span>
          </motion.p>
        </motion.div>

        {/* ── Form card ───────────────────────────── */}
        <motion.div
          ref={formRef}
          variants={fadeUp}
          initial="hidden"
          animate={formInView ? "visible" : "hidden"}
        >
          <div
            style={{
              borderRadius:   20,
              background:     "rgba(255,255,255,0.025)",
              border:         "1px solid rgba(255,255,255,0.07)",
              backdropFilter: "blur(20px)",
              padding:        "2rem",
              boxShadow:      "0 16px 48px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
            }}
          >
            {/* Card header line */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "1.75rem" }}>
              <div style={{ display: "flex", gap: "0.4rem" }}>
                {["rgba(239,68,68,0.5)", "rgba(234,179,8,0.5)", "rgba(0,245,255,0.5)"].map((c, i) => (
                  <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: c }}/>
                ))}
              </div>
              <span style={{ fontFamily: "monospace", fontSize: "0.7rem", color: "rgba(0,245,255,0.45)", marginLeft: 6 }}>
                contact.tsx
              </span>
            </div>

            {status === "sent" ? (
              /* ── Success state ── */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease }}
                style={{ textAlign: "center", padding: "3rem 1rem" }}
              >
                <div
                  style={{
                    width: 64, height: 64, borderRadius: "50%",
                    background: "rgba(0,245,255,0.1)",
                    border: "1px solid rgba(0,245,255,0.3)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    margin: "0 auto 1.25rem",
                    boxShadow: "0 0 30px rgba(0,245,255,0.2)",
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00f5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#e8e8f0", marginBottom: "0.5rem" }}>
                  Message sent!
                </h3>
                <p style={{ fontSize: "0.88rem", color: "#7a7a8a" }}>
                  Thanks for reaching out — I&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => { setStatus("idle"); setForm({ name: "", email: "", message: "" }); }}
                  style={{
                    marginTop: "1.5rem",
                    fontFamily: "monospace",
                    fontSize: "0.75rem",
                    color: "rgba(0,245,255,0.7)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textDecoration: "underline",
                    textDecorationColor: "rgba(0,245,255,0.3)",
                  }}
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              /* ── Form fields ── */
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {/* Name + Email row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <GlassInput
                    id="name" label="Name" value={form.name}
                    onChange={setField("name")} placeholder="Ravi Kishan"
                  />
                  <GlassInput
                    id="email" label="Email" type="email" value={form.email}
                    onChange={setField("email")} placeholder="Ravikishan871@gmail.com"
                  />
                </div>

                <GlassInput
                  id="message" label="Message" value={form.message}
                  onChange={setField("message")} placeholder="Tell me about your project or idea..."
                  multiline rows={5}
                />

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  onMouseEnter={() => setSubmitHovered(true)}
                  onMouseLeave={() => setSubmitHovered(false)}
                  style={{
                    marginTop:      "0.25rem",
                    padding:        "0.85rem 2rem",
                    borderRadius:   12,
                    background:     status === "sending"
                      ? "rgba(191,0,255,0.5)"
                      : submitHovered ? "#cc22ff" : "#bf00ff",
                    border:         "1px solid #bf00ff",
                    color:          "#fff",
                    fontFamily:     "monospace",
                    fontSize:       "0.85rem",
                    letterSpacing:  "0.06em",
                    fontWeight:     600,
                    cursor:         status === "sending" ? "wait" : "pointer",
                    boxShadow:      submitHovered && status !== "sending"
                      ? "0 0 32px rgba(191,0,255,0.55), 0 0 64px rgba(191,0,255,0.2), 0 8px 24px rgba(191,0,255,0.3)"
                      : "0 0 20px rgba(191,0,255,0.3)",
                    transition:     "all 0.25s ease",
                    display:        "flex",
                    alignItems:     "center",
                    justifyContent: "center",
                    gap:            "0.6rem",
                    width:          "100%",
                  }}
                >
                  {status === "sending" ? (
                    <>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="animate-spin">
                        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                    </>
                  )}
                </button>
                {status === "error" && (
                  <p style={{ color: "#ef4444", fontSize: "0.8rem", fontFamily: "monospace", marginTop: "0.75rem", textAlign: "center" }}>
                    Failed to send message. Please try again.
                  </p>
                )}
              </form>
            )}
          </div>
        </motion.div>

        {/* ── Social links ────────────────────────── */}
        <motion.div
          ref={socialsRef}
          variants={stagger}
          initial="hidden"
          animate={socialsInView ? "visible" : "hidden"}
          style={{ marginTop: "1.5rem" }}
        >
          <motion.p
            variants={itemVariant}
            style={{
              fontFamily:    "monospace",
              fontSize:      "0.7rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color:         "rgba(153,153,170,0.5)",
              textAlign:     "center",
              marginBottom:  "0.85rem",
            }}
          >
            or find me here
          </motion.p>

          <motion.div
            variants={itemVariant}
            style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
          >
            {SOCIALS.map((s) => (
              <SocialButton key={s.label} {...s} />
            ))}
          </motion.div>
        </motion.div>

        {/* ── Footer ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={socialsInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          style={{
            marginTop:     "4rem",
            paddingTop:    "2rem",
            borderTop:     "1px solid rgba(255,255,255,0.05)",
            display:       "flex",
            flexDirection: "column",
            alignItems:    "center",
            gap:           "0.5rem",
            textAlign:     "center",
          }}
        >
          <p style={{ fontFamily: "monospace", fontSize: "0.72rem", color: "rgba(153,153,170,0.45)" }}>
            Designed &amp; built by{" "}
            <span style={{ color: "#00f5ff" }}>Palak Jain</span>
          </p>
          <p style={{ fontFamily: "monospace", fontSize: "0.68rem", color: "rgba(153,153,170,0.3)" }}>
            Next.js · Tailwind CSS · Framer Motion
          </p>
        </motion.div>

      </div>
    </section>
  );
}
