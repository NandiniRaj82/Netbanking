"use client";

function N7Icon({ size = 97 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 139 139"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <path
        d="M101.749 0L117.919 16.1766L96.2003 37.8952C88.8176 45.2843 79.0424 49.0238 69.3634 49.011C59.6907 49.0238 49.909 45.2843 42.5262 37.8952L20.8077 16.1766L36.978 0L58.6964 21.7185C61.6726 24.6819 65.4635 26.1251 69.3569 26.1379C73.2504 26.1251 77.0411 24.6883 80.0173 21.7185L101.736 0H101.749ZM138.733 101.742L117.015 80.0237C114.051 77.0475 112.614 73.2567 112.602 69.3633C112.614 65.4634 114.051 61.6727 117.015 58.7029L138.733 36.9843L122.563 20.8077L100.844 42.5262C93.455 49.909 89.7157 59.6907 89.7285 69.3633C89.7157 79.0359 93.455 88.8176 100.844 96.1939L122.563 117.912L138.739 101.742H138.733ZM36.9844 138.727L58.7029 117.008C61.6791 114.038 65.4635 112.602 69.3634 112.589C73.2568 112.602 77.0475 114.038 80.0237 117.008L101.742 138.727L117.919 122.55L96.2003 100.831C88.8176 93.4422 79.0424 89.7027 69.3634 89.7156C59.6907 89.7027 49.909 93.4422 42.5262 100.831L20.8077 122.55L36.9844 138.727ZM0 36.9843L21.7186 58.7029C24.682 61.6791 26.1187 65.4699 26.1315 69.3633C26.1187 73.2567 24.682 77.0475 21.7186 80.0237L0 101.742L16.1766 117.919L37.8952 96.2004C45.2844 88.8176 49.0239 79.0423 49.0111 69.3697C49.0239 59.6971 45.2844 49.9154 37.8952 42.5326L16.1766 20.8141L0 36.9908V36.9843Z"
        fill="#00B4FD"
      />
    </svg>
  );
}
function PatternBox({ large = false }: { large?: boolean }) {
  return (
    <div
      className={`relative shrink-0 rounded-[8px] bg-[#07193C] ${large ? "h-[267px] w-[295px]" : ""
        }`}
    >
      <div className="absolute left-1/2 top-1/2 grid h-[218px] w-[257px] -translate-x-1/2 -translate-y-1/2 grid-cols-2 place-items-center gap-x-[63px] gap-y-[24px]">
        {[1, 2, 3, 4].map((i) => (
          <N7Icon key={i} size={97} />
        ))}
      </div>
    </div>
  );
}

function SmallInsightCard() {
  return (
    <div className="relative h-[318px] w-[320.5px] rounded-[18px] bg-[#01141B]">
      <div className="absolute left-1/2 top-[38px] flex w-[259px] -translate-x-1/2 flex-col gap-[11px]">
        <p className="font-['Chivo_Mono'] text-[12px] uppercase leading-[130%] text-[#2490BB]/80">
          Getting Started
        </p>
        <h3 className="font-['Archivo'] text-[27px] font-normal leading-[120%] text-[#E9F4F9]">
          How to transition from a traditional to a digital bank
        </h3>
        <div className="flex gap-[14px] font-['Archivo'] text-[14px] text-[#64A8C4]/80">
          <span>David Grohl</span>
          <span>17/08/24</span>
        </div>
      </div>

      <button className="absolute left-1/2 top-[250px] h-[36px] w-[287px] -translate-x-1/2 rounded-[10px] border border-[#E9F4F9]/50 font-['Chivo_Mono'] text-[12px] uppercase text-[#E9F4F9]/50 transition-all duration-300 hover:border-white hover:bg-white hover:text-[#003ACE]">
        Read More
      </button>
    </div>
  );
}

function FeaturedInsightCard() {
  return (
    <div className="absolute left-[690px] top-[80px] h-[318px] w-[670px] rounded-[18px] bg-[#01141B]">
      <div className="absolute left-[24px] top-1/2 -translate-y-1/2">
        <PatternBox large />
      </div>

      <div className="absolute left-[351.88px] top-[39.91px] flex w-[289px] flex-col gap-[11px]">
        <p className="font-['Chivo_Mono'] text-[12px] uppercase leading-[130%] text-[#2490BB]/80">
          Getting Started
        </p>
        <h3 className="font-['Archivo'] text-[27px] font-normal leading-[120%] text-[#E9F4F9]">
          How to transition from a traditional to a digital bank
        </h3>
        <div className="flex gap-[14px] font-['Archivo'] text-[14px] text-[#64A8C4]/80">
          <span>David Grohl</span>
          <span>17/08/24</span>
        </div>
      </div>

      <button className="absolute left-[351.88px] top-[244px] h-[36px] w-[287px] rounded-[10px] border border-[#E9F4F9]/50 font-['Chivo_Mono'] text-[12px] uppercase text-[#E9F4F9]/50 transition-all duration-300 hover:border-white hover:bg-white hover:text-[#003ACE]">
        Read More
      </button>
    </div>
  );
}

export default function InsightsSection() {
  return (
    <section id="insights" className="relative h-[853px] w-full overflow-hidden bg-[#000D12]">
      <div className="absolute left-[58px] top-[160px] h-[557px] w-[557px] rounded-full bg-[linear-gradient(103.43deg,#00B4FD_-1.02%,#003ACE_83.53%)] opacity-10 blur-[100px]" />

      <div className="absolute left-[80px] top-[80.17px] flex w-[463px] flex-col gap-[48px]">
        <h2 className="font-['Archivo'] text-[37px] font-normal leading-[120%] tracking-[-0.01em] text-[#E9F4F9]">
          Get yourself up-to-speed on all the things happening in fintech
        </h2>

        <button className="h-[49px] w-[190px] rounded-[10px] border border-[#E9F4F9] font-['Chivo_Mono'] text-[15px] uppercase text-[#E9F4F9] transition-all duration-300 hover:bg-white hover:text-[#003ACE]">
          Insights
        </button>
      </div>

      <FeaturedInsightCard />

      <div className="absolute left-[690px] top-[431px] flex h-[318px] w-[670px] gap-[29px]">
        <SmallInsightCard />
        <SmallInsightCard />
      </div>

      <a
        href="#"
        className="group absolute left-[1198px] top-[767px] flex items-center gap-[5px] font-['Chivo_Mono'] text-[14px] uppercase text-[#00B4FD]"
      >
        <span className="relative">
          Read All Insights
          <span className="absolute -bottom-[3px] left-0 h-[1px] w-[32px] bg-[#00B4FD] transition-all duration-300 group-hover:w-full" />
        </span>

        <span>→</span>
      </a>
    </section>
  );
}