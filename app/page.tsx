import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import TrustedBySection from "@/components/sections/TrustedBySection";
import ServicesSection from "@/components/sections/ServicesSection";
import ImpactSection from "@/components/sections/ImpactSection";
import TransformationSection from "@/components/sections/TransformationSection";
import TechStackSection from "@/components/sections/TechStackSection";
import TeamSection from "@/components/sections/TeamSection";
import CTABannerSection from "@/components/sections/CTABannerSection";

export default function HomePage() {
  return (
    <main>
      <Header />
      <HeroSection />
      <TrustedBySection />
      <ServicesSection />
      <ImpactSection />
      <TransformationSection />
      <TechStackSection />
      <TeamSection />
      <CTABannerSection />
      <Footer />
    </main>
  );
}
