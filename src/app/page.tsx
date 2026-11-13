import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { ProjectsSection } from "@/components/sections/projects";
import { ExperienceSection } from "@/components/sections/experience";
import { ResearchSection } from "@/components/sections/research";
import { CertificationsSection } from "@/components/sections/certifications-view";
import { AchievementsSection } from "@/components/sections/achievements-view";
import { StackSection } from "@/components/sections/stack";
import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <ProjectsSection />
        <ExperienceSection />
        <ResearchSection />
        <CertificationsSection />
        <AchievementsSection />
        <StackSection />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
