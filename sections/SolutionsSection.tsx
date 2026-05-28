"use client";

import { solutions } from "@/data/solutions";

/* ─── Exact Figma SVG icons – 47×49px ──────────────────────── */
const ICONS: Record<string, React.ReactNode> = {
  cb7: (
    <svg width="47" height="49" viewBox="0 0 47 49" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M27.5303 25.6814C30.967 27.7839 33.1898 31.4738 33.334 35.5974L33.3408 36.0417C33.4328 42.6128 27.7455 48.3226 21.0918 48.1619L21.085 48.1609C16.6567 48.1082 12.7881 45.7249 10.6816 42.0505C19.9757 43.3891 28.5976 34.9498 27.5303 25.6814ZM6.39551 16.6453C4.97566 24.4949 10.5037 32.5543 18.3955 33.9216L18.4385 33.9294H18.4463C19.7495 34.1745 21.1514 34.2416 22.5039 34.1267C18.4878 40.0733 9.03227 41.0589 3.99805 35.7175L3.98633 35.7048L3.97363 35.6941L3.70703 35.4373C1.00296 32.7472 0.0587785 28.817 0.685547 25.114C1.27712 21.6191 3.25787 18.3893 6.39551 16.6453ZM27.2754 15.2634C31.1006 14.5683 35.2042 15.5742 37.9961 18.5427L38.0195 18.5662C40.8339 21.1891 41.8942 25.0958 41.3721 28.8113C40.894 32.2125 39.0967 35.3956 36.1816 37.2419C36.5292 32.9974 35.0015 28.729 32.1416 25.738C28.8369 22.1442 23.6374 20.4078 18.8174 21.2009C20.5331 17.9686 23.76 15.9023 27.2754 15.2634ZM9.08398 19.1707C9.05868 7.25403 24.6205 2.73305 31.1387 12.1873C21.6239 10.9218 12.9943 19.8908 14.5449 29.3015C11.3005 27.1606 9.22842 23.5805 9.09082 19.5945L9.08398 19.1707Z" stroke="url(#cb7_g)" />
      <defs>
        <linearGradient id="cb7_g" x1="10.0491" y1="-37.7615" x2="56.4399" y2="-24.0172" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" /><stop offset="1" stopColor="#8B8B8B" />
        </linearGradient>
      </defs>
    </svg>
  ),
  digital: (
    <svg width="47" height="49" viewBox="0 0 47 49" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.25488 11.6755C5.12118 10.4559 7.60622 10.4352 9.49902 11.5984L9.68066 11.7146C11.6067 13.0023 12.4887 15.0795 12.3438 17.1003C12.2151 18.8797 12.7452 20.6737 14.041 21.9695L14.7412 22.6697C17.057 24.9853 20.8103 24.9854 23.126 22.6697L23.8301 21.9656C24.9964 20.7992 25.6188 19.2017 25.5557 17.5632L25.5342 17.2351C25.3726 15.5375 25.9384 13.7881 27.2363 12.4919C29.8428 9.88367 34.2777 10.2143 36.4258 13.491C37.6863 15.4135 37.6724 17.9988 36.3965 19.9138C35.1085 21.8459 33.0272 22.7316 31.0049 22.5847C29.2274 22.4561 27.4334 22.9862 26.1377 24.282L25.4375 24.9822C23.1222 27.2978 23.1222 31.0503 25.4375 33.366L26.1377 34.0671C27.3527 35.2821 29.0072 35.8231 30.6738 35.78L31.0068 35.7634C32.999 35.6186 35.0453 36.4767 36.3369 38.3474L36.3916 38.4285C37.671 40.3412 37.6869 42.9274 36.4297 44.8542C34.2855 48.1377 29.8448 48.4706 27.2344 45.8601H27.2354C25.9385 44.5615 25.3707 42.814 25.5322 41.1169C25.6977 39.3653 25.0722 37.6306 23.8281 36.3865L23.124 35.6824C20.8084 33.3667 17.055 33.3669 14.7393 35.6824L14.0352 36.3865C12.791 37.6306 12.1656 39.3652 12.3311 41.1169C12.4926 42.8143 11.9262 44.5618 10.6279 45.8601C8.01766 48.4722 3.57694 48.138 1.43262 44.8542C0.173783 42.9278 0.192088 40.3415 1.47168 38.4285L1.4707 38.4275C2.76082 36.5011 4.83752 35.6186 6.85742 35.7654C8.6367 35.894 10.4308 35.3648 11.7266 34.0691L12.4268 33.3679C14.67 31.1244 14.7401 27.5324 12.6367 25.2048L12.4268 24.9841L11.7227 24.2781L11.4834 24.0515C10.3428 23.0312 8.8495 22.4926 7.32031 22.5515L6.99219 22.574C5.29676 22.7355 3.54732 22.1691 2.24902 20.8708C-0.279898 18.3419 -0.0464292 14.0958 2.95605 11.8835L3.25488 11.6755Z" stroke="url(#dig_g)" />
      <defs>
        <linearGradient id="dig_g" x1="9.0592" y1="-29.6748" x2="50.868" y2="-17.2656" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" /><stop offset="1" stopColor="#8B8B8B" />
        </linearGradient>
      </defs>
    </svg>
  ),
  open: (
    <svg width="47" height="49" viewBox="0 0 47 49" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M3.25488 11.6755C5.12118 10.4559 7.60622 10.4352 9.49902 11.5984L9.68066 11.7146C11.6067 13.0023 12.4887 15.0795 12.3438 17.1003C12.2151 18.8797 12.7452 20.6737 14.041 21.9695L14.7412 22.6697C17.057 24.9853 20.8103 24.9854 23.126 22.6697L23.8301 21.9656C24.9964 20.7992 25.6188 19.2017 25.5557 17.5632L25.5342 17.2351C25.3726 15.5375 25.9384 13.7881 27.2363 12.4919C29.8428 9.88367 34.2777 10.2143 36.4258 13.491C37.6863 15.4135 37.6724 17.9988 36.3965 19.9138C35.1085 21.8459 33.0272 22.7316 31.0049 22.5847C29.2274 22.4561 27.4334 22.9862 26.1377 24.282L25.4375 24.9822C23.1222 27.2978 23.1222 31.0503 25.4375 33.366L26.1377 34.0671C27.3527 35.2821 29.0072 35.8231 30.6738 35.78L31.0068 35.7634C32.999 35.6186 35.0453 36.4767 36.3369 38.3474L36.3916 38.4285C37.671 40.3412 37.6869 42.9274 36.4297 44.8542C34.2855 48.1377 29.8448 48.4706 27.2344 45.8601H27.2354C25.9385 44.5615 25.3707 42.814 25.5322 41.1169C25.6977 39.3653 25.0722 37.6306 23.8281 36.3865L23.124 35.6824C20.8084 33.3667 17.055 33.3669 14.7393 35.6824L14.0352 36.3865C12.791 37.6306 12.1656 39.3652 12.3311 41.1169C12.4926 42.8143 11.9262 44.5618 10.6279 45.8601C8.01766 48.4722 3.57694 48.138 1.43262 44.8542C0.173783 42.9278 0.192088 40.3415 1.47168 38.4285L1.4707 38.4275C2.76082 36.5011 4.83752 35.6186 6.85742 35.7654C8.6367 35.894 10.4308 35.3648 11.7266 34.0691L12.4268 33.3679C14.67 31.1244 14.7401 27.5324 12.6367 25.2048L12.4268 24.9841L11.7227 24.2781L11.4834 24.0515C10.3428 23.0312 8.8495 22.4926 7.32031 22.5515L6.99219 22.574C5.29676 22.7355 3.54732 22.1691 2.24902 20.8708C-0.279898 18.3419 -0.0464292 14.0958 2.95605 11.8835L3.25488 11.6755Z" stroke="url(#open_g)" />
      <defs>
        <linearGradient id="open_g" x1="9.0592" y1="-29.6748" x2="50.868" y2="-17.2656" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" /><stop offset="1" stopColor="#8B8B8B" />
        </linearGradient>
      </defs>
    </svg>
  ),
  loan: (
    <svg width="47" height="49" viewBox="0 0 47 49" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.9908 10.7429C17.8601 15.5046 15.8685 19.8273 12.7272 22.9656L12.7262 22.9666C9.58799 26.1096 5.26518 28.0996 0.501587 28.2302V23.0662C3.8539 22.9373 6.85355 21.5352 9.07581 19.3181L9.07678 19.3171C11.2937 17.0951 12.6973 14.0955 12.8248 10.7429H17.9908Z" stroke="url(#loan_g1)" />
      <path d="M25.9342 10.7429C26.063 14.0953 27.4651 17.0949 29.6822 19.3171V19.3181C31.9028 21.5353 34.9047 22.9387 38.2574 23.0662V28.2302C33.4939 28.1011 29.1712 26.1097 26.0328 22.9666L26.0318 22.9656C22.8906 19.8291 20.8998 15.505 20.7691 10.7429H25.9342Z" stroke="url(#loan_g2)" />
      <path d="M38.2591 36.176C35.1263 36.2964 32.3013 37.529 30.1311 39.4993L29.6839 39.925C27.4667 42.1457 26.0632 45.1475 25.9358 48.5002H20.7708C20.8999 43.7368 22.892 39.414 26.0335 36.2756L26.0345 36.2747C29.1727 33.1333 33.4969 31.1425 38.2591 31.012V36.176Z" stroke="url(#loan_g3)" />
      <path d="M0.501953 31.012C5.2646 31.1416 9.58669 33.1336 12.7246 36.2747L12.7256 36.2756C15.8685 39.4139 17.8587 43.7367 17.9893 48.5002H12.8242C12.6954 45.1478 11.2943 42.1474 9.07715 39.925H9.07617C6.85564 37.7079 3.85451 36.3036 0.501953 36.176V31.012Z" stroke="url(#loan_g4)" />
      <defs>
        <linearGradient id="loan_g1" x1="4.42716" y1="-9.26028" x2="24.8519" y2="-3.19889" gradientUnits="userSpaceOnUse"><stop stopColor="white" /><stop offset="1" stopColor="#8B8B8B" /></linearGradient>
        <linearGradient id="loan_g2" x1="24.6875" y1="-9.26028" x2="45.1106" y2="-3.19993" gradientUnits="userSpaceOnUse"><stop stopColor="white" /><stop offset="1" stopColor="#8B8B8B" /></linearGradient>
        <linearGradient id="loan_g3" x1="24.6891" y1="11.0019" x2="45.1123" y2="17.0623" gradientUnits="userSpaceOnUse"><stop stopColor="white" /><stop offset="1" stopColor="#8B8B8B" /></linearGradient>
        <linearGradient id="loan_g4" x1="4.42558" y1="11.0019" x2="24.8503" y2="17.0633" gradientUnits="userSpaceOnUse"><stop stopColor="white" /><stop offset="1" stopColor="#8B8B8B" /></linearGradient>
      </defs>
    </svg>
  ),
  management: (
    <svg width="47" height="49" viewBox="0 0 47 49" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19.3779 35.6545H19.3789C21.955 35.6511 24.5573 36.6457 26.5225 38.6125V38.6135L32.2363 44.3274L28.4238 48.1389L22.71 42.425L22.5322 42.2571C21.6317 41.4436 20.5172 41.0479 19.3799 41.0442H19.377C18.2377 41.0479 17.124 41.4435 16.2236 42.2571L16.0469 42.425L10.332 48.1389L6.51953 44.3274L12.2344 38.6135V38.6125C14.1995 36.6459 16.8037 35.6511 19.3779 35.6545ZM10.2334 22.3264C12.2001 24.2914 13.1957 26.8948 13.1924 29.469V29.4709C13.1955 31.8843 12.3209 34.3221 10.5908 36.2366L10.2334 36.6125L4.51953 42.3264L0.707031 38.5139L6.42188 32.7991C7.34692 31.87 7.79678 30.683 7.80078 29.47V29.467C7.79678 28.254 7.34701 27.0661 6.42188 26.137H6.4209L0.707031 20.4231L4.51855 16.6116L10.2334 22.3264ZM38.0508 20.4211L32.3369 26.137C31.4113 27.0646 30.962 28.2524 30.958 29.467V29.47C30.962 30.6829 31.411 31.87 32.3359 32.7991L38.0508 38.5139L34.2412 42.3245L28.5264 36.6106L28.1689 36.2346C26.4392 34.3215 25.5642 31.8824 25.5674 29.469V29.468C25.564 26.8937 26.5596 24.2896 28.5264 22.3245L34.2402 16.6106L38.0508 20.4211ZM32.2363 14.6086L26.5225 20.3235C24.5573 22.2903 21.955 23.2859 19.3789 23.2825H19.3779C16.9645 23.2857 14.525 22.4108 12.6104 20.6809L12.2344 20.3235L6.51953 14.6086L10.3311 10.7971L16.0449 16.511V16.512C16.9737 17.4367 18.1614 17.8878 19.375 17.8918H19.3779C20.5911 17.8878 21.7788 17.4391 22.708 16.512V16.511L28.4229 10.7952L32.2363 14.6086Z" stroke="url(#mgmt_g)" />
      <defs>
        <linearGradient id="mgmt_g" x1="9.27389" y1="-30.7793" x2="52.0744" y2="-18.0776" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" /><stop offset="1" stopColor="#8B8B8B" />
        </linearGradient>
      </defs>
    </svg>
  ),
};

interface Solution {
  id: string;
  icon: string;
  tag: string;
  title: string;
  description: string;
  href: string;
}

/* ─── Learn More arrow component ────────────────────────────── */
function LearnMoreArrow() {
  return (
    /* Arrow pointing right → matching Figma "LEARN MORE →" */
    <svg
      width="14"
      height="15"
      viewBox="0 0 14 15"
      fill="none"
    >
      <path
        d="M1 7.5H13M7 1.5L13 7.5L7 13.5"
        stroke="#00B4FD"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ─── Individual solution card ──────────────────────────────────
   Figma Frame 27/28/29/30/32:
   - flex col, gap: 26px
   - icon row: flex row, justify-content: space-between, align-items: flex-end
   - icon: 47×49
   - tag: Chivo Mono 14px, uppercase, opacity 0.6
   - text block (Frame 25): flex col, gap: 32px
   - title: Archivo 400, 22px, line-height 120%
   - description: Archivo 400, 16px, line-height 130%, opacity 0.7
   - LEARN MORE: Chivo Mono 14px, uppercase, blue + underline Line 1
   ─────────────────────────────────────────────────────────────*/
function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "26px",           /* Figma: gap 26px */
        paddingTop: "0px",
        paddingBottom: "0px",
      }}
    >
      {/* Icon row — Figma Frame 33: justify-content space-between, align-items flex-end */}
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "flex-end",
          width: "100%",
        }}
      >
        {/* Icon — Figma: 47×49 */}
        <div style={{ width: "47px", height: "49px", flexShrink: 0 }}>
          {ICONS[solution.icon] ?? ICONS.cb7}
        </div>

        {/* Tag — Figma: Chivo Mono 14px, uppercase, opacity 0.6 */}
        {solution.tag && (
          <span
            style={{
              fontFamily: "'Chivo Mono', monospace",
              fontWeight: 400,
              fontSize: "14px",
              lineHeight: "130%",
              textTransform: "uppercase",
              color: "#E9F4F9",
              opacity: 0.6,
            }}
          >
            {solution.tag}
          </span>
        )}
      </div>

      {/* Frame 25: flex col, gap 32px — title + description + learn more */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "32px",          /* Figma: gap 32px */
          width: "268.51px",    /* Figma: width 268.51px */
        }}
      >
        {/* Title — Figma: Archivo 400, 22px, 120% */}
        <h3
          style={{
            fontFamily: "Archivo, sans-serif",
            fontWeight: 400,
            fontSize: "22px",
            lineHeight: "120%",
            color: "#E9F4F9",
            margin: 0,
          }}
        >
          {solution.title}
        </h3>

        {/* Description — Figma: Archivo 400, 16px, 130%, opacity 0.7 */}
        <p
          style={{
            fontFamily: "Archivo, sans-serif",
            fontWeight: 400,
            fontSize: "16px",
            lineHeight: "130%",
            color: "#E9F4F9",
            opacity: 0.7,
            margin: 0,
          }}
        >
          {solution.description}
        </p>

        {/* Component 3 / LEARN MORE — Figma: Chivo Mono 14px, blue, with Line 1 underline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "3px",         /* Figma: gap 3px between text row and Line 1 */
          }}
        >
          {/* Frame 59: flex row, gap 5px */}
          <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
            <a
              href={solution.href}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "5px",
                fontFamily: "'Chivo Mono', monospace",
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "130%",
                textTransform: "uppercase",
                color: "#00B4FD",
                textDecoration: "none",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => {
                const line = e.currentTarget.parentElement?.querySelector(
                  ".learn-line"
                ) as HTMLElement;

                if (line) line.style.width = "100%";

                e.currentTarget.style.opacity = "0.75";
              }}
              onMouseLeave={(e) => {
                const line = e.currentTarget.parentElement?.querySelector(
                  ".learn-line"
                ) as HTMLElement;

                if (line) line.style.width = "32.58px";

                e.currentTarget.style.opacity = "1";
              }}
            >
              <span>LEARN MORE</span>
              <LearnMoreArrow />
            </a>

            <div
              className="learn-line"
              style={{
                width: "32.58px",
                height: "1px",
                background: "#00B4FD",
                transition: "width 0.3s ease",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Solutions Section ─────────────────────────────────────────
   Figma Frame 13 (Solutions section):
   Background: #000D12
   Left (Frame 31): position absolute, left 80px, top 47px
     - flex col, gap 48px
     - heading: Archivo 400, 37px, 120%, letter-spacing -0.01em
     - button: padding 15px 59px, border 1px solid #E9F4F9, radius 10px, 226×49
   Right (Frame 87): position absolute, left 730px, top 47px
     - flex row, flex-wrap wrap, gap 52px 76px
     - each card width: 268.51px
   ─────────────────────────────────────────────────────────────*/
export default function SolutionsSection() {
  return (
    <section
      id="solutions"
      className="relative"
      style={{
        background: "#000D12",
        paddingTop: "47px",
        paddingBottom: "80px",
        minHeight: "1177px",
      }}
    >
      {/* Background glow — Figma Ellipse 1: right side, opacity 0.1 */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          width: "556.77px",
          height: "556.77px",
          right: "0px",
          top: "447px",
          background: "linear-gradient(103.43deg, #00B4FD -1.02%, #003ACE 83.53%)",
          opacity: 0.1,
          filter: "blur(100px)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1440px",
          margin: "0 auto",
          paddingLeft: "80px",
          paddingRight: "80px",
          position: "relative",
        }}
      >
        <div
          className="solutions-layout"
          style={{
            display: "grid",
            gridTemplateColumns: "433px 1fr",
            gap: "76px",
            alignItems: "start",
          }}
        >
          {/* ── Left column — Figma Frame 31 ─────────────────── */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: "48px",       /* Figma: gap 48px */
            }}
          >
            {/* Heading — Figma: Archivo 400, 37px, 120%, letter-spacing -0.01em */}
            <h2
              style={{
                fontFamily: "Archivo, sans-serif",
                fontWeight: 400,
                fontSize: "37px",
                lineHeight: "120%",
                letterSpacing: "-0.01em",
                color: "#E9F4F9",
                margin: 0,
                width: "433px",
              }}
            >
              All of our solutions are tailor-made to your needs
            </h2>

            {/* REQUEST DEMO button — Figma Frame 36: padding 15px 59px, 226×49, radius 10 */}
            <a
              href="#demo"
              id="solutions-request-demo"
              style={{
                display: "inline-flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                padding: "15px 59px",
                gap: "8px",
                width: "228px",
                height: "49px",
                border: "1px solid #E9F4F9",
                borderRadius: "10px",
                fontFamily: "'Chivo Mono', monospace",
                fontWeight: 400,
                fontSize: "15px",
                lineHeight: "130%",
                textTransform: "uppercase",
                color: "#E9F4F9",
                textDecoration: "none",
                boxSizing: "border-box",
                transition: "all 0.3s ease",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#FFFFFF";
                e.currentTarget.style.color = "#003ACE";
                e.currentTarget.style.borderColor = "#FFFFFF";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#E9F4F9";
                e.currentTarget.style.borderColor = "#E9F4F9";
              }}
            >
              REQUEST DEMO
            </a>
          </div>

          {/* ── Right column — Figma Frame 87: flex wrap, gap 52px 76px ── */}
          <div
            className="solutions-cards"
            style={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignItems: "flex-start",
              alignContent: "flex-start",
              gap: "52px 76px",   /* Figma: gap 52px 76px */
            }}
          >
            {solutions.map((solution) => (
              <SolutionCard key={solution.id} solution={solution} />
            ))}
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1200px) {
          .solutions-layout {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          .solutions-layout h2 {
            width: auto !important;
          }
          .solutions-cards {
            gap: 40px 40px !important;
          }
        }
        @media (max-width: 639px) {
          .solutions-cards {
            flex-direction: column !important;
            gap: 40px !important;
          }
          .solutions-cards > div {
            width: 100% !important;
          }
          .solutions-cards > div > div:last-child {
            width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}