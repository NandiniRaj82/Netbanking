"use client";

function N7Icon({ size = 139 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 139 139" fill="none">
      <path
        d="M101.749 0L117.919 16.1766L96.2003 37.8952C88.8176 45.2843 79.0424 49.0238 69.3634 49.011C59.6907 49.0238 49.909 45.2843 42.5262 37.8952L20.8077 16.1766L36.978 0L58.6964 21.7185C61.6726 24.6819 65.4635 26.1251 69.3569 26.1379C73.2504 26.1251 77.0411 24.6883 80.0173 21.7185L101.736 0H101.749ZM138.733 101.742L117.015 80.0237C114.051 77.0475 112.614 73.2567 112.602 69.3633C112.614 65.4634 114.051 61.6727 117.015 58.7029L138.733 36.9843L122.563 20.8077L100.844 42.5262C93.455 49.909 89.7157 59.6907 89.7285 69.3633C89.7157 79.0359 93.455 88.8176 100.844 96.1939L122.563 117.912L138.739 101.742H138.733ZM36.9844 138.727L58.7029 117.008C61.6791 114.038 65.4635 112.602 69.3634 112.589C73.2568 112.602 77.0475 114.038 80.0237 117.008L101.742 138.727L117.919 122.55L96.2003 100.831C88.8176 93.4422 79.0424 89.7027 69.3634 89.7156C59.6907 89.7027 49.909 93.4422 42.5262 100.831L20.8077 122.55L36.9844 138.727ZM0 36.9843L21.7186 58.7029C24.682 61.6791 26.1187 65.4699 26.1315 69.3633C26.1187 73.2567 24.682 77.0475 21.7186 80.0237L0 101.742L16.1766 117.919L37.8952 96.2004C45.2844 88.8176 49.0239 79.0423 49.0111 69.3697C49.0239 59.6971 45.2844 49.9154 37.8952 42.5326L16.1766 20.8141L0 36.9908V36.9843Z"
        fill="#00B4FD"
      />
    </svg>
  );
}

function PatternLarge() {
  return (
    <div className="absolute left-[24px] top-1/2 h-[381.5px] w-[421.51px] -translate-y-1/2 rounded-[11.43px] bg-[#07193C]">
      <div className="absolute left-1/2 top-1/2 grid h-[301.45px] w-[367.5px] -translate-x-1/2 -translate-y-1/2 grid-cols-2 gap-x-[90px] gap-y-[24px]">
        {[1, 2, 3, 4].map((i) => (
          <N7Icon key={i} size={139} />
        ))}
      </div>
    </div>
  );
}

function FadedCard({ side }: { side: "left" | "right" }) {
  return (
    <div
      className={`absolute top-[32.62px] h-[382.76px] w-[887px] rounded-[15.73px] bg-[#01141B] opacity-30 ${side === "left" ? "left-0" : "right-0"
        }`}
    >
      <div className="absolute left-[20.97px] top-1/2 h-[333.39px] w-[368.35px] -translate-y-1/2 rounded-[9.99px] bg-[#07193C] opacity-70">
        <div className="grid h-full w-full grid-cols-2 place-items-center px-8 py-10">
          {[1, 2, 3, 4].map((i) => (
            <N7Icon key={i} size={121} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ActiveCard() {
  return (
    <div className="absolute left-1/2 top-0 z-20 h-[438px] w-[1015px] -translate-x-1/2 rounded-[18px] bg-[#01141B]">
      <PatternLarge />

      <div className="absolute left-[523px] top-1/2 flex h-[327px] w-[480px] -translate-y-1/2 flex-col gap-[46px]">
        <div className="flex flex-col gap-[8px]">
          <div className="flex flex-col gap-[11px]">
            <p className="m-0 font-['Chivo_Mono'] text-[12px] uppercase leading-[130%] text-[#2490BB]/80">
              Getting Started
            </p>

            <h3 className="m-0 w-[422.56px] font-['Archivo'] text-[43px] font-normal leading-[120%] text-[#E9F4F9]">
              How we help brand reach out to more people
            </h3>
          </div>

          <div className="flex items-center gap-[7.5px]">
            <span className="flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#586E84] text-[14px]">
              ⚡
            </span>
            <span className="font-['Roboto'] text-[22.5px] font-bold leading-[110%] text-[#586E84]">
              Zoomerr
            </span>
          </div>
        </div>

        <button className="h-[36px] w-[431px] rounded-[10px] border border-[#E9F4F9]/50 font-['Chivo_Mono'] text-[12px] uppercase text-[#E9F4F9]/50 transition-all duration-300 hover:bg-white hover:text-[#003ACE] hover:border-white">
          Read More
        </button>
      </div>
    </div>
  );
}

export default function CaseStudiesSection() {
  return (
    <section
      id="case-studies"
      className="relative h-[872px] w-full overflow-hidden bg-[#000D12]"
    >
      <h2 className="absolute left-1/2 top-[43.17px] m-0 w-[463.26px] -translate-x-1/2 text-center font-['Archivo'] text-[53px] font-normal leading-[120%] tracking-[-0.01em] text-[#E9F4F9]">
        Our Case Studies
      </h2>

      <div className="absolute left-1/2 top-[179.17px] h-[513.3px] w-[1193.87px] -translate-x-1/2">
        <FadedCard side="left" />
        <FadedCard side="right" />
        <ActiveCard />

        <div className="absolute left-1/2 top-[471.3px] flex h-[42px] w-[243.19px] -translate-x-1/2 items-center justify-center gap-[31px]">
          <button className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#00B4FD] font-['Chivo_Mono'] text-[18px] text-[#00B4FD]">
            ←
          </button>

          <div className="flex items-center gap-[7.73px]">
            <span className="h-[12px] w-[12px] rounded-full border border-[#0B4B63]" />
            <span className="h-[11.91px] w-[38.01px] rounded-full bg-[#0B4B63]" />
            <span className="h-[12px] w-[12px] rounded-full border border-[#0B4B63]" />
            <span className="h-[12px] w-[12px] rounded-full border border-[#0B4B63]" />
          </div>

          <button className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#00B4FD] font-['Chivo_Mono'] text-[18px] text-[#00B4FD]">
            →
          </button>
        </div>

        <a
          href="#cases"
          className="group absolute bottom-[10.5px] left-[1017.86px] flex h-[21px] items-center gap-[5px] font-['Chivo_Mono'] text-[14px] uppercase leading-[130%] text-[#00B4FD]"
        >
          <span className="relative">
            View All
            <span className="absolute -bottom-[3px] left-0 h-[1px] w-[28px] bg-[#00B4FD] transition-all duration-300 group-hover:w-full" />
          </span>
          <span>→</span>
        </a>
      </div>
    </section>
  );
}