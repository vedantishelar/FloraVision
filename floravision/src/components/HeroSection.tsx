/* eslint-disable react/no-unescaped-entities */
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play, ChevronRight, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        background: "#0a130a",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Image
          src="/Main.jpg"
          alt="Hero Background"
          fill
          priority
          style={{ objectFit: "cover", objectPosition: "center center" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to right, rgba(5,11,5,0.96) 0%, rgba(5,11,5,0.82) 35%, rgba(5,11,5,0.35) 65%, rgba(5,11,5,0.08) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "180px",
            background: "linear-gradient(to top, #0a130a, transparent)",
          }}
        />
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          minHeight: "100vh",
          alignItems: "stretch",
          flexDirection: "row",
        }}
      >
        <motion.div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "clamp(100px, 15vw, 140px) clamp(20px, 5vw, 56px) 60px clamp(20px, 5vw, 56px)",
          }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <h1
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(2.4rem, 6.5vw, 6.8rem)",
              color: "rgba(205,224,205,0.92)",
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              marginBottom: "20px",
              whiteSpace: "nowrap",
            }}
          >
            Earth's Exhale
          </h1>

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              color: "rgba(178,204,178,0.76)",
              fontSize: "clamp(0.85rem, 2vw, 1rem)",
              lineHeight: 1.72,
              maxWidth: "490px",
              marginBottom: "36px",
            }}
          >
            "Earth Exhale" symbolizes the purity and vitality of the Earth's natural
            environment and its essential role in sustaining life.
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "52px", flexWrap: "wrap" }}>
            <button
              style={{
                background: "transparent",
                border: "1.5px solid rgba(255,255,255,0.5)",
                color: "#fff",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "15px",
                fontWeight: 500,
                padding: "12px 44px",
                borderRadius: "10px",
                cursor: "pointer",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.09)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              Buy Now
            </button>

            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                background: "transparent",
                border: "none",
                color: "rgba(205,224,205,0.88)",
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "15px",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <div
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "1.5px solid rgba(255,255,255,0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Play size={11} fill="white" color="white" style={{ marginLeft: "2px" }} />
              </div>
              Live Demo...
            </button>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "14px",
              padding: "16px 18px",
              borderRadius: "18px",
              background: "rgba(8,15,8,0.78)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.08)",
              maxWidth: "340px",
            }}
          >
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "50%",
                flexShrink: 0,
                background: "linear-gradient(135deg, #c97c45, #7a3a10)",
                border: "2px solid rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "13px",
                fontWeight: 700,
                color: "#fff",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              RH
            </div>
            <div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "13px", color: "#fff", marginBottom: "4px" }}>
                Ronnie Hamill
              </p>
              <div style={{ display: "flex", gap: "2px", marginBottom: "7px" }}>
                {[...Array(4)].map((_, i) => (
                  <Star key={i} size={11} fill="#facc15" color="#facc15" />
                ))}
                <Star size={11} fill="rgba(250,204,21,0.25)" color="rgba(250,204,21,0.25)" />
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(186,210,186,0.8)", fontSize: "12px", lineHeight: 1.65 }}>
                I can't express how thrilled I am with my new natural plants! They bring such
                a fresh and vibrant energy to my home.
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hidden md:flex"
          style={{
            width: "clamp(280px, 30vw, 400px)",
            flexShrink: 0,
            alignItems: "flex-start",
            justifyContent: "stretch",
          }}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            style={{
              width: "100%",
              minHeight: "100vh",
              background: "rgba(11,18,11,0.82)",
              backdropFilter: "blur(28px)",
              WebkitBackdropFilter: "blur(28px)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderTop: "none",
              borderRight: "none",
              borderRadius: "0 0 0 32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              paddingBottom: "48px",
              overflow: "visible",
            }}
          >
            <div style={{ position: "relative", width: "100%", height: "340px", overflow: "visible", marginBottom: "8px" }}>
              <Image
                src="/Aglaonema plant.png"
                alt="Aglaonema plant"
                fill
                style={{ objectFit: "contain", objectPosition: "center center" }}
              />
            </div>

            <div style={{ padding: "0 32px" }}>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: "rgba(175,198,175,0.5)",
                  fontSize: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "0.14em",
                  marginBottom: "6px",
                }}
              >
                Indoor Plant
              </p>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#fff", fontWeight: 700, fontSize: "1.55rem", letterSpacing: "-0.015em" }}>
                  Aglaonema&nbsp;plant
                </p>
                <ChevronRight size={22} color="rgba(200,220,200,0.45)" />
              </div>

              <button
                style={{
                  width: "100%",
                  background: "rgba(18,28,18,0.85)",
                  border: "1.5px solid rgba(255,255,255,0.14)",
                  color: "#fff",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "15px",
                  fontWeight: 600,
                  padding: "14px",
                  borderRadius: "12px",
                  cursor: "pointer",
                  marginBottom: "22px",
                  transition: "all 0.2s",
                  letterSpacing: "0.01em",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(38,58,38,0.85)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(18,28,18,0.85)")}
              >
                Buy Now
              </button>

              <div style={{ display: "flex", justifyContent: "center", gap: "7px" }}>
                <div style={{ width: "26px", height: "5px", borderRadius: "3px", background: "rgba(255,255,255,0.75)" }} />
                <div style={{ width: "8px", height: "5px", borderRadius: "3px", background: "rgba(255,255,255,0.2)" }} />
                <div style={{ width: "8px", height: "5px", borderRadius: "3px", background: "rgba(255,255,255,0.2)" }} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}