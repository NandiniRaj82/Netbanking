"use client";

import Image from "next/image";

const leftItems = [
  "Customer-On Boarding",
  "Managing deposits and withdrawals",
  "Transaction management",
  "Interest Calculation",
  "Payments processing (cash, cheques, mandates, NEFT, RTGS etc)",
];

const rightItems = [
  "CRM Activities",
  "Configuring New Banking Products",
  "Loan disbursal and Loan management",
  "Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.",
];

function CheckIcon() {
  return (
    <div
      style={{
        width: "20px",
        height: "20px",
        flexShrink: 0,
        borderRadius: "50%",
        background: "linear-gradient(87.28deg, #00B4FD -65.9%, #003ACE 78.4%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginTop: "2px",
      }}
    >
      <svg width="12" height="12" viewBox="0 0 13 13" fill="none">
        <path
          d="M3.2 6.8L5.4 9L9.8 4.5"
          stroke="#E9F4F9"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "row", alignItems: "flex-start", gap: "8px", marginBottom: "4px" }}>
      <div
        style={{
          minWidth: "18px",
          width: "18px",
          height: "18px",
          marginTop: "2px",
          flexShrink: 0,
          borderRadius: "50%",
          background: "linear-gradient(87.28deg, #00B4FD -65.9%, #003ACE 78.4%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="11" height="11" viewBox="0 0 13 13" fill="none">
          <path
            d="M3.2 6.8L5.4 9L9.8 4.5"
            stroke="#E9F4F9"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <p style={{ margin: 0, fontFamily: "Archivo, sans-serif", fontWeight: 400, fontSize: "16px", lineHeight: "130%", paddingTop: "2px", color: "#e9f4f9", opacity: 0.8 }}>{text}</p>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <section id="features">
      {/* Left laptop/image frame */}
      <div className="feature-laptop">
        <div className="screen-border">
          <div className="image-mask">
            <Image
              src="/featureSectionImage.png"
              alt="Core banking dashboard"
              width={631}
              height={481}
              priority
              className="feature-img"
            />
          </div>
        </div>

        <div className="laptop-base" />
      </div>

      {/* Right content */}
      <div className="feature-content">
        <h2>
          Run a more efficient, flexible,and digitally connected corebanking
          system
        </h2>

        <div className="feature-list-block">
          <p className="label">What you will get:</p>

          <div className="feature-grid">
            <div className="feature-column">
              {leftItems.map((item) => (
                <FeatureItem key={item} text={item} />
              ))}
            </div>

            <div className="feature-column right">
              {rightItems.map((item) => (
                <FeatureItem key={item} text={item} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        #features {
          position: relative;
          width: 100%;
          height: 681px;
          background: #000d12;
          overflow: hidden;
        }

        .feature-laptop {
          position: absolute;
          width: 651.67px;
          height: 461.42px;
          left: -159px;
          top: 110px;
        }

        .screen-border {
          position: absolute;
          width: 651.67px;
          height: 431.99px;
          left: 0;
          top: 0;
          border: 1.3px solid #00b4fd;
          border-radius: 15.7661px 15.7661px 0 0;
          box-sizing: border-box;
        }

        .image-mask {
          position: absolute;
          width: 631.15px;
          height: 408.8px;
          left: 10.22px;
          top: 7.57px;
          background: #d9d9d9;
          border-radius: 5.25537px 5.25537px 0 0;
          overflow: hidden;
        }

        .feature-img {
          width: 631.2px;
          height: 480.83px;
          object-fit: cover;
          opacity: 0.8;
          display: block;
        }

        .laptop-base {
          position: absolute;
          width: 765.94px;
          height: 30.3px;
          left: 50%;
          top: 431.12px;
          transform: translateX(-50%);
          border: 1.3px solid #003ace;
          border-top: none;
          border-radius: 5.25537px 5.25537px 14.715px 14.715px;
          box-sizing: border-box;
        }

        .feature-content {
          position: absolute;
          width: 590px;
          height: 350.41px;
          left: 770px;
          top: 168.68px;
          display: flex;
          flex-direction: column;
          gap: 34px;
        }

        .feature-content h2 {
          width: 495.3px;
          margin: 0;
          font-family: Archivo, sans-serif;
          font-weight: 400;
          font-size: 27px;
          line-height: 130%;
          color: #e9f4f9;
        }

        .feature-list-block {
          display: flex;
          flex-direction: column;
          gap: 14px;
          width: 590px;
        }

        .label {
          margin: 0;
          font-family: Archivo, sans-serif;
          font-weight: 600;
          font-size: 16px;
          line-height: 130%;
          color: #e9f4f9;
        }

        .feature-grid {
          display: flex;
          align-items: flex-start;
          gap: 29px;
          width: 590px;
        }

        .feature-column {
          width: 296px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .feature-column.right {
          width: 265px;
        }

        .feature-item {
        display: flex;
        flex-direction: row;
        align-items: flex-start;
        gap: 8px;
      }

        .check-icon {
          position: relative;
          width: 29.98px;
          height: 31.41px;
          flex: 0 0 29.98px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .check-icon::before {
          content: "";
          position: absolute;
          width: 18.52px;
          height: 18.52px;
          left: 5.62px;
          top: 6.79px;
          border-radius: 50%;
          background: linear-gradient(87.28deg, #00b4fd -65.9%, #003ace 78.4%);
        }

        .check-icon svg {
          position: relative;
          z-index: 1;
        }

        .feature-item p {
          margin: 0;
          font-family: Archivo, sans-serif;
          font-weight: 400;
          font-size: 16px;
          line-height: 130%;
            padding-top: 2px;
          color: #e9f4f9;
          opacity: 0.8;
        }

        @media (max-width: 1024px) {
          #features {
            height: auto;
            padding: 80px 24px;
          }

          .feature-laptop,
          .feature-content {
            position: relative;
            left: auto;
            top: auto;
          }

          .feature-laptop {
            transform: scale(0.85);
            transform-origin: left top;
            margin-bottom: -30px;
          }

          .feature-content {
            width: 100%;
            height: auto;
          }
        }

        @media (max-width: 700px) {
          .feature-laptop {
            transform: scale(0.55);
            margin-bottom: -170px;
          }

          .feature-content h2,
          .feature-content,
          .feature-list-block,
          .feature-grid {
            width: 100%;
          }

          .feature-grid {
            flex-direction: column;
            gap: 4px;
          }
        }
      `}</style>
    </section>
  );
}