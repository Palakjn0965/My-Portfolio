"use client";

import { useState, useEffect, useRef } from "react";

const NAV_LINKS = [
  { label: "About",    href: "#about"    },
  { label: "Projects", href: "#projects" },
  { label: "Skills",   href: "#skills"   },
  { label: "Contact",  href: "#contact"  },
];

/* ── NavLink — isolated so hover state doesn't cause hydration mismatch ── */
function NavLink({
  href, label, isActive, onClick,
}: {
  href: string;
  label: string;
  isActive: boolean;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const lit = isActive || hovered;

  return (
    <a
      href={href}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex flex-col items-center px-4 py-2 font-mono text-[13px] tracking-wide outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff]/50 rounded"
      aria-current={isActive ? "page" : undefined}
    >
      {/* label */}
      <span
        className="relative z-10 transition-colors duration-200"
        style={{ color: lit ? "#00f5ff" : "#9999aa" }}
      >
        {label}
      </span>

      {/* neon underline — grows from center */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 h-[1.5px] rounded-full -translate-x-1/2"
        style={{
          width:      lit ? "70%" : "0%",
          background: "#00f5ff",
          boxShadow:  lit ? "0 0 8px #00f5ff, 0 0 20px rgba(0,245,255,0.4)" : "none",
          transition: "width 0.28s ease, box-shadow 0.28s ease",
        }}
      />
    </a>
  );
}

export default function Navbar() {
  /* ── visibility (hide on scroll-down, reveal on scroll-up) ── */
  const [visible,   setVisible]   = useState(true);
  const [atTop,     setAtTop]     = useState(true);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y   = window.scrollY;
      const dir = y - lastY.current;          // positive = down, negative = up
      lastY.current = y;

      setAtTop(y < 10);
      if (y < 80)          { setVisible(true);  return; }
      if (dir > 6)         { setVisible(false); return; } // scrolling down fast enough
      if (dir < -4)        { setVisible(true);  return; } // scrolling up fast enough
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* ── active section via IntersectionObserver ── */
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* ── mobile drawer ── */
  const [drawerOpen, setDrawerOpen] = useState(false);

  // close drawer on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setDrawerOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  /* ── smooth scroll helper ── */
  const scrollTo = (href: string) => {
    setDrawerOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* ════════════════════════════════════════
          HEADER BAR
      ════════════════════════════════════════ */}
      <header
        style={{
          transform: visible ? "translateY(0)" : "translateY(-110%)",
          transition: "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1), background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
        }}
        className={`
          fixed top-0 left-0 right-0 z-50
          ${atTop
            ? "bg-transparent border-b border-transparent shadow-none py-5"
            : "bg-[rgba(10,10,15,0.75)] backdrop-blur-xl border-b border-white/[0.06] shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-3.5"
          }
        `}
      >
        <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between">

          {/* ── Logo / Name ── */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="group flex items-center gap-2 select-none"
            aria-label="Back to top"
          >
            {/* bracket left */}
            <span
              className="font-mono text-sm leading-none transition-all duration-300"
              style={{ color: "rgba(0,245,255,0.5)", transform: "translateX(0)" }}
              aria-hidden="true"
            >
              &lt;
            </span>

            {/* name */}
            <span className="font-bold text-[15px] tracking-tight text-[#e8e8f0] group-hover:text-[#00f5ff] transition-colors duration-300">
              Palak Jain
            </span>

            {/* bracket right */}
            <span
              className="font-mono text-sm leading-none transition-all duration-300"
              style={{ color: "rgba(0,245,255,0.5)" }}
              aria-hidden="true"
            >
              /&gt;
            </span>
          </a>

          {/* ── Desktop links ── */}
          <ul className="hidden md:flex items-center gap-1" role="list">
            {NAV_LINKS.map(({ label, href }) => {
              const id       = href.replace("#", "");
              const isActive = active === id;
              return (
                <li key={href}>
                  <NavLink
                    href={href}
                    label={label}
                    isActive={isActive}
                    onClick={(e) => { e.preventDefault(); scrollTo(href); }}
                  />
                </li>
              );
            })}
          </ul>

          {/* ── Desktop CTA ── */}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=palakjn9879@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded font-mono text-[13px] tracking-wide transition-all duration-300 btn-neon-cyan"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00f5ff] animate-pulse" />
            Hire Me
          </a>

          {/* ── Mobile hamburger / close ── */}
          <button
            className="md:hidden relative w-11 h-11 flex flex-col items-center justify-center gap-[5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00f5ff]/50 rounded"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            aria-expanded={drawerOpen}
          >
            <span
              className="block h-[1.5px] rounded-full transition-all duration-300 origin-center"
              style={{
                width:      "20px",
                background: drawerOpen ? "#00f5ff" : "#9999aa",
                transform:  drawerOpen ? "translateY(6.5px) rotate(45deg)" : "none",
                boxShadow:  drawerOpen ? "0 0 8px #00f5ff" : "none",
              }}
            />
            <span
              className="block h-[1.5px] rounded-full transition-all duration-300"
              style={{
                width:      "20px",
                background: drawerOpen ? "#00f5ff" : "#9999aa",
                opacity:    drawerOpen ? 0 : 1,
                boxShadow:  drawerOpen ? "0 0 8px #00f5ff" : "none",
              }}
            />
            <span
              className="block h-[1.5px] rounded-full transition-all duration-300 origin-center"
              style={{
                width:      "20px",
                background: drawerOpen ? "#00f5ff" : "#9999aa",
                transform:  drawerOpen ? "translateY(-6.5px) rotate(-45deg)" : "none",
                boxShadow:  drawerOpen ? "0 0 8px #00f5ff" : "none",
              }}
            />
          </button>
        </nav>
      </header>

      {/* ════════════════════════════════════════
          MOBILE DRAWER (slides down from top)
      ════════════════════════════════════════ */}
      <div
        aria-hidden={!drawerOpen}
        className="fixed inset-0 z-40 md:hidden pointer-events-none"
      >
        {/* Backdrop */}
        <div
          onClick={() => setDrawerOpen(false)}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
          style={{ opacity: drawerOpen ? 1 : 0, pointerEvents: drawerOpen ? "auto" : "none" }}
        />

        {/* Drawer panel */}
        <div
          className="absolute top-0 left-0 right-0"
          style={{
            background:   "rgba(10,10,15,0.96)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid rgba(0,245,255,0.12)",
            transform:    drawerOpen ? "translateY(0)" : "translateY(-100%)",
            transition:   "transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
            pointerEvents: drawerOpen ? "auto" : "none",
            paddingTop:   "80px",
            paddingBottom: "32px",
          }}
        >
          <nav className="max-w-6xl mx-auto px-6 flex flex-col gap-1">
            {NAV_LINKS.map(({ label, href }, i) => {
              const id       = href.replace("#", "");
              const isActive = active === id;
              return (
                <a
                  key={href}
                  href={href}
                  onClick={(e) => { e.preventDefault(); scrollTo(href); }}
                  className="flex items-center gap-4 px-4 py-4 rounded-lg transition-all duration-200"
                  style={{
                    background:    isActive ? "rgba(0,245,255,0.06)" : "transparent",
                    borderLeft:    isActive ? "2px solid #00f5ff" : "2px solid transparent",
                    transitionDelay: drawerOpen ? `${i * 50}ms` : "0ms",
                    transform:     drawerOpen ? "translateX(0)" : "translateX(-16px)",
                    opacity:       drawerOpen ? 1 : 0,
                  }}
                >
                  {/* index */}
                  <span className="font-mono text-[10px] text-[rgba(0,245,255,0.4)] w-5 shrink-0">
                    0{i + 1}
                  </span>
                  {/* label */}
                  <span
                    className="font-mono text-base tracking-wide"
                    style={{ color: isActive ? "#00f5ff" : "#e8e8f0" }}
                  >
                    {label}
                  </span>
                  {/* active dot */}
                  {isActive && (
                    <span
                      className="ml-auto w-1.5 h-1.5 rounded-full"
                      style={{ background: "#00f5ff", boxShadow: "0 0 6px #00f5ff" }}
                    />
                  )}
                </a>
              );
            })}

            {/* Mobile CTA */}
            <div className="mt-4 pt-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=palakjn9879@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setDrawerOpen(false)}
                className="btn-neon-cyan flex items-center justify-center gap-2 w-full py-3 rounded font-mono text-sm tracking-wide"
                style={{
                  transitionDelay: drawerOpen ? "200ms" : "0ms",
                  transform:       drawerOpen ? "translateX(0)" : "translateX(-16px)",
                  opacity:         drawerOpen ? 1 : 0,
                  transition:      "transform 0.4s ease, opacity 0.4s ease, background 0.3s ease, box-shadow 0.3s ease",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#00f5ff] animate-pulse" />
                Hire Me
              </a>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
