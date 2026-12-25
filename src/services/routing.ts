/**
 * Roteamento e geocodificação REAIS com serviços públicos OpenStreetMap:
 * - OSRM (router.project-osrm.org) para rota/distância/duração.
 * - Nominatim (nominatim.openstreetmap.org) para busca de endereços.
 * Sem API key. Uso sujeito às políticas públicas dos serviços;
 * em produção, avaliar instância própria ou provedor comercial.
 */
export interface LatLng { latitude: number; longitude: number }

export interface RouteResult {
  coordinates: LatLng[];
  distanceKm: number;
  durationMin: number;
}

export class NetworkServiceError extends Error {}

async function fetchJSON(url: string): Promise<unknown> {
  let res: Response;
  try {
    res = await fetch(url, { headers: { Accept: 'application/json' } });
  } catch {
    throw new NetworkServiceError('Sem conexão com o serviço. Verifique sua internet.');
  }
  if (!res.ok) throw new NetworkServiceError(`Serviço respondeu ${res.status}. Tente novamente.`);
  return res.json();
}

export async function fetchRoute(from: LatLng, to: LatLng): Promise<RouteResult> {
  const url = `https://router.project-osrm.org/route/v1/driving/${from.longitude},${from.latitude};${to.longitude},${to.latitude}?overview=full&geometries=geojson`;
  const data = (await fetchJSON(url)) as {
    code: string;
    routes?: { distance: number; duration: number; geometry: { coordinates: [number, number][] } }[];
  };
  const route = data.routes?.[0];
  if (data.code !== 'Ok' || !route) throw new NetworkServiceError('Não foi possível traçar a rota até o destino.');
  return {
    coordinates: route.geometry.coordinates.map(([longitude, latitude]) => ({ latitude, longitude })),
    distanceKm: route.distance / 1000,
    durationMin: Math.max(1, Math.round(route.duration / 60)),
  };
}

export interface GeocodeResult { label: string; latitude: number; longitude: number }

export async function searchAddress(query: string): Promise<GeocodeResult[]> {
  const q = encodeURIComponent(`${query}, São Paulo, Brasil`);
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&q=${q}`;
  const data = (await fetchJSON(url)) as { display_name: string; lat: string; lon: string }[];
  return data.map((d) => ({ label: d.display_name, latitude: Number(d.lat), longitude: Number(d.lon) }));
}
