import Navbar from "@/components/Navbar";
import HeroSection from "@/sections/HeroSection";
import CoreBankingHeroSection from "@/sections/CoreBankingHeroSection";
import SolutionsSection from "@/sections/SolutionsSection";
import CoreBankingSection from "@/sections/CoreBankingSection";
import FeaturesSection from "@/sections/FeaturesSection";
import DigitalBankingSection from "@/sections/DigitalBankingSection";
import PaperlessCTASection from "@/sections/PaperlessCTASection";
import InsightsSection from "@/sections/InsightsSection";
import CaseStudiesSection from "@/sections/CaseStudiesSection";
import FooterSection from "@/sections/FooterSection";

export default function Home() {
  return (
    <main className="relative">
      {/* Fixed navbar */}
      <Navbar />

      {/* Hero */}
      <HeroSection />

      {/* Solutions */}
      <SolutionsSection />
      <CoreBankingHeroSection />
      {/* Core Banking */}
      <CoreBankingSection />

      {/* Core Banking Features */}
      <FeaturesSection />

      {/* Digital Banking */}
      <DigitalBankingSection />

      {/* Insights / Blog */}
      <InsightsSection />

      {/* Case Studies */}
      <CaseStudiesSection />

      {/* Paperless CTA #2 */}
      <PaperlessCTASection />

      {/* Footer */}
      <FooterSection />
    </main>
  );
}
