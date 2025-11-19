import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Zap, Sparkles } from 'lucide-react';

export const TitleSlide: React.FC = () => {
  return (
    <div className="h-full flex flex-col items-center justify-center text-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-900 to-slate-900 z-0" />
      
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="z-10 mb-8 p-6 bg-slate-800/50 rounded-full border border-slate-700 backdrop-blur-sm"
      >
        <Bot size={64} className="text-brand-accent" />
      </motion.div>

      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="z-10 text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-brand-purple mb-6 max-w-4xl"
      >
        O "Cérebro" do seu Ecossistema
      </motion.h1>

      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="z-10 text-xl text-slate-400 max-w-2xl leading-relaxed"
      >
        Como um Agente de IA coordena seus especialistas, integra com o Make e transforma seu fluxo de trabalho existente.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="z-10 mt-12 flex gap-4"
      >
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg border border-slate-700 text-sm text-slate-300">
          <Zap size={16} className="text-yellow-400" />
          <span>Automação Inteligente</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg border border-slate-700 text-sm text-slate-300">
          <Sparkles size={16} className="text-brand-purple" />
          <span>Orquestração Dinâmica</span>
        </div>
      </motion.div>
    </div>
  );
};