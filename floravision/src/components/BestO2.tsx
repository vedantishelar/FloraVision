"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { o2Plants } from "./data/plants";

export default function BestO2() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? o2Plants.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === o2Plants.length - 1 ? 0 : c + 1));

  const plant = o2Plants[current];

  return (

    <section
      style={{
        background: "#0a130a",
        paddingTop: "80px",
        paddingBottom: "100px",
        paddingLeft: "clamp(16px, 5vw, 80px)",
        paddingRight: "clamp(16px, 5vw, 80px)",
      }}
    >

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{ textAlign: "center", marginBottom: "80px" }}
      >

        <h2
          className="section-title-bracket"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)",
            fontWeight: 600,
          }}
        >
          Our Best o2
        </h2>

      </motion.div>

      <AnimatePresence mode="wait">

        <motion.div
          key={current}
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -60 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          style={{
            background: "#111c11",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "32px",
            display: "flex",
            flexDirection: "column",
            overflow: "visible",
            position: "relative",
          }}
        >

          <style>{`
            @media (min-width: 768px) {
              .besto2-card { flex-direction: row !important; align-items: flex-end !important; min-height: 480px !important; }
              .besto2-image-wrap { width: clamp(300px, 42%, 580px) !important; height: 560px !important; align-self: flex-end !important; }
              .besto2-image-inner { bottom: 0 !important; left: clamp(20px, 4%, 48px) !important; width: 90% !important; height: 110% !important; top: auto !important; transform: none !important; left: clamp(20px, 4%, 48px) !important; }
              .besto2-text { padding: 56px 56px 56px 32px !important; }
            }
          `}</style>

          <div
            className="besto2-card"
            style={{ display: "flex", flexDirection: "column", overflow: "visible" }}
          >

            <div
              className="besto2-image-wrap"
              style={{
                position: "relative",
                flexShrink: 0,
                width: "100%",
                height: "280px",
                overflow: "visible",
              }}
            >

              <div
                className="besto2-image-inner"
                style={{
                  position: "absolute",
                  top: "-40px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "80%",
                  height: "120%",
                }}
              >

                <Image
                  src={plant.image}
                  alt={plant.title}
                  fill
                  style={{ objectFit: "contain", objectPosition: "bottom" }}
                  sizes="580px"
                  priority
                />

              </div>

            </div>

            <div
              className="besto2-text"
              style={{
                flex: 1,
                padding: "clamp(24px, 5vw, 48px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >

              <h3
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(1.2rem, 2.5vw, 1.9rem)",
                  color: "#f0f0f0",
                  lineHeight: 1.3,
                  marginBottom: "28px",
                  maxWidth: "520px",
                }}
              >
                {plant.title}
              </h3>

              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
                  color: "rgba(220,235,220,0.7)",
                  lineHeight: 1.75,
                  marginBottom: "20px",
                  maxWidth: "520px",
                }}
              >
                {plant.description1}
              </p>

              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "clamp(0.875rem, 1.5vw, 1rem)",
                  color: "rgba(220,235,220,0.7)",
                  lineHeight: 1.75,
                  marginBottom: "44px",
                  maxWidth: "520px",
                }}
              >
                {plant.description2}
              </p>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", maxWidth: "520px", flexWrap: "wrap", gap: "16px" }}>
                
                <button
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "1rem",
                    fontWeight: 500,
                    color: "#f0f0f0",
                    background: "transparent",
                    border: "1.5px solid rgba(255,255,255,0.35)",
                    borderRadius: "12px",
                    padding: "14px 48px",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    letterSpacing: "0.01em",
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.06)"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.6)"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "transparent"; (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.35)"; }}
                >
                  Explore
                </button>

                <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
                  
                  <button
                    onClick={prev}
                    aria-label="Previous"
                    style={{ width: "40px", height: "40px", borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.25)", background: "transparent", color: "rgba(220,235,220,0.7)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s ease", flexShrink: 0 }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.6)"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.25)"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(220,235,220,0.7)"; }}
                  >
                    <ChevronLeft size={18} strokeWidth={1.5} />
                  </button>

                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", fontWeight: 500, color: "rgba(220,235,220,0.8)", letterSpacing: "0.04em", minWidth: "48px", textAlign: "center" }}>
                    {String(current + 1).padStart(2, "0")}/{String(o2Plants.length).padStart(2, "0")}
                  </span>

                  <button
                    onClick={next}
                    aria-label="Next"
                    style={{ width: "40px", height: "40px", borderRadius: "50%", border: "1.5px solid rgba(255,255,255,0.25)", background: "transparent", color: "rgba(220,235,220,0.7)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s ease", flexShrink: 0 }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.6)"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.25)"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(220,235,220,0.7)"; }}
                  >
                    <ChevronRight size={18} strokeWidth={1.5} />
                  </button>

                </div>

              </div>

            </div>

          </div>

        </motion.div>
        
      </AnimatePresence>

      <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginTop: "36px" }}>
        {o2Plants.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
            style={{
              width: i === current ? "28px" : "10px",
              height: "10px",
              borderRadius: "5px",
              background: i === current ? "rgba(220,235,220,0.85)" : "rgba(220,235,220,0.25)",
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s ease",
              padding: 0,
            }}
          />
        ))}
      </div>
    </section>
  );
}