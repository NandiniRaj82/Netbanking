"use client";

export default function PaperlessCTASection() {
  return (
    <section
      id="paperless"
      className="relative h-[316px] w-full overflow-hidden bg-[#000D12]"
    >
      {/* Left content */}
      <div className="absolute left-[80px] top-1/2 flex h-[202px] w-[607.83px] -translate-y-1/2 flex-col gap-[32px]">
        <h2 className="m-0 w-[607.83px] font-['Archivo'] text-[53px] font-normal leading-[120%] tracking-[-0.01em] text-[#E9F4F9]">
          Take the full advantage of going paper-less now.
        </h2>

        <p className="m-0 w-[462.92px] font-['Archivo'] text-[16px] font-normal leading-[130%] text-[#E9F4F9]/70">
          CB7 helps your financial institution improve the client experience,
          automate and optimize procedures, simplify banking operations
        </p>
      </div>

      {/* Right buttons */}
      <div className="absolute right-[80px] top-1/2 flex h-[49px] w-[458px] -translate-y-1/2 items-center justify-end gap-[40px]">
        <a
          href="#contact"
          className="flex h-[49px] w-[208px] items-center justify-center rounded-[10px] border border-[#E9F4F9] font-['Chivo_Mono'] text-[15px] uppercase leading-[130%] text-[#E9F4F9] transition-all duration-300 hover:bg-[#E9F4F9] hover:text-[#003ACE]"
        >
          Contact Us
        </a>

        <a
          href="#demo"
          className="flex h-[49px] w-[210px] items-center justify-center rounded-[10px] bg-[linear-gradient(106.53deg,#00B4FD_-5.68%,#003ACE_86.98%)] font-['Chivo_Mono'] text-[15px] uppercase leading-[130%] text-white transition-all duration-300 hover:bg-none hover:bg-[#E9F4F9] hover:text-[#003ACE]"
        >
          Request Demo
        </a>
      </div>
    </section>
  );
}