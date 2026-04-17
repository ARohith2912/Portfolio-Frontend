import Navbar from "../components/Navbar";
import Hero from "../components/Hero";

import ProjectsSection from "../section/ProjectsSection";
import SkillsSection from "../section/SkillsSection";
import ExperienceSection from "../section/ExperienceSection";
import EducationSection from "../section/EducationSection";
import CertificationsSection from "../section/CertificationsSection";
import ContactSection from "../section/ContactSection";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
    
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <CertificationsSection />
      <ContactSection />
    </>
  );
}

export default Home;