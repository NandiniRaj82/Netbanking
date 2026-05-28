"use client";

import Image from "next/image";

const feature1 = {
  title: "Fully compliant with regulatory requirement",
  desc: "The governance of risk management with regulations is achieved by our risk management framework that is fully integrated to work with digital bank’s operational-risk protocols and procedures.",
  bullets: [
    "Pre-integrated Security System",
    "Fully Compliant With Regulatory Requirement",
    "Digitally Connected Core",
  ],
};

const feature2 = {
  title: "No legacy IT systems",
  desc: "Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.",
  bullets: [
    "Adaptive & Intelligent API monetization",
    "Ambient User Experience",
    "Cloud-native With lower TCO",
  ],
};

const feature3 = {
  title: "No traditional branches",
  desc: "Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience.",
  bullets: [
    "Branchless & Paperless Banking",
    "Digital Transformation Capability",
    "Optimized, Adoptable and Scalable",
  ],
};

function CheckIcon() {
  return (
    <span className="relative h-[31.41px] w-[29.98px] shrink-0">
      <span className="absolute left-[5.62px] top-[6.79px] flex h-[18.52px] w-[18.52px] items-center justify-center rounded-full bg-[linear-gradient(87.28deg,#00B4FD_-65.9%,#003ACE_78.4%)]">
        <svg width="13.14" height="13.14" viewBox="0 0 13 13" fill="none">
          <path
            d="M3.2 6.7L5.4 8.8L9.8 4.4"
            stroke="#E9F4F9"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </span>
  );
}

function Bullet({ text }: { text: string }) {
  return (
    <li className="flex min-h-[31.41px] w-full items-start gap-[5px]">
      <CheckIcon />
      <span className="pt-[5px] font-['Archivo'] text-[16px] font-medium leading-[130%] text-[#000D12]/70">
        {text}
      </span>
    </li>
  );
}

function FeatureText({
  title,
  desc,
  bullets,
}: {
  title: string;
  desc: string;
  bullets: string[];
}) {
  return (
    <div className="flex w-[302px] flex-col items-start gap-[43px]">
      <div className="flex w-[269px] flex-col gap-[24px]">
        <h3 className="m-0 font-['Archivo'] text-[16px] font-medium leading-[130%] text-[#000D12]">
          {title}
        </h3>
        <p className="m-0 w-[268.51px] font-['Archivo'] text-[16px] font-normal leading-[130%] text-[#000D12]/70">
          {desc}
        </p>
      </div>

      <ul className="m-0 flex w-full list-none flex-col gap-[12px] p-0">
        {bullets.map((item) => (
          <Bullet key={item} text={item} />
        ))}
      </ul>
    </div>
  );
}

function Phone({
  src,
  className = "",
}: {
  src: string;
  className?: string;
}) {
  return (
    <div className={`relative h-[542.9px] w-[268.31px] shrink-0 ${className}`}>
      <Image
        src={src}
        alt="phone mockup"
        width={268}
        height={543}
        className="h-full w-full object-contain"
        priority
      />
    </div>
  );
}

function PaperlessCard() {
  return (
    <div className="absolute left-[81px] top-[2104.43px] h-[427px] w-[1279px] overflow-hidden rounded-[27px] bg-[linear-gradient(99.21deg,#031E2A_-12.22%,#000D12_59.26%)]">
      <div className="pointer-events-none absolute left-[620.56px] top-[-160.72px] select-none font-['Archivo'] text-[572.632px] font-medium leading-[120%] text-[#000D12] opacity-50 [-webkit-text-stroke:1.2px_rgba(0,180,253,0.45)]">
        N7
      </div>

      <div className="absolute left-[65px] top-1/2 z-10 flex h-[202px] w-[607.83px] -translate-y-1/2 flex-col gap-[32px]">
        <h2 className="m-0 w-[607.83px] font-['Archivo'] text-[53px] font-normal leading-[120%] tracking-[-0.01em] text-[#E9F4F9]">
          Take the full advantage of going paper-less now.
        </h2>
        <p className="m-0 w-[462.92px] font-['Archivo'] text-[16px] font-normal leading-[130%] text-[#E9F4F9]/70">
          N7 helps your financial institution improve the client experience,
          automate and optimize procedures, simplify banking operations
        </p>
      </div>

      <div className="absolute left-[757px] top-1/2 z-10 flex h-[49px] -translate-y-1/2 gap-[40px]">
        <a className="flex h-[49px] w-[208px] items-center justify-center rounded-[10px] border border-[#E9F4F9] font-['Chivo_Mono'] text-[15px] uppercase leading-[130%] text-[#E9F4F9] transition-all duration-300 hover:bg-white hover:text-[#003ACE] hover:border-white">
          Contact Us
        </a>
        <a className="flex h-[49px] w-[210px] items-center justify-center rounded-[10px] bg-[linear-gradient(106.53deg,#00B4FD_-5.68%,#003ACE_86.98%)] font-['Chivo_Mono'] text-[15px] uppercase leading-[130%] text-white transition-all duration-300 hover:bg-none hover:bg-white hover:text-[#003ACE]">
          Request Demo
        </a>
      </div>
    </div>
  );
}

