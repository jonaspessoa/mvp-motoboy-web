export type DemandLevel = 'baixa' | 'media' | 'alta';

export interface Region {
  id: string;
  nome: string;
  latitude: number;
  longitude: number;
  demandLevel: DemandLevel;
  pedidosPorHora: number;
  picoHorario: string;
  descricao: string;
}

export const DEMAND_LEVEL_LABEL: Record<DemandLevel, string> = {
  baixa: 'Baixa',
  media: 'Média',
  alta: 'Alta',
};

export interface User {
  nome: string;
  email: string;
}

export interface Establishment {
  id: string;
  nome: string;
  categoria: string;
  regiaoId: string;
  endereco: string;
  latitude: number;
  longitude: number;
  demandLevel: DemandLevel;
  pedidosPorHora: number;
  avaliacao: number;
  tempoPreparoMin: number;
  pontosEntrega: { endereco: string; percentual: number }[];
}

export interface AppNotification {
  id: string;
  titulo: string;
  corpo: string;
  quando: string;
  grupo: 'hoje' | 'ontem';
  regiaoId?: string;
}
