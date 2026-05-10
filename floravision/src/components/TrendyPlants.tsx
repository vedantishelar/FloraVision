"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

const trendyItems = [
  {
    id: 1,
    title: "For Your Desks Decorations",
    description: "I recently added a beautiful desk decoration plant to my workspace, and it has made such a positive difference!",
    price: "Rs. 599/-",
    image: "/Plantain Lilies.png",
    imageLeft: true,
  },
  {
    id: 2,
    title: "For Your Desks Decorations",
    description: "The greenery adds a touch of nature and serenity to my desk, making it feel more inviting and calming",
    price: "Rs. 399/-",
    image: "/Trendy plant 2.png",
    imageLeft: false,
  },
];

export default function TrendyPlants() {
  return (
    <section
      style={{
        position: "relative",
        background: "#0a130a",
        overflow: "hidden",
        paddingBottom: "80px",
      }}
    >
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Image src="/Main.jpg" alt="Background" fill style={{ objectFit: "cover", objectPosition: "center center" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(5,12,5,0.72)" }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "64px 0 52px 0" }}
      >
        <h2
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 700,
            fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
            color: "#ffffff",
            letterSpacing: "-0.01em",
          }}
        >
          Our Trendy plants
        </h2>
      </motion.div>

      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          gap: "28px",
          padding: "0 clamp(16px, 4vw, 24px)",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        {trendyItems.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: i * 0.1, ease: "easeOut" }}
            className="trendy-card"
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              minHeight: "auto",
              borderRadius: "32px",
              overflow: "visible",
              background: "rgba(14,22,14,0.62)",
              backdropFilter: "blur(32px)",
              WebkitBackdropFilter: "blur(32px)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 8px 48px rgba(0,0,0,0.35)",
            }}
          >
            <style>{`
              @media (min-width: 768px) {
                .trendy-card {
                  flex-direction: ${item.imageLeft ? "row" : "row-reverse"} !important;
                  min-height: 380px !important;
                  border-radius: 44px !important;
                }
                .trendy-image-wrap-${item.id} {
                  width: 440px !important;
                  height: 420px !important;
                }
                .trendy-image-inner-${item.id} {
                  top: -60px !important;
                  left: ${item.imageLeft ? "-10px" : "auto"} !important;
                  right: ${item.imageLeft ? "auto" : "-10px"} !important;
                  width: 460px !important;
                  height: 460px !important;
                }
                .trendy-text-${item.id} {
                  padding: ${item.imageLeft ? "48px 60px 48px 20px" : "48px 20px 48px 60px"} !important;
                }
              }
            `}</style>

            <div
              className={`trendy-image-wrap-${item.id}`}
              style={{
                position: "relative",
                flexShrink: 0,
                width: "100%",
                height: "260px",
                overflow: "visible",
              }}
            >
              <div
                className={`trendy-image-inner-${item.id}`}
                style={{
                  position: "absolute",
                  top: "-20px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "280px",
                  height: "300px",
                }}
              >
                <Image src={item.image} alt={item.title} fill style={{ objectFit: "contain" }} />
              </div>
            </div>

            <div
              className={`trendy-text-${item.id}`}
              style={{ flex: 1, padding: "24px 24px 36px 24px" }}
            >
              <h3
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(1.3rem, 3vw, 1.65rem)",
                  color: "#ffffff",
                  letterSpacing: "-0.015em",
                  marginBottom: "14px",
                }}
              >
                {item.title}
              </h3>

              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  color: "rgba(188,212,188,0.78)",
                  fontSize: "clamp(0.875rem, 2vw, 1rem)",
                  lineHeight: 1.68,
                  maxWidth: "480px",
                  marginBottom: "18px",
                }}
              >
                {item.description}
              </p>

              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(1.2rem, 3vw, 1.5rem)",
                  color: "#ffffff",
                  marginBottom: "28px",
                  letterSpacing: "-0.01em",
                }}
              >
                {item.price}
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <button
                  style={{
                    background: "transparent",
                    border: "1.5px solid rgba(255,255,255,0.5)",
                    color: "#fff",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "15px",
                    fontWeight: 600,
                    padding: "13px 40px",
                    borderRadius: "12px",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    letterSpacing: "0.01em",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.09)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                >
                  Explore
                </button>

                <button
                  aria-label="Add to cart"
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "12px",
                    border: "1.5px solid rgba(255,255,255,0.45)",
                    background: "transparent",
                    color: "rgba(210,230,210,0.8)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.2s",
                    flexShrink: 0,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.7)"; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.45)"; e.currentTarget.style.color = "rgba(210,230,210,0.8)"; }}
                >
                  <ShoppingBag size={18} strokeWidth={1.8} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}