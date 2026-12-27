import AboutSection from "@/components/AboutSection";
import AbilitiesSection from "@/components/AbilitiesSection";
import AcademiaSection from "@/components/AcademiaSection";
import ContactSection from "@/components/ContactSection";
import ExperienceSection from "@/components/ExperienceSection";
import Portfolio from "@/components/Portfolio";

export default function Home() {
  return (
    <Portfolio about={<AboutSection />}>
      <div className="line-accent" />
      <AcademiaSection />
      <div className="line-accent" />
      <ExperienceSection />
      <div className="line-accent" />
      <AbilitiesSection />
      <div className="line-accent" />
      <ContactSection />
    </Portfolio>
  );
}
