import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NavigationProps {
  currentSlide: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
}

export const SlideNavigation: React.FC<NavigationProps> = ({ currentSlide, totalSlides, onNext, onPrev }) => {
  return (
    <div className="fixed bottom-6 right-6 flex items-center gap-4 z-50">
      <div className="text-slate-400 font-mono text-sm">
        {currentSlide + 1} / {totalSlides}
      </div>
      <div className="flex gap-2">
        <button
          onClick={onPrev}
          disabled={currentSlide === 0}
          className="p-3 rounded-full bg-slate-800 text-white hover:bg-slate-700 disabled:opacity-30 transition-all border border-slate-700"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={onNext}
          disabled={currentSlide === totalSlides - 1}
          className="p-3 rounded-full bg-brand-accent text-white hover:bg-blue-600 disabled:opacity-30 transition-all shadow-lg shadow-blue-500/20"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};