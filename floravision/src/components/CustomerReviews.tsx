"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { customerReviews } from "./data/plants";

const avatarStyles: Record<string, { bg: string }> = {
  SR: { bg: "linear-gradient(145deg, #8b4513 0%, #cd853f 40%, #6b3410 100%)" },
  LR: { bg: "linear-gradient(145deg, #2d3748 0%, #718096 40%, #1a202c 100%)" },
  CH: { bg: "linear-gradient(145deg, #702459 0%, #ed64a6 40%, #521b41 100%)" },
};

export default function CustomerReviews() {
  return (
    
    <section
      style={{
        background: "#0a130a",
        paddingTop: "90px",
        paddingBottom: "110px",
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
          style={{ textAlign: "center", marginBottom: "90px" }}
        >

          <h2
            className="section-title-bracket"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(1.6rem, 3.5vw, 2.6rem)",
              fontWeight: 600,
            }}
          >
            Customer Review
          </h2>

        </motion.div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "40px",
          }}
        >
          
          {customerReviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: index * 0.12, ease: "easeOut" }}
              style={{
                background: "#111c11",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "28px",
                padding: "36px 32px",
                display: "flex",
                flexDirection: "column",
                minHeight: "360px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "20px", marginBottom: "32px" }}>
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "50%",
                    background: avatarStyles[review.avatar]?.bg || "#374151",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.9)",
                    letterSpacing: "0.05em",
                    fontFamily: "'DM Sans', sans-serif",
                    border: "2px solid rgba(255,255,255,0.1)",
                  }}
                >
                  {review.avatar}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <h3
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 700,
                      fontSize: "clamp(1.2rem, 2.5vw, 1.5rem)",
                      color: "#f0f0f0",
                      lineHeight: 1.1,
                      margin: 0,
                    }}
                  >
                    {review.name}
                  </h3>

                  <div style={{ display: "flex", gap: "3px", alignItems: "center" }}>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        fill={i < 4 ? "#d4a017" : "transparent"}
                        color={i < 4 ? "#d4a017" : "rgba(212,160,23,0.4)"}
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.95rem",
                  color: "rgba(220,235,220,0.65)",
                  lineHeight: 1.75,
                  margin: 0,
                  flexGrow: 1,
                }}
              >
                {review.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}