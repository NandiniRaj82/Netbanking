"use client";
import Image from "next/image";

function LearnMoreArrow() {
    return (
        <svg width="14" height="15" viewBox="0 0 14 15" fill="none">
            <path d="M1 7.5H13M7 1.5L13 7.5L7 13.5" stroke="#00B4FD" strokeWidth="1.2" />
        </svg>
    );
}

export default function HeroSection() {
    return (
        <section
            id="hero"
            style={{
                position: "relative",
                width: "100%",
                height: "619px",
                background: "#000D12",
                overflow: "hidden",
            }}
        >
            <div
                aria-hidden
                style={{
                    position: "absolute",
                    left: "-163.31px",
                    top: "-2.25px",
                    fontFamily: "Archivo, sans-serif",
                    fontWeight: 500,
                    fontSize: "572.632px",
                    lineHeight: "120%",
                    color: "#000D12",
                    WebkitTextStroke: "1.4px rgba(0,180,253,0.55)",
                    textShadow: "0 0 18px rgba(0,58,206,0.35)",
                    opacity: 0.5,
                    zIndex: 0,
                    pointerEvents: "none",
                    userSelect: "none",

                    /* fade from bottom */
                    WebkitMaskImage:
                        "linear-gradient(to bottom, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 100%)",
                    maskImage:
                        "linear-gradient(to bottom, rgba(0,0,0,1) 25%, rgba(0,0,0,0) 100%)",
                }}
            >
                CB7
            </div>

            <div
                style={{
                    position: "absolute",
                    left: "125px",
                    top: "200px",
                    width: "608px",
                    zIndex: 2,
                }}
            >
                <h1
                    style={{
                        width: "608px",
                        margin: 0,
                        fontFamily: "Archivo, sans-serif",
                        fontWeight: 400,
                        fontSize: "53px",
                        lineHeight: "120%",
                        letterSpacing: "-0.01em",
                        color: "#E9F4F9",
                    }}
                >
                    A complete cloud-based core banking.
                </h1>

                <p
                    style={{
                        width: "327px",
                        margin: "16px 0 36px",
                        fontFamily: "Archivo, sans-serif",
                        fontWeight: 400,
                        fontSize: "16px",
                        lineHeight: "130%",
                        color: "#E9F4F9",
                        opacity: 0.8,
                    }}
                >
                    Faster time to market with our cloud-based core banking services
                </p>

                <a
                    href="#demo"
                    style={{
                        width: "210px",
                        height: "49px",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background:
                            "linear-gradient(106.53deg, #00B4FD -5.68%, #003ACE 86.98%)",
                        borderRadius: "10px",
                        fontFamily: "'Chivo Mono', monospace",
                        fontSize: "15px",
                        lineHeight: "130%",
                        textTransform: "uppercase",
                        color: "#FFFFFF",
                        textDecoration: "none",
                        marginBottom: "16px",
                        transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = "#FFFFFF";
                        e.currentTarget.style.color = "#003ACE";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background =
                            "linear-gradient(106.53deg, #00B4FD -5.68%, #003ACE 86.98%)";
                        e.currentTarget.style.color = "#FFFFFF";
                    }}
                >
                    REQUEST DEMO
                </a>

                <br />

                <a
                    href="#learn"
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        fontFamily: "'Chivo Mono', monospace",
                        fontSize: "14px",
                        lineHeight: "130%",
                        textTransform: "uppercase",
                        color: "#00B4FD",
                        textDecoration: "none",
                    }}
                >
                    <span
                        style={{
                            position: "relative",
                            display: "inline-block",
                        }}
                        onMouseEnter={(e) => {
                            const line = e.currentTarget.querySelector(
                                ".learn-line"
                            ) as HTMLElement;

                            if (line) line.style.width = "100%";
                        }}
                        onMouseLeave={(e) => {
                            const line = e.currentTarget.querySelector(
                                ".learn-line"
                            ) as HTMLElement;

                            if (line) line.style.width = "24px";
                        }}
                    >
                        LEARN MORE

                        <span
                            className="learn-line"
                            style={{
                                position: "absolute",
                                left: "0",
                                bottom: "-3px",
                                width: "24px",
                                height: "1px",
                                background: "#00B4FD",
                                transition: "width 0.3s ease",
                            }}
                        />
                    </span>

                    <span
                        style={{
                            transition: "transform 0.3s ease",
                        }}
                    >
                        <LearnMoreArrow />
                    </span>
                </a>
            </div>

            {/* Right dashboard frame */}
            <div
                style={{
                    position: "absolute",
                    left: "927px",
                    top: "80px",
                    width: "651.67px",
                    height: "461.42px",
                    zIndex: 2,
                }}
            >
                {/* Main monitor */}
                <div
                    style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        width: "651.67px",
                        height: "431.99px",
                        border: "1.3px solid #00B4FD",
                        borderRadius: "15.76px 15.76px 0 0",
                        background: "rgba(0,13,18,0.2)",
                        overflow: "hidden",
                    }}
                >
                    <div
                        style={{
                            position: "absolute",
                            left: "10.22px",
                            top: "7.57px",
                            width: "631.15px",
                            height: "408.8px",
                            borderRadius: "5.25px 5.25px 0 0",
                            overflow: "hidden",
                            background: "#D9D9D9",
                        }}
                    >
                        <Image
                            src="/coreBankingImage.png"
                            alt="Core Banking Image"
                            width={631.15}
                            height={483.14}
                            style={{
                                width: "631.15px",
                                height: "483.14px",
                                objectFit: "cover",
                                opacity: 0.8,
                                display: "block",
                            }}
                        />
                    </div>
                </div>

                {/* Bottom laptop base */}
                <div
                    style={{
                        position: "absolute",
                        left: "50%",
                        top: "431.12px",
                        transform: "translateX(-50%)",
                        width: "765.94px",
                        height: "30.3px",
                        border: "1.3px solid #00B4FD",
                        borderTop: "none",
                        borderRadius: "5.25px 5.25px 14.71px 14.71px",
                    }}
                />
            </div>

            <style>{`
        @media (max-width: 1100px) {
          #hero {
            height: 560px !important;
          }
          #hero > div:nth-of-type(2) {
            left: 45px !important;
            top: 130px !important;
          }
          #hero h1 {
            font-size: 44px !important;
            width: 460px !important;
          }
          #hero > div:nth-of-type(3) {
            left: 650px !important;
            transform: scale(0.78);
            transform-origin: top left;
          }
        }

        @media (max-width: 860px) {
          #hero {
            height: auto !important;
            min-height: 520px;
            padding: 80px 28px !important;
          }
          #hero > div:nth-of-type(2) {
            position: relative !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
          }
          #hero h1 {
            width: 100% !important;
            font-size: 40px !important;
          }
          #hero > div:nth-of-type(3) {
            display: none !important;
          }
        }
      `}</style>
        </section>
    );
}