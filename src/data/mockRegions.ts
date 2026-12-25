import type { Region } from '../types';

/**
 * DADOS SIMULADOS — protótipo.
 * Nenhum valor aqui vem de iFood, Keeta ou qualquer fonte real.
 * A estrutura espelha o MVP web para facilitar a troca pela API depois.
 */
export const mockRegions: Region[] = [
  { id: 'se', nome: 'Sé', latitude: -23.5505, longitude: -46.6333, demandLevel: 'alta', pedidosPorHora: 142, picoHorario: '18h - 21h', descricao: 'Centro histórico com grande fluxo de restaurantes e comércio.' },
  { id: 'bela-vista', nome: 'Bela Vista', latitude: -23.5586, longitude: -46.6435, demandLevel: 'alta', pedidosPorHora: 118, picoHorario: '19h - 22h', descricao: 'Região boêmia com alta concentração de bares e delivery noturno.' },
  { id: 'itaim-bibi', nome: 'Itaim Bibi', latitude: -23.585, longitude: -46.678, demandLevel: 'alta', pedidosPorHora: 131, picoHorario: '12h - 14h e 19h - 22h', descricao: 'Polo corporativo e gastronômico com pedidos ao longo do dia.' },
  { id: 'pinheiros', nome: 'Pinheiros', latitude: -23.567, longitude: -46.687, demandLevel: 'media', pedidosPorHora: 87, picoHorario: '18h - 21h', descricao: 'Bares, cafés e restaurantes com demanda constante à noite.' },
  { id: 'vila-mariana', nome: 'Vila Mariana', latitude: -23.589, longitude: -46.635, demandLevel: 'media', pedidosPorHora: 74, picoHorario: '12h - 14h', descricao: 'Bairro residencial com bom volume de pedidos no almoço.' },
  { id: 'moema', nome: 'Moema', latitude: -23.601, longitude: -46.667, demandLevel: 'media', pedidosPorHora: 69, picoHorario: '19h - 21h', descricao: 'Área residencial de alto padrão com entregas no jantar.' },
  { id: 'consolacao', nome: 'Consolação', latitude: -23.554, longitude: -46.66, demandLevel: 'media', pedidosPorHora: 63, picoHorario: '18h - 22h', descricao: 'Corredor gastronômico e cultural com fluxo noturno.' },
  { id: 'lapa', nome: 'Lapa', latitude: -23.525, longitude: -46.705, demandLevel: 'baixa', pedidosPorHora: 38, picoHorario: '12h - 14h', descricao: 'Região em expansão com demanda moderada nos horários de pico.' },
  { id: 'santana', nome: 'Santana', latitude: -23.502, longitude: -46.625, demandLevel: 'baixa', pedidosPorHora: 31, picoHorario: '18h - 20h', descricao: 'Zona norte com entregas concentradas no fim da tarde.' },
  { id: 'tatuape', nome: 'Tatuapé', latitude: -23.54, longitude: -46.577, demandLevel: 'baixa', pedidosPorHora: 27, picoHorario: '19h - 21h', descricao: 'Bairro residencial com demanda estável e previsível.' },
];
