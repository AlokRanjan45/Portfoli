import { MotionConfig, motion } from 'framer-motion';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import CustomCursor from './components/CustomCursor';
import EducationSection from './components/EducationSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import Scene3DBackground from './components/Scene3DBackground';
import SkillsSection from './components/SkillsSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050814] text-slate-100 overflow-x-hidden">
        {/* Subtle Architectural Grid Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-grid-pattern opacity-45"
        />

        {/* Interactive 3D WebGL Neural Constellation Backdrop */}
        <Scene3DBackground />

        {/* Desktop Custom Interactive Cursor */}
        <CustomCursor />

        {/* Top Navigation */}
        <Navbar />

        {/* Animated Page Entrance */}
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="relative z-10"
        >
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <EducationSection />
          <ContactSection />
        </motion.main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
