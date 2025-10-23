import { useState, useEffect, useRef } from 'react';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import VisionSection from './components/VisionSection';
import KnowledgeScope from './components/KnowledgeScope';
import ArchitectureSection from './components/ArchitectureSection';
import ImpactSection from './components/ImpactSection';
import SupportSection from './components/SupportSection';
import AboutSection from './components/AboutSection';
import ResourcePreviewSection from './components/ResourcePreviewSection';
import ContactSection from './components/ContactSection';
import GrantManagement from './components/GrantManagement';
import Footer from './components/Footer';
import ProcessExecutionDemo from './components/ProcessExecutionDemo';
import DetailedWorkflow from './components/DetailedWorkflow';
import ProductionTimeline from './components/ProductionTimeline';
import EnhancedProcessFlow from './components/EnhancedProcessFlow';
import InteractiveBackground from './components/InteractiveBackground';
import ResourceTransparency from './components/ResourceTransparency';
import ThemeSwitcher from './components/ThemeSwitcher';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showAdmin, setShowAdmin] = useState(false);

  const homeRef = useRef<HTMLDivElement>(null);
  const visionRef = useRef<HTMLDivElement>(null);
  const architectureRef = useRef<HTMLDivElement>(null);
  const impactRef = useRef<HTMLDivElement>(null);
  const resourcesRef = useRef<HTMLDivElement>(null);
  const supportRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  const sectionRefs: Record<string, React.RefObject<HTMLDivElement>> = {
    home: homeRef,
    vision: visionRef,
    architecture: architectureRef,
    impact: impactRef,
    resources: resourcesRef,
    support: supportRef,
    about: aboutRef,
    contact: contactRef,
  };

  const handleNavigate = (section: string) => {
    if (section === 'admin') {
      setShowAdmin(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setShowAdmin(false);
    setActiveSection(section);

    const ref = sectionRefs[section];
    if (ref?.current) {
      const offset = 80;
      const elementPosition = ref.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (showAdmin) return;

      const scrollPosition = window.scrollY + 100;

      for (const [section, ref] of Object.entries(sectionRefs)) {
        if (ref.current) {
          const { offsetTop, offsetHeight } = ref.current;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showAdmin]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'A') {
        setShowAdmin(!showAdmin);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [showAdmin]);

  if (showAdmin) {
    return (
      <>
        <Navigation activeSection="admin" onNavigate={handleNavigate} />
        <GrantManagement />
        <div className="fixed bottom-6 right-6 z-50">
          <button
            onClick={() => setShowAdmin(false)}
            className="px-6 py-3 bg-orange-500 text-white rounded-full shadow-lg hover:bg-orange-600 transition"
          >
            Back to Public Site
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <InteractiveBackground />
      <Navigation activeSection={activeSection} onNavigate={handleNavigate} />
      <ThemeSwitcher />

      <main className="relative z-10">
        <div ref={homeRef} id="home">
          <HeroSection onNavigate={handleNavigate} />
        </div>

        <div ref={visionRef} id="vision">
          <VisionSection />
        </div>

        <KnowledgeScope />

        <div ref={resourcesRef} id="resources">
          <ResourcePreviewSection />
        </div>

        <div ref={architectureRef} id="architecture">
          <ArchitectureSection />
        </div>

        <DetailedWorkflow />

        <EnhancedProcessFlow />

        <ProcessExecutionDemo />

        <ProductionTimeline />

        <ResourceTransparency />

        <div ref={impactRef} id="impact">
          <ImpactSection />
        </div>

        <div ref={supportRef} id="support">
          <SupportSection />
        </div>

        <div ref={aboutRef} id="about">
          <AboutSection />
        </div>

        <div ref={contactRef} id="contact">
          <ContactSection />
        </div>
      </main>

      <Footer onNavigate={handleNavigate} />

      <div className="fixed bottom-6 left-6 z-50">
        <button
          onClick={() => setShowAdmin(true)}
          className="px-4 py-2 bg-gray-800 text-white rounded-lg shadow-lg hover:bg-gray-700 transition text-sm"
          title="Admin Dashboard (Ctrl+Shift+A)"
        >
          Admin
        </button>
      </div>
    </>
  );
}

export default App;
