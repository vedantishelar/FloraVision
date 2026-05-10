"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";
import { topSellingPlants, Plant } from "./data/plants";

function PlantCard({ plant, index }: { plant: Plant; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ position: "relative", paddingTop: "120px" }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 2,
          pointerEvents: "none",
        }}
      >
        <div style={{ width: "280px", height: "280px", position: "relative" }}>
          <Image
            src={plant.image}
            alt={plant.name}
            fill
            style={{ objectFit: "contain", objectPosition: "bottom" }}
            sizes="280px"
          />
        </div>
      </div>

      <div
        style={{
          background: "#111c11",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "28px",
          paddingTop: "180px",
          paddingLeft: "28px",
          paddingRight: "28px",
          paddingBottom: "28px",
          display: "flex",
          flexDirection: "column",
          minHeight: "420px",
        }}
      >
        <h3
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 400,
            fontSize: "1.6rem",
            color: "#f0f0f0",
            lineHeight: 1.2,
            marginBottom: "12px",
          }}
        >
          {plant.name}
        </h3>

        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.9rem",
            color: "rgba(240,240,240,0.5)",
            lineHeight: 1.65,
            flexGrow: 1,
            marginBottom: "28px",
          }}
        >
          {plant.description}
        </p>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 400,
              fontSize: "1.6rem",
              color: "#f0f0f0",
              letterSpacing: "-0.01em",
            }}
          >
            {plant.price}
          </span>

          <button
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "13px",
              border: "1.5px solid rgba(255,255,255,0.18)",
              background: "transparent",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              color: "rgba(240,240,240,0.7)",
              flexShrink: 0,
              transition: "all 0.2s ease",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.4)"; (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.18)"; (e.currentTarget as HTMLButtonElement).style.color = "rgba(240,240,240,0.7)"; }}
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function TopSellingPlants() {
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
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: "center", marginBottom: "100px" }}
        >
          <h2
            className="section-title-bracket"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(1.4rem, 3vw, 2.2rem)",
              fontWeight: 600,
            }}
          >
            Our Top Selling Plants
          </h2>
        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "28px",
          }}
        >
          {topSellingPlants.map((plant, index) => (
            <PlantCard key={plant.id} plant={plant} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}