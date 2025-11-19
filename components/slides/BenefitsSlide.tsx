import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, TrendingUp, Layers, History } from 'lucide-react';

const benefits = [
  {
    title: "Padronização",
    desc: "Todos os pedidos passam pelo mesmo filtro de qualidade e estrutura.",
    icon: ShieldCheck
  },
  {
    title: "Redução de Erro",
    desc: "O time não escolhe mais o Assistente errado. A IA decide a melhor rota.",
    icon: Target
  },
  {
    title: "Escalabilidade",
    desc: "Adicione novos clientes alterando apenas configurações, sem mudar a lógica.",
    icon: TrendingUp
  },
  {
    title: "Encadeamento",
    desc: "Execute Analytics → SEO → Social em uma única solicitação complexa.",
    icon: Layers
  },
  {
    title: "Aprendizado",
    desc: "Histórico de notas e preferências retroalimenta o sistema para evoluir.",
    icon: History
  }
];

export const BenefitsSlide: React.FC = () => {
  return (
    <div className="h-full flex flex-col justify-center px-4 md:px-16">
      <motion.h2 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-4xl font-bold text-white mb-12 text-center"
      >
        Ganhos na Prática
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((b, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 hover:bg-slate-800 transition-colors"
          >
            <div className="w-12 h-12 bg-brand-accent/10 text-brand-accent rounded-lg flex items-center justify-center mb-4">
              <b.icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">{b.title}</h3>
            <p className="text-slate-400 text-sm">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};