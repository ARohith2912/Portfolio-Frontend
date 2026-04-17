import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectsSection from "./sections/ProjectsSection";
import SkillsSection from "./sections/SkillsSection";
import ExperienceSection from "./sections/ExperienceSection";
import CertificationsSection from "./sections/CertificationsSection";
import EducationSection from "./sections/EducationSection";
import ContactSection from "./sections/ContactSection";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <CertificationsSection />
      <EducationSection />
      <ContactSection />
    </>
  );
}

export default App;