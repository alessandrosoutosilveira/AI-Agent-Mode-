import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, RefreshCw, AlertCircle } from 'lucide-react';
import { CodeBlock } from '../CodeBlock';
import { simulateAgentOrchestration } from '../../services/geminiService';
import { SimulationState, OrchestratorResponse } from '../../types';

export const JsonDemoSlide: React.FC = () => {
  const [input, setInput] = useState("Preciso de 4 pautas sobre IA na educação para a Positivo Vaio.");
  const [status, setStatus] = useState<SimulationState>(SimulationState.IDLE);
  const [result, setResult] = useState<OrchestratorResponse | null>(null);

  const examples = [
    "Preciso de 4 pautas sobre IA na educação para a Positivo Vaio.",
    "Analise esse JSON do GA4 e gere insights de conversão.",
    "Faça um benchmark das campanhas recentes da Samsung."
  ];

  const handleSimulate = async () => {
    setStatus(SimulationState.THINKING);
    setResult(null);
    try {
      const response = await simulateAgentOrchestration(input);
      setResult(response);
      setStatus(SimulationState.SUCCESS);
    } catch (e) {
      setStatus(SimulationState.ERROR);
    }
  };

  const defaultJson = {
    "destino": "...",
    "tarefa": "...",
    "cliente": "...",
    "briefing": "..."
  };

  return (
    <div className="h-full flex flex-col justify-center px-4 md:px-12">
      <div className="flex flex-col lg:flex-row gap-12 h-[80%]">
        
        {/* Left: Controls */}
        <div className="flex-1 flex flex-col justify-center">
          <motion.h2 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-3xl font-bold text-white mb-6"
          >
            O Resultado: Roteamento JSON
          </motion.h2>
          <p className="text-slate-400 mb-8">
            O Agent transforma linguagem natural em uma estrutura de dados rígida que o Make entende perfeitamente.
          </p>

          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
            <label className="block text-sm font-medium text-slate-300 mb-2">Entrada do Usuário (Chat)</label>
            <textarea 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="w-full bg-slate-900 text-white p-4 rounded-lg border border-slate-600 focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none resize-none h-32 mb-4"
            />
            
            <div className="flex flex-wrap gap-2 mb-6">
              {examples.map((ex, i) => (
                <button 
                  key={i}
                  onClick={() => setInput(ex)}
                  className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 px-3 py-1 rounded-full transition-colors"
                >
                  Exemplo {i + 1}
                </button>
              ))}
            </div>

            <button 
              onClick={handleSimulate}
              disabled={status === SimulationState.THINKING}
              className="w-full flex items-center justify-center gap-2 bg-brand-accent hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === SimulationState.THINKING ? (
                <RefreshCw className="animate-spin" size={20} />
              ) : (
                <Play size={20} fill="currentColor" />
              )}
              {status === SimulationState.THINKING ? 'Processando...' : 'Gerar Rota JSON'}
            </button>
            
            {!process.env.API_KEY && (
               <p className="text-xs text-amber-500 mt-2 flex items-center gap-1">
                 <AlertCircle size={12}/> Demo mode: API Key not found in environment.
               </p>
            )}
          </div>
        </div>

        {/* Right: Output */}
        <div className="flex-1 flex flex-col justify-center relative">
           <motion.div
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             key={status === SimulationState.SUCCESS ? 'result' : 'empty'}
           >
             <CodeBlock 
                label="Payload para o Make"
                code={JSON.stringify(result || defaultJson, null, 2)} 
             />
           </motion.div>
           
           {status === SimulationState.SUCCESS && (
             <motion.div 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="mt-6 flex gap-4"
             >
               <div className="bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-2 rounded-lg text-sm font-mono">
                 ✓ Destino: {result?.destino}
               </div>
               <div className="bg-blue-500/10 border border-blue-500/30 text-blue-400 px-4 py-2 rounded-lg text-sm font-mono">
                 ✓ Cliente: {result?.cliente}
               </div>
             </motion.div>
           )}
        </div>

      </div>
    </div>
  );
};