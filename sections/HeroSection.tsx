"use client";

import Image from "next/image";
import Button from "@/components/ui/Button";

/* ─── Trusted-by brand data ─────────────────────────────────── */
const trustedBy = [
  { name: "SHELLS", logo: "/shellsImage.png" },
  { name: "SmartFinder", logo: "/smartFinder.png" },
  { name: "Zoomerr", logo: "/zomerrImage.png" },
  { name: "ArtVenue", logo: "/artVenueImage.png" },
  { name: "kontrastr", logo: "/kontastrImage.png" },
  { name: "WAVESMARATHON", logo: "/wavesMarathonImage.png" },
];

/* ─── Right-side composite mockup ──────────────────────────────
  Figma specs (inside a 562 × 301px frame, left: 818px, top: calc(50% − 150.5px)):
    • Person photo:   left 87px, w 362px, h 301px, radius 31px
    • Profile card:   left 353px, top calc(50%−177/2−39px), w 208px, h 177px
    • Activity card:  left −28px, top 150px, w 254px, h 117px
  ─────────────────────────────────────────────────────────────*/
function HeroMockup() {
  return (
    <div
      className="relative select-none"
      style={{ width: "562px", height: "301px" }}
    >
      {/* Person image */}
      <div
        className="absolute overflow-hidden shadow-2xl"
        style={{
          left: "87px",
          top: 0,
          width: "362px",
          height: "301px",
          borderRadius: "31px",
        }}
      >
        <Image
          src="/navbarProfile.jpg"
          alt="Banking customer using smartphone"
          fill
          className="object-cover object-[50%_15%]"
          priority
        />
      </div>

      {/* Balance card */}
      <Image
        src="/heroSectionImage.png"
        alt="Balance card"
        width={235}
        height={205}
        className="absolute"
        style={{
          left: "353px",
          top: "20px",
          width: "228px",
          height: "205px",
          objectFit: "contain",
          background: "transparent",
          isolation: "isolate",
        }}
      />

      {/* Recent activity card */}
      <Image
        src="/navbarRecentActivityImage.png"
        alt="Recent activity"
        width={254}
        height={117}
        className="absolute z-30"
        style={{
          left: "-28px",
          top: "150px",
          width: "254px",
          height: "117px",
          borderRadius: "12px",
          boxShadow: "0 0 27.5px 8.9px rgba(0,0,0,0.25)",
        }}
      />
    </div>
  );
}

/* ─── Hero Section ──────────────────────────────────────────────
  Figma: Desktop-1 → width 1440, height 811 (= 100vh)
  Content block: left 80px, top 212px, height 319px
  Trusted-by:    left 80px, top 655px
  Mockup frame:  left 818px, top calc(50%−150px) → vertically centered
  ─────────────────────────────────────────────────────────────*/
