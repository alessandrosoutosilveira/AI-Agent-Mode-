import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, GitBranch, User, MessageSquare, FileText, Database } from 'lucide-react';

export const FlowComparisonSlide: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-center px-4 md:px-12 z-10 relative">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-4xl font-bold text-white mb-16 border-l-4 border-brand-accent pl-6"
      >
        A Evolução do Fluxo
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* BEFORE */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-800/30 p-8 rounded-2xl border border-slate-700/50"
        >
          <h3 className="text-xl font-semibold text-red-400 mb-8 uppercase tracking-wider">Antes (Manual/Linear)</h3>
          <div className="flex flex-col items-center space-y-4 text-slate-300 relative">
            <div className="absolute left-[50%] top-4 bottom-4 w-0.5 bg-slate-700 -z-10 md:hidden"></div>
            
            <div className="flex items-center gap-4 w-full">
              <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center shrink-0 z-10"><User size={20}/></div>
              <div className="flex-1 bg-slate-800 p-3 rounded border border-slate-700">Time faz pedido no Chat</div>
            </div>
            <ArrowRight className="rotate-90 md:hidden text-slate-500" />
            
            <div className="flex items-center gap-4 w-full">
              <div className="w-12 h-12 bg-orange-600/20 text-orange-400 rounded-full flex items-center justify-center shrink-0 z-10"><Database size={20}/></div>
              <div className="flex-1 bg-slate-800 p-3 rounded border border-slate-700">Make (Estático)</div>
            </div>

            <div className="flex items-center gap-4 w-full opacity-75">
              <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center shrink-0 z-10 text-xs">Ops!</div>
              <div className="flex-1 p-3 text-sm text-slate-500 italic">Risco: Time escolhe assistant errado</div>
            </div>

            <div className="flex items-center gap-4 w-full">
              <div className="w-12 h-12 bg-green-600/20 text-green-400 rounded-full flex items-center justify-center shrink-0 z-10"><FileText size={20}/></div>
              <div className="flex-1 bg-slate-800 p-3 rounded border border-slate-700">Docs/Sheets</div>
            </div>
          </div>
        </motion.div>

        {/* AFTER */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-b from-slate-800/60 to-brand-dark p-8 rounded-2xl border border-brand-accent/30 shadow-xl shadow-brand-accent/5"
        >
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-semibold text-brand-success uppercase tracking-wider">Depois (Orquestrado)</h3>
            <span className="px-3 py-1 bg-brand-accent/20 text-brand-accent text-xs rounded-full font-bold">NOVO CÉREBRO</span>
          </div>

          <div className="flex flex-col space-y-6 relative">
             {/* Flow Line */}
             <div className="absolute left-[23px] top-8 bottom-8 w-0.5 bg-gradient-to-b from-brand-accent to-brand-purple -z-10"></div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center text-white z-10 border-2 border-slate-600"><User size={20}/></div>
              <div className="text-slate-300">Usuário</div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-accent text-white rounded-full flex items-center justify-center z-10 shadow-[0_0_15px_rgba(59,130,246,0.5)]">
                <MessageSquare size={20}/>
              </div>
              <div className="flex-1 bg-brand-accent/10 p-4 rounded-lg border border-brand-accent/50">
                <strong className="block text-white">O AGENT (Maestro)</strong>
                <span className="text-sm text-blue-200">Interpreta, Decide, Roteia</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-brand-purple text-white rounded-full flex items-center justify-center z-10"><GitBranch size={20}/></div>
              <div className="flex-1">
                <div className="bg-slate-800 p-2 rounded border border-slate-700 text-sm text-slate-300 mb-2">Make (Dinâmico)</div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-900 p-2 rounded text-xs text-center border border-slate-800 text-slate-400">Social AI</div>
                  <div className="bg-slate-900 p-2 rounded text-xs text-center border border-slate-800 text-slate-400">SEO AI</div>
                </div>
              </div>
            </div>
            
          </div>
        </motion.div>
      </div>
    </div>
  );
};