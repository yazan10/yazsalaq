import { useState } from 'react';
import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/AboutSection';
import FeaturedProjectsSection from './components/FeaturedProjectsSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection, { ProjectItemData } from './components/ProjectsSection';
import FaceRecognitionSection from './components/FaceRecognitionSection';
import FooterSection from './components/FooterSection';
import ContactModal from './components/ContactModal';
import ProjectModal from './components/ProjectModal';
import { LanguageProvider } from './context/LanguageContext';

function PortfolioApp() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItemData | null>(null);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      id="main-wrapper"
      className="bg-[#0C0C0C] text-[#D7E2EA] min-h-screen w-full relative select-none"
      style={{ overflowX: 'clip' }}
    >
      {/* 1. Hero Section */}
      <HeroSection
        onContactClick={() => setIsContactOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* 2. Marquee Section */}
      <MarqueeSection />

      {/* 3. About Section */}
      <AboutSection onContactClick={() => setIsContactOpen(true)} />

      {/* 4. Featured Projects: Waseeti, Taqa and Talabi */}
      <FeaturedProjectsSection />

      {/* 5. Services Section */}
      <ServicesSection />

      {/* 6. Existing detailed projects showcase */}
      <ProjectsSection onOpenProject={(proj) => setSelectedProject(proj)} />

      {/* 7. Face Recognition Technological Section */}
      <FaceRecognitionSection />

      {/* 8. Footer Section with full social channels & contacts */}
      <FooterSection onContactClick={() => setIsContactOpen(true)} />

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      {/* Project Quick View Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioApp />
    </LanguageProvider>
  );
}
