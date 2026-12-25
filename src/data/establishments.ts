import type { AppNotification, Establishment } from '../types';

/**
 * Estabelecimentos DEMONSTRATIVOS (nomes/coordenadas ilustrativos em SP,
 * demanda simulada). Substituir pela API quando o backend existir.
 */
export const mockEstablishments: Establishment[] = [
  { id: 'restaurante-paulista', nome: 'Restaurante Paulista', categoria: 'Brasileira', regiaoId: 'bela-vista', endereco: 'Av. Paulista, 1000 • Bela Vista', latitude: -23.5614, longitude: -46.6559, demandLevel: 'alta', pedidosPorHora: 46, avaliacao: 4.8, tempoPreparoMin: 12, pontosEntrega: [{ endereco: 'Av. Paulista, 1000 • Bela Vista', percentual: 48 }, { endereco: 'Rua Augusta, 1500 • Consolação', percentual: 32 }, { endereco: 'Al. Santos, 800 • Cerq. César', percentual: 20 }] },
  { id: 'burger-central', nome: 'Burger Central', categoria: 'Lanches', regiaoId: 'consolacao', endereco: 'Rua Augusta, 900 • Consolação', latitude: -23.5558, longitude: -46.6603, demandLevel: 'alta', pedidosPorHora: 41, avaliacao: 4.7, tempoPreparoMin: 9, pontosEntrega: [{ endereco: 'Rua Augusta, 900 • Consolação', percentual: 55 }, { endereco: 'Av. Paulista, 1500 • Bela Vista', percentual: 45 }] },
  { id: 'sushi-avenida', nome: 'Sushi Avenida', categoria: 'Japonesa', regiaoId: 'bela-vista', endereco: 'Av. Paulista, 2000 • Bela Vista', latitude: -23.5648, longitude: -46.6512, demandLevel: 'media', pedidosPorHora: 28, avaliacao: 4.9, tempoPreparoMin: 18, pontosEntrega: [{ endereco: 'Av. Paulista, 2000 • Bela Vista', percentual: 60 }, { endereco: 'Rua Pamplona, 700 • Jardim Paulista', percentual: 40 }] },
  { id: 'pizza-se', nome: 'Pizza da Sé', categoria: 'Pizza', regiaoId: 'se', endereco: 'Praça da Sé, 200 • Sé', latitude: -23.5507, longitude: -46.6336, demandLevel: 'alta', pedidosPorHora: 52, avaliacao: 4.6, tempoPreparoMin: 15, pontosEntrega: [{ endereco: 'Praça da Sé, 200 • Sé', percentual: 50 }, { endereco: 'Rua Direita, 100 • Sé', percentual: 50 }] },
  { id: 'marmita-itaim', nome: 'Marmita do Itaim', categoria: 'Marmitas', regiaoId: 'itaim-bibi', endereco: 'Rua Joaquim Floriano, 500 • Itaim Bibi', latitude: -23.5855, longitude: -46.6775, demandLevel: 'alta', pedidosPorHora: 44, avaliacao: 4.7, tempoPreparoMin: 8, pontosEntrega: [{ endereco: 'Av. Faria Lima, 4000 • Itaim Bibi', percentual: 70 }, { endereco: 'Rua Tabapuã, 300 • Itaim Bibi', percentual: 30 }] },
  { id: 'cafe-pinheiros', nome: 'Café Pinheiros', categoria: 'Cafés', regiaoId: 'pinheiros', endereco: 'Rua dos Pinheiros, 800 • Pinheiros', latitude: -23.5668, longitude: -46.6868, demandLevel: 'media', pedidosPorHora: 22, avaliacao: 4.8, tempoPreparoMin: 6, pontosEntrega: [{ endereco: 'Rua dos Pinheiros, 800 • Pinheiros', percentual: 65 }, { endereco: 'Av. Faria Lima, 2000 • Pinheiros', percentual: 35 }] },
  { id: 'acai-vila-mariana', nome: 'Açaí Vila Mariana', categoria: 'Açaí', regiaoId: 'vila-mariana', endereco: 'Rua Domingos de Morais, 1500 • Vila Mariana', latitude: -23.5888, longitude: -46.6348, demandLevel: 'media', pedidosPorHora: 19, avaliacao: 4.5, tempoPreparoMin: 7, pontosEntrega: [{ endereco: 'Rua Domingos de Morais, 1500 • Vila Mariana', percentual: 100 }] },
  { id: 'esfiha-moema', nome: 'Esfiha Moema', categoria: 'Árabe', regiaoId: 'moema', endereco: 'Av. Ibirapuera, 2500 • Moema', latitude: -23.6012, longitude: -46.6668, demandLevel: 'media', pedidosPorHora: 24, avaliacao: 4.6, tempoPreparoMin: 11, pontosEntrega: [{ endereco: 'Av. Ibirapuera, 2500 • Moema', percentual: 58 }, { endereco: 'Al. dos Nhambiquaras, 900 • Moema', percentual: 42 }] },
  { id: 'lanche-lapa', nome: 'Lanche da Lapa', categoria: 'Lanches', regiaoId: 'lapa', endereco: 'Rua Doze de Outubro, 400 • Lapa', latitude: -23.5252, longitude: -46.7048, demandLevel: 'baixa', pedidosPorHora: 12, avaliacao: 4.4, tempoPreparoMin: 10, pontosEntrega: [{ endereco: 'Rua Doze de Outubro, 400 • Lapa', percentual: 100 }] },
  { id: 'sushi-santana', nome: 'Sushi Santana', categoria: 'Japonesa', regiaoId: 'santana', endereco: 'Rua Voluntários da Pátria, 2000 • Santana', latitude: -23.5022, longitude: -46.6252, demandLevel: 'baixa', pedidosPorHora: 11, avaliacao: 4.7, tempoPreparoMin: 16, pontosEntrega: [{ endereco: 'Rua Voluntários da Pátria, 2000 • Santana', percentual: 100 }] },
  { id: 'pizza-tatuape', nome: 'Pizza Tatuapé', categoria: 'Pizza', regiaoId: 'tatuape', endereco: 'Rua Tuiuti, 1800 • Tatuapé', latitude: -23.5402, longitude: -46.5768, demandLevel: 'baixa', pedidosPorHora: 14, avaliacao: 4.6, tempoPreparoMin: 14, pontosEntrega: [{ endereco: 'Rua Tuiuti, 1800 • Tatuapé', percentual: 72 }, { endereco: 'Av. Celso Garcia, 3000 • Tatuapé', percentual: 28 }] },
  { id: 'poke-itaim', nome: 'Poke Itaim', categoria: 'Saudável', regiaoId: 'itaim-bibi', endereco: 'Rua Leopoldo Couto de Magalhães, 300 • Itaim Bibi', latitude: -23.5838, longitude: -46.6762, demandLevel: 'media', pedidosPorHora: 26, avaliacao: 4.8, tempoPreparoMin: 10, pontosEntrega: [{ endereco: 'Av. Faria Lima, 3500 • Itaim Bibi', percentual: 64 }, { endereco: 'Rua Bandeira Paulista, 600 • Itaim Bibi', percentual: 36 }] },
];