export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative bg-n7-black overflow-hidden"
      style={{ height: "100svh", minHeight: "700px" }}
    >
      {/* Background glow – Figma Ellipse 1 */}
      <div
        aria-hidden
        className="absolute pointer-events-none rounded-full"
        style={{
          width: "399px",
          height: "399px",
          right: "8%",
          top: "20%",
          background: "linear-gradient(103.43deg,#00B4FD -1.02%,#003ACE 83.53%)",
          opacity: 0.5,
          filter: "blur(80px)",
        }}
      />

      {/*
        * Inner layout uses flex-col so we can pin:
        *   – A fixed top spacer  →  pushes content to ~212px from section top
        *   – A flex-1 spacer     →  pushes trusted-by to the bottom
        *
        * On mobile we collapse to a normal scrollable column.
        */}
      <div
        className="relative h-full flex flex-col w-full section-padding"
        style={{ maxWidth: "1440px", margin: "0 auto" }}
      >
        {/* ── Top spacer: navbar 64px + whitespace 148px = 212px ── */}
        <div className="flex-none hidden lg:block" style={{ height: "212px" }} />
        {/* Mobile top spacer */}
        <div className="flex-none lg:hidden" style={{ height: "100px" }} />

        {/* ── Main row: left content + right mockup ─────────────── */}
        <div className="flex items-start gap-8 lg:gap-4 relative">

          {/* LEFT: heading + sub-copy + buttons */}
          <div
            className="flex flex-col flex-shrink-0"
            style={{ gap: "52px", width: "607px", maxWidth: "100%" }}
          >
            {/* Frame 4: headline + sub-copy */}
            <div className="flex flex-col" style={{ gap: "16px" }}>
              <h1
                style={{
                  fontFamily: "Archivo, sans-serif",
                  fontWeight: 500,
                  fontSize: "67px",
                  lineHeight: "120%",
                  letterSpacing: "-0.01em",
                  color: "#E9F4F9",
                  margin: 0,
                }}
              >
                The new foundation<br />of modern banking
              </h1>
              <p
                style={{
                  fontFamily: "Archivo, sans-serif",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "130%",
                  color: "rgba(233,244,249,0.8)",
                  maxWidth: "356px",
                  margin: 0,
                }}
              >
                We drive innovation and growth, provide seamless customer
                experience and operational excellence
              </p>
            </div>

            {/* Frame 3: CTA buttons – gap 20px */}
            <div className="flex items-center" style={{ gap: "20px" }}>
              {/* Primary button – 210×49, gradient, radius 10 */}
              <a
                href="#demo"
                id="hero-request-demo"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "210px",
                  height: "49px",
                  background:
                    "linear-gradient(106.53deg,#00B4FD -5.68%,#003ACE 86.98%)",
                  borderRadius: "10px",
                  fontFamily: "'Chivo Mono', monospace",
                  fontSize: "15px",
                  lineHeight: "130%",
                  textTransform: "uppercase",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#FFFFFF";
                  e.currentTarget.style.color = "#003ACE";
                  e.currentTarget.style.transform = "scale(1.02)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background =
                    "linear-gradient(106.53deg,#00B4FD -5.68%,#003ACE 86.98%)";
                  e.currentTarget.style.color = "#FFFFFF";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                REQUEST DEMO
              </a>

              {/* Outline button – 208×49, white border, radius 10 */}
              <a
                href="#contact"
                id="hero-contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "208px",
                  height: "49px",
                  border: "1px solid #E9F4F9",
                  borderRadius: "10px",
                  fontFamily: "'Chivo Mono', monospace",
                  fontSize: "15px",
                  lineHeight: "130%",
                  textTransform: "uppercase",
                  color: "#E9F4F9",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                  flexShrink: 0,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#FFFFFF";
                  e.currentTarget.style.color = "#003ACE";
                  e.currentTarget.style.borderColor = "#FFFFFF";
                  e.currentTarget.style.transform = "scale(1.02)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#E9F4F9";
                  e.currentTarget.style.borderColor = "#E9F4F9";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* RIGHT: mockup – vertically centered against full section height */}
          <div
            className="hidden lg:flex absolute"
            style={{
              left: "818px",
              top: "calc(50% - 150.5px)",
            }}
          >
            <HeroMockup />
          </div>
        </div>

        {/* ── Flex spacer: pushes trusted-by to 655px from section top ── */}
        <div className="flex-1 pb-30" />

        {/* ── Trusted by – Figma: left 80px, top 655px ─────────── */}
        <div
          className="flex-none"
          style={{ paddingBottom: "101px" /* 811 − 655 − 55 = 101 */ }}
        >
          {/* Frame 75: gap 16px between label and logos */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <p
              style={{
                fontFamily: "Archivo, sans-serif",
                fontWeight: 500,
                fontSize: "16px",
                lineHeight: "130%",
                color: "rgba(233,244,249,0.7)",
                textTransform: "capitalize",
                margin: 0,
              }}
            >
              trusted by:
            </p>

            {/* Logo row – Figma gap 18.4px */}
            <div style={{ display: "flex", alignItems: "center", gap: "18.4px", opacity: 0.9, flexWrap: "wrap" }}>
              {trustedBy.map((brand) => (
                <div
                  key={brand.name}
                  style={{ display: "flex", alignItems: "center", gap: "4.6px" }}
                >
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    width={18}
                    height={18}
                    className="object-contain"
                    style={{ width: "18px", height: "18px" }}
                  />
                  <span
                    style={{
                      fontFamily: "Roboto, sans-serif",
                      fontWeight: 700,
                      fontSize: "13.8px",
                      lineHeight: "110%",
                      color: "#586E84",
                    }}
                  >
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile fallback layout (shown below lg) */}
      <style>{`
          @media (max-width: 1023px) {
            #hero-inner { display: none !important; }
            #hero-mobile { display: flex !important; }
          }
        `}</style>
    </section>
  );
}
