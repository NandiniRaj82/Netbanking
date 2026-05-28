"use client";

import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Main navigation"
      style={{
        position: "fixed",
        top: "29px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 50,
        width: "720px",
        height: "55px",
        background: scrolled ? "rgba(34, 39, 39, 0.94)" : "#252A2A",
        backdropFilter: "blur(12px)",
        borderRadius: "14px",
        transition: "all .3s ease",
      }}
    >
      <div
        style={{
          height: "100%",
          padding: "0 12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "28px",
        }}
      >
        <a
          href="/"
          style={{
            fontFamily: "Archivo, sans-serif",
            fontWeight: 500,
            fontSize: "28px",
            color: "#E9F4F9",
            textDecoration: "none",
            lineHeight: 1,
          }}
        >
          N7
        </a>

        <div
          className="hidden md:flex"
          style={{
            alignItems: "center",
            gap: "28px",
            marginLeft: "auto",
          }}
        >
          {[
            { label: "SOLUTIONS", dropdown: true },
            { label: "RESOURCES", dropdown: true },
            { label: "ABOUT US", dropdown: false },
          ].map(({ label, dropdown }) => (
            <a
              key={label}
              href={`#${label.toLowerCase().replace(" ", "-")}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                fontFamily: "'Chivo Mono', monospace",
                fontSize: "12px",
                fontWeight: 400,
                color: "#E9F4F9",
                textDecoration: "none",
                whiteSpace: "nowrap",
                textTransform: "uppercase",
              }}
            >
              {label}
              {dropdown && (
                <svg
                  width="12"
                  height="7"
                  viewBox="0 0 12 7"
                  fill="none"
                >
                  <path
                    d="M1 1L6 6L11 1"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </a>
          ))}
        </div>

        <a
          href="#demo"
          className="hidden md:inline-flex"
          style={{
            width: "160px",
            height: "35px",
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #E9F4F9",
            borderRadius: "7px",
            fontFamily: "'Chivo Mono', monospace",
            fontSize: "12px",
            color: "#E9F4F9",
            textDecoration: "none",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            flexShrink: 0,
          }}
        >
          REQUEST DEMO
        </a>

        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            display: "flex",
            flexDirection: "column",
            gap: "5px",
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                width: "24px",
                height: "2px",
                background: "#E9F4F9",
                borderRadius: "2px",
              }}
            />
          ))}
        </button>
      </div>

      {mobileOpen && (
        <div
          className="md:hidden"
          style={{
            marginTop: "10px",
            background: "#252A2A",
            borderRadius: "12px",
            padding: "14px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          {["SOLUTIONS", "RESOURCES", "ABOUT US"].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase().replace(" ", "-")}`}
              onClick={() => setMobileOpen(false)}
              style={{
                fontFamily: "'Chivo Mono', monospace",
                fontSize: "12px",
                color: "#E9F4F9",
                textDecoration: "none",
              }}
            >
              {label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}