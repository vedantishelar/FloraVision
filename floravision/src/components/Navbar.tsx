"use client";

import { useState } from "react";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "Plants Type", href: "#", hasDropdown: true },
  { label: "More", href: "#" },
  { label: "Contact", href: "#" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;500;600&family=Nunito:wght@700;800;900&display=swap');
      `}</style>

      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between"
        style={{
          background: "rgba(8,16,8,0.85)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          padding: "18px 24px",
          minHeight: "72px",
        }}
      >
        <style>{`
          @media (min-width: 768px) {
            .nav-inner { padding: 18px 56px !important; }
          }
        `}</style>

        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 cursor-pointer"
        >
          <Image
            src="/FloraVision.png"
            alt="FloraVision"
            width={42}
            height={42}
            style={{ borderRadius: "4px" }}
          />
          <span
            style={{
              fontFamily: "'Nunito', sans-serif",
              fontSize: "clamp(18px, 4vw, 24px)",
              fontWeight: "900",
              color: "#ffffff",
              letterSpacing: "-0.01em",
            }}
          >
            FloraVision.
          </span>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="hidden md:flex items-center list-none"
          style={{ margin: 0, padding: 0, gap: "48px" }}
        >
          {navLinks.map((link, i) => (
            <li key={i} className="flex items-center gap-1">
              <a
                href={link.href}
                style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: "20px",
                  fontWeight: "500",
                  color: "rgba(200,220,200,0.82)",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                  letterSpacing: "0.02em",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(200,220,200,0.82)")}
              >
                {link.label}
              </a>
              {link.hasDropdown && (
                <svg width="13" height="13" viewBox="0 0 12 12" fill="none" style={{ marginTop: "3px", color: "rgba(180,200,180,0.6)", flexShrink: 0 }}>
                  <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="hidden md:flex items-center"
          style={{ gap: "28px" }}
        >
          <button
            aria-label="Search"
            style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(200,220,200,0.7)", padding: 0, display: "flex", alignItems: "center", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(200,220,200,0.7)")}
          >
            <Search size={22} strokeWidth={1.8} />
          </button>

          <button
            aria-label="Cart"
            className="relative"
            style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(200,220,200,0.7)", padding: 0, display: "flex", alignItems: "center", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(200,220,200,0.7)")}
          >
            <ShoppingBag size={22} strokeWidth={1.8} />
            <span
              className="absolute flex items-center justify-center font-bold"
              style={{ top: "-7px", right: "-8px", width: "17px", height: "17px", background: "#4ade80", borderRadius: "50%", fontSize: "9px", color: "#000", fontFamily: "sans-serif" }}
            >
              2
            </span>
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(200,220,200,0.7)", padding: 0, display: "flex", alignItems: "center", transition: "color 0.2s" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(200,220,200,0.7)")}
          >
            <svg width="26" height="18" viewBox="0 0 26 18" fill="none">
              <rect width="26" height="2.5" rx="1.25" fill="currentColor" />
              <rect y="7.75" width="26" height="2.5" rx="1.25" fill="currentColor" />
              <rect y="15.5" width="26" height="2.5" rx="1.25" fill="currentColor" />
            </svg>
          </button>
        </motion.div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
          style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(210,230,210,0.8)", padding: 0 }}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 md:hidden flex flex-col gap-5 px-8 py-6"
              style={{ background: "rgba(8,16,8,0.97)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            >
              {navLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  style={{ fontFamily: "'Caveat', cursive", fontSize: "22px", fontWeight: "500", color: "rgba(200,220,200,0.85)", textDecoration: "none" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div style={{ display: "flex", gap: "24px", paddingTop: "8px" }}>
                <button aria-label="Search" style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(200,220,200,0.7)", padding: 0 }}>
                  <Search size={20} strokeWidth={1.8} />
                </button>
                <button aria-label="Cart" className="relative" style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(200,220,200,0.7)", padding: 0 }}>
                  <ShoppingBag size={20} strokeWidth={1.8} />
                  <span className="absolute flex items-center justify-center font-bold" style={{ top: "-7px", right: "-8px", width: "17px", height: "17px", background: "#4ade80", borderRadius: "50%", fontSize: "9px", color: "#000" }}>2</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}