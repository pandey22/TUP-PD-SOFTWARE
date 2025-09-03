import { Navigation } from "@/components/layout/Navigation";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ContactSection } from "@/components/sections/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ExpertiseSection />
      <TechStackSection />
      <CaseStudiesSection />
      <WhyChooseSection />
      <ContactSection />
    </div>
  );
};

export default Index;
