import React, { useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { QuietModeProvider, useQuietMode } from './contexts/QuietModeContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NowSection } from './components/NowSection';
import { EducationSection } from './components/EducationSection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ProjectGallery } from './components/ProjectGallery';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';

const AppContent: React.FC = () => {
  const { isQuietMode } = useQuietMode();
  const { scrollYProgress } = useScroll();

  // Narrative scrolling - parallax depth effect
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const backgroundScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.1, 1.2]);

  useEffect(() => {
    if (isQuietMode) {
      document.body.classList.add('quiet-mode');
    } else {
      document.body.classList.remove('quiet-mode');
    }
  }, [isQuietMode]);

  return (
    <div className="relative gpu-accelerate">
      {/* Animated Background Layer - Narrative Scrolling */}
      <motion.div
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          y: isQuietMode ? 0 : backgroundY,
          scale: isQuietMode ? 1 : backgroundScale,
        }}
      >
        <div
          className="absolute top-0 left-0 w-full h-full opacity-30"
          style={{
            background:
              'radial-gradient(circle at 20% 50%, var(--mocha-mousse) 0%, transparent 50%), radial-gradient(circle at 80% 80%, var(--cool-blue) 0%, transparent 50%)',
          }}
        />
      </motion.div>

      {/* Main Content */}
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <HeroSection />
          <EducationSection />
          <SkillsMatrix />
          <NowSection />
          <ProjectGallery />
          <ExperienceSection />
          <ContactSection />
        </motion.main>
      </AnimatePresence>

      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 z-50 origin-left gpu-accelerate"
        style={{
          scaleX: scrollYProgress,
          background: 'linear-gradient(90deg, var(--mocha-mousse), var(--cool-blue), var(--electric-cyan))',
        }}
      />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <QuietModeProvider>
      <AppContent />
    </QuietModeProvider>
  );
};

export default App;