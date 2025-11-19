import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, BrainCircuit, GitMerge, Network } from 'lucide-react';

const roles = [
  {
    id: 1,
    title: "1. O Maestro",
    desc: "Toda mensagem passa por ele primeiro. Ele é o ponto único de entrada, eliminando a necessidade do usuário escolher a ferramenta.",
    icon: Cpu,
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    id: 2,
    title: "2. O Intérprete (NLP)",
    desc: "Entende linguagem natural: 'Criar pauta', 'Analisar GA4', 'Dar nota'. Identifica cliente e contexto automaticamente.",
    icon: BrainCircuit,
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    id: 3,
    title: "3. O Decisor",
    desc: "Escolhe qual especialista chamar. Social? SEO? Analytics? Ele sabe quem é o melhor para o trabalho.",
    icon: GitMerge,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10"
  },
  {
    id: 4,
    title: "4. O Roteador",
    desc: "Monta o JSON perfeito para o Make, com destino, payload e contextos necessários já organizados.",
    icon: Network,
    color: "text-amber-400",
    bg: "bg-amber-400/10"
  }
];

export const RoleSlide: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-center px-4 md:px-16">
      <motion.div className="mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">O Que o Agent Faz?</h2>
        <p className="text-slate-400 text-xl">4 funções críticas para automatizar a inteligência.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {roles.map((role, index) => (
          <motion.div
            key={role.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.3 }}
            className="bg-slate-800/40 p-6 rounded-xl border border-slate-700 hover:border-slate-500 transition-colors group"
          >
            <div className={`w-12 h-12 rounded-lg ${role.bg} ${role.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              <role.icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{role.title}</h3>
            <p className="text-slate-400 leading-relaxed">{role.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};