export function getEstablishment(id: string): Establishment | undefined {
  return mockEstablishments.find((e) => e.id === id);
}

/** Alertas demonstrativos (sem push real; dependem de backend). */
export const mockNotifications: AppNotification[] = [
  { id: 'n1', titulo: 'Paulista com potencial alto (estimado)', corpo: 'Movimento acima do padrão • exemplo demonstrativo', quando: 'agora', grupo: 'hoje', regiaoId: 'bela-vista' },
  { id: 'n2', titulo: 'Seu resumo diário', corpo: '3 regiões com movimento elevado • Pico mais forte: 11h–14h • Paulista', quando: '08:00', grupo: 'hoje' },
  { id: 'n3', titulo: 'Horário de pico', corpo: 'Pinheiros • 12h–15h', quando: 'ontem', grupo: 'ontem', regiaoId: 'pinheiros' },
  { id: 'n4', titulo: 'Nova região monitorada', corpo: 'Moema • Zona Sul', quando: 'ontem', grupo: 'ontem', regiaoId: 'moema' },
];

/** Potencial estimado por faixa de hora (SIMULADO), 10h–22h. */
export const hourlyDemand: { hora: string; valor: number }[] = [
  { hora: '10h', valor: 32 }, { hora: '11h', valor: 58 }, { hora: '12h', valor: 86 },
  { hora: '13h', valor: 94 }, { hora: '14h', valor: 71 }, { hora: '15h', valor: 45 },
  { hora: '16h', valor: 38 }, { hora: '17h', valor: 52 }, { hora: '18h', valor: 78 },
  { hora: '19h', valor: 92 }, { hora: '20h', valor: 88 }, { hora: '21h', valor: 64 },
  { hora: '22h', valor: 41 },
];
