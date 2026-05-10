/* eslint-disable react/no-unescaped-entities */
"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#080f08",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        paddingTop: "80px",
        paddingBottom: "48px",
        paddingLeft: "clamp(16px, 5vw, 80px)",
        paddingRight: "clamp(16px, 5vw, 80px)",
      }}
    >
      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 48px;
          margin-bottom: 60px;
          align-items: start;
        }
        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 2fr 1.2fr 1.8fr;
            gap: 60px;
          }
        }
        .footer-email-input::placeholder {
          color: rgba(255,255,255,0.35);
        }
      `}</style>

      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div className="footer-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <Image src="/FloraVision.png" alt="FloraVision" width={60} height={60} style={{ objectFit: "contain" }} />
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(1.4rem, 3vw, 1.8rem)",
                  color: "#fff",
                  letterSpacing: "-0.01em",
                }}
              >
                FloraVision.
              </span>
            </div>

            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "clamp(0.875rem, 2vw, 1rem)",
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.7,
                maxWidth: "380px",
                margin: 0,
              }}
            >
              "From lush indoor greens to vibrant outdoor blooms, our plants are crafted to
              thrive and elevate your living environment."
            </p>
          </div>

          <div>
            <h4
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700,
                fontSize: "1.15rem",
                color: "#fff",
                margin: "0 0 28px 0",
              }}
            >
              Quick Link's
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "18px" }}>
              {["Home", "Type's Of plant's", "Contact", "Privacy"].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "1rem",
                      color: "rgba(255,255,255,0.6)",
                      textDecoration: "underline",
                      textUnderlineOffset: "4px",
                      textDecorationColor: "rgba(255,255,255,0.3)",
                      transition: "color 0.2s ease",
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700,
                fontSize: "1.15rem",
                color: "#fff",
                margin: "0 0 28px 0",
              }}
            >
              For Every Update.
            </h4>

            <div
              style={{
                display: "flex",
                border: "1.5px solid rgba(255,255,255,0.3)",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <input
                type="email"
                placeholder="Enter Email"
                className="footer-email-input"
                style={{
                  flex: 1,
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  padding: "16px 18px",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.95rem",
                  color: "#fff",
                  minWidth: 0,
                }}
              />
              <button
                style={{
                  background: "transparent",
                  border: "none",
                  borderLeft: "1.5px solid rgba(255,255,255,0.3)",
                  padding: "16px 20px",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                  letterSpacing: "0.08em",
                  color: "#fff",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "background 0.2s ease",
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.08)")}
                onMouseLeave={e => ((e.currentTarget as HTMLButtonElement).style.background = "transparent")}
              >
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "32px",
            borderTop: "1px solid rgba(255,255,255,0.07)",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            {["FB", "TW", "LI"].map((s) => (
              <a
                key={s}
                href="#"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: "1rem",
                  color: "rgba(255,255,255,0.55)",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "#fff")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
              >
                {s}
              </a>
            ))}
          </div>

          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.9rem",
              color: "rgba(255,255,255,0.4)",
              margin: 0,
            }}
          >
            FloraVision © all right reserve
          </p>
        </div>
      </div>
    </footer>
  );
}