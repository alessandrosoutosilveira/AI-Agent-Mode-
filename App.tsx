import React, { useState, useEffect } from 'react';
import { HashRouter } from 'react-router-dom';
import { SlideNavigation } from './components/SlideNavigation';
import { TitleSlide } from './components/slides/TitleSlide';
import { FlowComparisonSlide } from './components/slides/FlowComparisonSlide';
import { RoleSlide } from './components/slides/RoleSlide';
import { JsonDemoSlide } from './components/slides/JsonDemoSlide';
import { BenefitsSlide } from './components/slides/BenefitsSlide';
import { TimelineSlide } from './components/slides/TimelineSlide';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  TitleSlide,
  FlowComparisonSlide,
  RoleSlide,
  JsonDemoSlide,
  BenefitsSlide,
  TimelineSlide
];

const App: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) setCurrentSlide(c => c + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(c => c - 1);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <HashRouter>
      <div className="w-screen h-screen bg-brand-dark text-slate-100 overflow-hidden relative">
        
        {/* Background Elements */}
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-brand-accent/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-3xl pointer-events-none"></div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="w-full h-full"
          >
            <CurrentSlideComponent />
          </motion.div>
        </AnimatePresence>

        <SlideNavigation 
          currentSlide={currentSlide} 
          totalSlides={slides.length} 
          onNext={nextSlide} 
          onPrev={prevSlide} 
        />
      </div>
    </HashRouter>
  );
};

export default App;