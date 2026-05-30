import { AboutSection } from "@/components/sections/about-section";
import { CalBookingSection } from "@/components/CalBookingSection";
import { AutomationSection } from "@/components/sections/automation-section";
import { ContactSection } from "@/components/sections/contact-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ExpertiseSection } from "@/components/sections/expertise-section";
import { Footer } from "@/components/sections/footer";
import { Header } from "@/components/sections/header";
import { HeroSection } from "@/components/sections/hero-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { getCalBookingUrl, getCalEmbedUrl } from "@/lib/cal";

export default function Home() {
  const calBookingUrl = getCalBookingUrl();
  const calEmbedUrl = getCalEmbedUrl();
  const whatsappUrl = process.env.NEXT_PUBLIC_WHATSAPP_URL?.trim() || null;

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ExpertiseSection />
        <ProjectsSection />
        <ExperienceSection />
        <AutomationSection />
        <ContactSection whatsappUrl={whatsappUrl} />
        <CalBookingSection
          calBookingUrl={calBookingUrl}
          calEmbedUrl={calEmbedUrl}
        />
      </main>
      <Footer />
    </>
  );
}
