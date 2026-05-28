"use client";

export default function PaperlessSection() {
  return (
    <section className="relative h-[681px] w-full overflow-hidden bg-[#000D12]">
      <div className="absolute left-[81px] top-1/2 h-[427px] w-[1279px] -translate-y-1/2 overflow-hidden rounded-[27px] bg-[linear-gradient(99.21deg,#031E2A_-12.22%,#000D12_59.26%)]">

        <div className="pointer-events-none absolute left-[223.56px] top-[-160.72px] select-none font-['Archivo'] text-[572.632px] font-medium leading-[120%] text-[#000D12] opacity-20 [-webkit-text-stroke:1.3px_rgba(0,180,253,0.45)]">
          CB7
        </div>

        <div className="absolute left-[65px] top-1/2 z-10 flex w-[607.83px] -translate-y-1/2 flex-col gap-8">
          <h2 className="m-0 w-[607.83px] font-['Archivo'] text-[53px] font-normal leading-[120%] tracking-[-0.01em] text-[#E9F4F9]">
            Take the full advantage of going paper-less now.
          </h2>

          <p className="m-0 w-[462.92px] font-['Archivo'] text-[16px] font-normal leading-[130%] text-[#E9F4F9]/80">
            CB7 helps your financial institution improve the client experience,
            automate and optimize procedures, simplify banking operations
          </p>
        </div>

        <div className="absolute left-[757px] top-1/2 z-10 flex h-[49px] -translate-y-1/2 gap-10">
          <a className="flex h-[49px] w-[208px] items-center justify-center rounded-[10px] border border-[#E9F4F9] font-['Chivo_Mono'] text-[15px] uppercase leading-[130%] text-[#E9F4F9] transition-all duration-300 hover:bg-white hover:text-[#003ACE] hover:border-white">
            Contact Us
          </a>

          <a className="flex h-[49px] w-[210px] items-center justify-center rounded-[10px] bg-[linear-gradient(106.53deg,#00B4FD_-5.68%,#003ACE_86.98%)] font-['Chivo_Mono'] text-[15px] uppercase leading-[130%] text-white transition-all duration-300 hover:bg-none hover:bg-white hover:text-[#003ACE]">
            Request Demo
          </a>
        </div>
      </div>
    </section>
  );
}