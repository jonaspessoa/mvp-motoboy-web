import { mockRegions } from '../data/mockRegions';
import type { Region } from '../types';

/**
 * Fonte de demanda do protótipo: sempre simulada.
 * Quando a API real existir, trocar a implementação aqui sem
 * mexer nas telas (mesma ideia do DemandProvider do MVP web).
 */
export const DEMAND_IS_SIMULATED = true;

export function listRegions(): Region[] {
  return [...mockRegions].sort((a, b) => b.pedidosPorHora - a.pedidosPorHora);
}

export function getRegion(id: string): Region | undefined {
  return mockRegions.find((r) => r.id === id);
}

export function haversineKm(
  a: { latitude: number; longitude: number },
  b: { latitude: number; longitude: number },
): number {
  const R = 6371;
  const dLat = ((b.latitude - a.latitude) * Math.PI) / 180;
  const dLon = ((b.longitude - a.longitude) * Math.PI) / 180;
  const la1 = (a.latitude * Math.PI) / 180;
  const la2 = (b.latitude * Math.PI) / 180;
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(la1) * Math.cos(la2) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function formatDistanceKm(km: number): string {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1).replace('.', ',')} km`;
}
