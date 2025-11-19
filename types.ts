import { LucideIcon } from 'lucide-react';

export interface SlideProps {
  isActive: boolean;
}

export interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  color: string;
}

export enum SimulationState {
  IDLE = 'IDLE',
  THINKING = 'THINKING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface OrchestratorResponse {
  destino: string;
  tarefa: string;
  cliente: string;
  briefing: string;
  contextos_necessarios: string[];
}
