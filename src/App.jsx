import Navbar from './components/Navbar';
import MarqueeStrip from './components/MarqueeStrip';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import ImpactSection from './sections/ImpactSection';
import ContactSection from './sections/ContactSection';
import FooterSection from './sections/FooterSection';

function App() {
  return (
    <div className="min-h-screen bg-[#09090D] text-[#F5F5F2]">
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeStrip />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <ImpactSection />
        <ContactSection />
      </main>
      <FooterSection />
    </div>
  );
}

export default App;
