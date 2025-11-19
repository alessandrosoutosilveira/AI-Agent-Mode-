import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const steps = [
  "Criar Agent Central (Orquestrador)",
  "Definir Intents (Social, Analytics, Benchmark...)",
  "Criar JSON de Saída <destino, tarefa, payload>",
  "Ajustar Make para receber Orquestração",
  "Conectar Especialistas (Assistants Existentes)",
  "Integrar com App de Chat",
  "Ativar Logs e Aprendizado Contínuo"
];

export const TimelineSlide: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-center items-center px-4">
      <motion.h2 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="text-4xl font-bold text-white mb-16"
      >
        Roadmap de Implementação
      </motion.h2>

      <div className="relative max-w-3xl w-full">
        {/* Line */}
        <div className="absolute left-8 top-4 bottom-4 w-0.5 bg-slate-700"></div>

        <div className="space-y-8">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
              className="flex items-center gap-6 relative"
            >
              <div className="w-16 h-16 flex items-center justify-center shrink-0 bg-slate-900 border-4 border-slate-800 rounded-full z-10">
                <span className="text-slate-500 font-mono font-bold">{i + 1}</span>
              </div>
              
              <div className="flex-1 bg-slate-800/50 p-4 rounded-xl border border-slate-700 flex items-center justify-between hover:border-brand-accent transition-colors cursor-default group">
                <span className="text-lg text-slate-200 font-medium">{step}</span>
                <CheckCircle2 className="text-slate-600 group-hover:text-brand-success transition-colors" size={20} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};