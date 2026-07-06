"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="scroll-to-top"
          initial={{ opacity: 0, scale: 0.7, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 12 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          aria-label="Scroll to top"
          style={{
            position:   "fixed",
            bottom:     "2rem",
            right:      "2rem",
            zIndex:     50,
            width:      46,
            height:     46,
            borderRadius: 12,
            border:     `1px solid ${hovered ? "rgba(0,245,255,0.7)" : "rgba(0,245,255,0.35)"}`,
            background: hovered ? "rgba(0,245,255,0.12)" : "rgba(0,245,255,0.06)",
            backdropFilter: "blur(12px)",
            color:      "#00f5ff",
            cursor:     "pointer",
            display:    "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow:  hovered
              ? "0 0 24px rgba(0,245,255,0.45), 0 0 48px rgba(0,245,255,0.15), inset 0 0 16px rgba(0,245,255,0.05)"
              : "0 0 12px rgba(0,245,255,0.2), inset 0 0 8px rgba(0,245,255,0.03)",
            transition: "border-color 0.22s ease, background 0.22s ease, box-shadow 0.22s ease",
          }}
        >
          <motion.svg
            width="16" height="16" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2.2"
            strokeLinecap="round" strokeLinejoin="round"
            animate={{ y: hovered ? -2 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <path d="M12 19V5M5 12l7-7 7 7"/>
          </motion.svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
