import { PacketRail } from "@/components/layout/packet-rail";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { WafJournalSection } from "@/components/sections/waf-journal-section";

export default function HomePage() {
  return (
    <>
      <PacketRail />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <WafJournalSection compact />
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