export default function DigitalBankingSection() {
  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* Top moving style strip */}
      {/* Moving ticker */}
      <div className="relative h-[116px] w-full overflow-hidden bg-white">
        <div className="absolute left-0 top-[24.83px] flex w-max animate-ticker items-center gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex shrink-0 items-center gap-6">
              <span className="text-[47px] text-[#000D12]/30">✳</span>

              <span className="font-['Archivo'] text-[47px] font-semibold leading-[120%] text-[#000D12]">
                Say
              </span>

              <img
                src="/hand.gif"
                alt="Hi"
                className="h-[58px] w-[58px] object-contain"
              />

              <span className="font-['Archivo'] text-[47px] font-semibold leading-[120%] text-[#000D12]">
                to the new way of banking
              </span>
            </div>
          ))}
        </div>

        <style jsx>{`
    @keyframes ticker {
      from {
        transform: translateX(0);
      }
      to {
        transform: translateX(-50%);
      }
    }

    .animate-ticker {
      animation: ticker 18s linear infinite;
    }
  `}</style>
      </div>

      {/* Main section */}
      <div className="relative h-[2647px] w-full bg-[#E9F4F9]">
        {/* Background decorative text/shapes */}
        <div className="pointer-events-none absolute left-[277px] top-[-66.74px] font-['Archivo'] text-[572.632px] font-medium leading-[120%] text-[#000D12] opacity-5">
          N7
        </div>

        <div className="pointer-events-none absolute left-[-364.23px] top-[1928.56px] h-[778.74px] w-[778.74px] rounded-full bg-[linear-gradient(100.92deg,#00CFFD_35.49%,#0015CE_82.38%)] opacity-10 blur-[50px]" />

        <div className="pointer-events-none absolute left-[886.92px] top-[957.28px] font-['Archivo'] text-[1524.1px] font-medium leading-[120%] text-[#000D12] opacity-[0.04]">
          7
        </div>

        <div className="pointer-events-none absolute left-[-85.85px] top-[-260.85px] h-[585.85px] w-[585.85px] rounded-full bg-[linear-gradient(103.43deg,#FDA700_-1.02%,#CE5700_83.53%)] opacity-[0.02] blur-[50px]" />

        <div className="pointer-events-none absolute left-[661.26px] top-[-91.57px] h-[778.74px] w-[778.74px] rounded-full bg-[linear-gradient(103.43deg,#FDA700_-1.02%,#CE5700_83.53%)] opacity-[0.05] blur-[50px]" />

        {/* Left hero text */}
        <div className="absolute left-[81px] top-[100px] flex h-[308px] w-[438.99px] flex-col gap-[16px]">
          <div className="flex w-[438.99px] flex-col gap-[36px]">
            <div className="flex flex-col gap-[16px]">
              <h2 className="m-0 w-[438.99px] font-['Archivo'] text-[53px] font-normal leading-[120%] tracking-[-0.01em] text-[#000D12]/95">
                Digital banking out-of-the-box
              </h2>
              <p className="m-0 w-[379.03px] font-['Archivo'] text-[16px] font-normal leading-[130%] text-[#000D12]/70">
                N7 helps your financial institution improve the client
                experience, automate and optimize procedures
              </p>
            </div>

            <a className="flex h-[49px] w-[210px] items-center justify-center rounded-[10px] bg-[linear-gradient(106.53deg,#00B4FD_-5.68%,#003ACE_86.98%)] font-['Chivo_Mono'] text-[15px] uppercase leading-[130%] text-white transition-all duration-300 hover:bg-none hover:bg-white hover:text-[#003ACE]">
              Request Demo
            </a>
          </div>

          <a className="group flex items-center gap-[5px] font-['Chivo_Mono'] text-[14px] uppercase leading-[130%] text-[#00B4FD]">
            <span className="relative">
              Learn More

              <span className="absolute -bottom-[3px] left-0 h-[1px] w-[22px] bg-[#00B4FD] transition-all duration-300 group-hover:w-full" />
            </span>

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        {/* Feature cards column */}
        <div className="absolute left-[622px] top-[100px] flex w-[651.71px] flex-col items-center gap-[110px]">
          <div className="flex h-[542.9px] w-[650.31px] items-center gap-[80px]">
            <Phone src="/phoneImage1.png" />
            <FeatureText {...feature1} />
          </div>

          <div className="flex h-[542.9px] w-[613.31px] items-center gap-[76px]">
            <FeatureText {...feature2} />
            <Phone src="/phoneImages2.png" />
          </div>

          <div className="flex h-[542.9px] w-[651.71px] items-center gap-[80px]">
            <Phone src="/phoneImages3.png" />
            <FeatureText {...feature3} />
          </div>
        </div>

        <PaperlessCard />
      </div>
    </section>
  );
}