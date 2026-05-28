"use client";

const solutions = [
  "Core Banking CB7",
  "Digital Banking N7",
  "Open Banking",
  "Loan Origination System",
  "Loan Management System",
  "Digital Transformation",
];

const banking = [
  "About Us",
  "Solutions",
  "Contact",
  "Company",
  "Careers",
  "Insights",
  "Core Team",
  "Brand Center",
];

const socials = ["LinkedIn", "X"];

function Arrow() {
  return <span className="text-[#00B4FD]">→</span>;
}

function FooterLink({ text }: { text: string }) {
  return (
    <a href="#" className="flex w-[164px] items-start gap-[14px] group">
      <span className="w-[136px] font-['Archivo'] text-[16px] leading-[130%] text-[#E9F4F9]/70 group-hover:text-[#E9F4F9]">
        {text}
      </span>
      <Arrow />
    </a>
  );
}

function AddressBlock({
  title,
  address,
  width = "w-[268.51px]",
}: {
  title: string;
  address: string;
  width?: string;
}) {
  return (
    <div className={`flex ${width} flex-col gap-[16px]`}>
      <h3 className="m-0 font-['Archivo'] text-[16px] font-medium leading-[130%] text-[#E9F4F9]">
        {title}
      </h3>
      <p className="m-0 font-['Archivo'] text-[16px] font-normal leading-[130%] text-[#E9F4F9]/70">
        {address}
      </p>
    </div>
  );
}

function LinkColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex w-[164.02px] flex-col gap-[16px]">
      <h3 className="m-0 font-['Archivo'] text-[16px] font-medium leading-[130%] text-[#E9F4F9]">
        {title}
      </h3>
      <div className="flex flex-col gap-[10px]">
        {items.map((item) => (
          <FooterLink key={item} text={item} />
        ))}
      </div>
    </div>
  );
}

export default function FooterSection() {
  return (
    <footer className="relative h-[787px] w-full overflow-hidden bg-[#000D12]">
      {/* bottom glow */}
      <div className="absolute left-1/2 top-[547.54px] h-[556.77px] w-[1440px] -translate-x-1/2 rounded-full bg-[linear-gradient(103.43deg,#00B4FD_-1.02%,#003ACE_83.53%)] opacity-[0.05] blur-[100px]" />

      {/* N7 logo */}
      <div className="absolute left-[53px] top-[90px] h-[330px] w-[500px] overflow-visible">
        <div className="font-['Archivo'] text-[338.299px] font-medium leading-[100%] text-transparent bg-[linear-gradient(106.53deg,#00B4FD_-5.68%,#003ACE_86.98%)] bg-clip-text">
          N7
        </div>
      </div>

      {/* Columns */}
      <div className="absolute left-[543.68px] top-[130px] flex h-[509px] w-[816.32px] items-start gap-[34px]">
        {/* Column 1 */}
        <div className="flex h-[504px] w-[268.51px] flex-col gap-[128px]">
          <AddressBlock
            title="London"
            address="Linktia Infosystems Ltd – CB7, 26 Main Road Sundridge,TN14 6EP, England, United Kingdom."
          />
          <LinkColumn title="Solutions" items={solutions} />
        </div>

        {/* Column 2 */}
        <div className="flex h-[509px] w-[268.51px] flex-col gap-[107px]">
          <AddressBlock
            title="Dubai"
            address="Linktia Infosystems Ltd – CB7,Jumeirah Business, Center 5 Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates"
          />
          <LinkColumn title="N7 Banking" items={banking} />
        </div>

        {/* Column 3 */}
        <div className="flex h-[317px] w-[211.31px] flex-col gap-[107px]">
          <AddressBlock
            title="London"
            width="w-[211.31px]"
            address="Linktia Infosystems Ltd – CB7,Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India"
          />
          <LinkColumn title="Our Socials" items={socials} />
        </div>
      </div>

      {/* Copyright */}
      <p className="absolute left-[543.68px] top-[718.96px] m-0 w-[779.43px] font-['Archivo'] text-[14px] font-normal leading-[130%] text-[#E9F4F9]/30">
        Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as
        Commercial Brand] — [Registered under the Companies Act 2006 in England
        and Wales | Number of Incorporation 13100992]
      </p>
    </footer>
  );
}