import { useMemo, useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { demandColor, fonts, radius } from '../theme/tokens';
import type { DemandLevel } from '../types';
import type { LatLng } from '../services/routing';

export interface MapPoint extends LatLng {
  id: string;
  title: string;
  level?: DemandLevel;
  description?: string;
}

/**
 * Fallback WEB do RealMap (o nativo usa react-native-maps, que não roda
 * no navegador). Renderiza os mesmos tiles reais do OpenStreetMap
 * (tile.openstreetmap.org, sem API key) como grade estática calculada
 * por projeção de Mercator, com marcadores e rota posicionados nas
 * coordenadas reais. Limitação honesta: na web o mapa é estático
 * (sem pan/zoom); no app nativo ele é interativo. Serve para rodar o
 * projeto no navegador e gerar screenshots das telas.
 */
const TILE = 256;

function project(lat: number, lng: number, zoom: number) {
  const world = TILE * 2 ** zoom;
  const x = ((lng + 180) / 360) * world;
  const sin = Math.sin((lat * Math.PI) / 180);
  const y = (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * world;
  return { x, y };
}

export function RealMap({ points, userLocation, route, height = 300, onSelectPoint, initialCenter }: {
  points: MapPoint[];
  userLocation?: LatLng | null;
  route?: LatLng[];
  height?: number;
  onSelectPoint?: (point: MapPoint) => void;
  initialCenter?: LatLng;
}) {
  const { colors, resolved } = useTheme();
  const [width, setWidth] = useState(350);

  const view = useMemo(() => {
    const all: LatLng[] = [
      ...points,
      ...(route ?? []),
      ...(userLocation ? [userLocation] : []),
      ...(initialCenter ? [initialCenter] : []),
    ];
    const fallback = { latitude: -23.5614, longitude: -46.6559 };
    const coords = all.length ? all : [fallback];
    // Zoom de bairro/cidade próxima: enquadra os pontos sem afastar
    // demais. Piso 13 evita o mapa "maluco de longe" ao mostrar as
    // 10 regiões de uma vez; marcadores fora do quadro ficam na lista.
    let zoom = 13;
    for (let z = 15; z >= 13; z -= 1) {
      const px = coords.map((c) => project(c.latitude, c.longitude, z));
      const spanX = Math.max(...px.map((p) => p.x)) - Math.min(...px.map((p) => p.x));
      const spanY = Math.max(...px.map((p) => p.y)) - Math.min(...px.map((p) => p.y));
      if (spanX <= width - 56 && spanY <= height - 56) { zoom = z; break; }
      zoom = z;
    }
    const px = coords.map((c) => project(c.latitude, c.longitude, zoom));
    const focus = initialCenter ?? userLocation ?? points[0];
    const center = focus
      ? project(focus.latitude, focus.longitude, zoom)
      : {
          x: (Math.max(...px.map((p) => p.x)) + Math.min(...px.map((p) => p.x))) / 2,
          y: (Math.max(...px.map((p) => p.y)) + Math.min(...px.map((p) => p.y))) / 2,
        };
    const origin = { x: center.x - width / 2, y: center.y - height / 2 };
    const toScreen = (c: LatLng) => {
      const p = project(c.latitude, c.longitude, zoom);
      return { left: p.x - origin.x, top: p.y - origin.y };
    };
    const tiles: { key: string; uri: string; left: number; top: number }[] = [];
    const maxTile = 2 ** zoom - 1;
    for (let tx = Math.floor(origin.x / TILE); tx * TILE < origin.x + width; tx += 1) {
      for (let ty = Math.floor(origin.y / TILE); ty * TILE < origin.y + height; ty += 1) {
        if (tx < 0 || ty < 0 || tx > maxTile || ty > maxTile) continue;
        tiles.push({
          key: `${zoom}/${tx}/${ty}`,
          uri: `https://tile.openstreetmap.org/${zoom}/${tx}/${ty}.png`,
          left: tx * TILE - origin.x,
          top: ty * TILE - origin.y,
        });
      }
    }
    // Rota como sequência de pontos ao longo dos segmentos reais.
    const routeDots: { left: number; top: number }[] = [];
    if (route && route.length > 1) {
      for (let i = 0; i < route.length - 1; i += 1) {
        const a = toScreen(route[i]);
        const b = toScreen(route[i + 1]);
        const dist = Math.hypot(b.left - a.left, b.top - a.top);
        const steps = Math.max(1, Math.floor(dist / 7));
        for (let s = 0; s < steps; s += 1) {
          routeDots.push({ left: a.left + ((b.left - a.left) * s) / steps, top: a.top + ((b.top - a.top) * s) / steps });
        }
      }
      routeDots.push(toScreen(route[route.length - 1]));
    }
    return { tiles, routeDots, toScreen };
  }, [points, route, userLocation, initialCenter, width, height]);

  return (
    <View
      onLayout={(e) => setWidth(Math.round(e.nativeEvent.layout.width))}
      style={{ height, borderRadius: radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: colors.line, backgroundColor: colors.carbon }}>
      {view.tiles.map((t) => (
        <Image key={t.key} source={{ uri: t.uri }} style={{ position: 'absolute', left: t.left, top: t.top, width: TILE, height: TILE }} />
      ))}
      {resolved === 'dark' ? (
        <View pointerEvents="none" style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(16, 23, 21, 0.22)' }} />
      ) : null}
      {view.routeDots.map((d, i) => (
        <View key={i} pointerEvents="none" style={{
          position: 'absolute', left: d.left - 3, top: d.top - 3, width: 6, height: 6,
          borderRadius: 3, backgroundColor: colors.radar,
        }} />
      ))}
      {userLocation ? (() => {
        const p = view.toScreen(userLocation);
        return (
          <View pointerEvents="none" style={{
            position: 'absolute', left: p.left - 8, top: p.top - 8, width: 16, height: 16,
            borderRadius: 8, backgroundColor: '#2f7bff', borderWidth: 3, borderColor: '#ffffff',
          }} />
        );
      })() : null}
      {points.map((p) => {
        const s = view.toScreen(p);
        const color = p.level ? demandColor(colors, p.level) : colors.radar;
        return (
          <Pressable key={p.id} onPress={() => onSelectPoint?.(p)} accessibilityLabel={p.title}
            style={{ position: 'absolute', left: s.left - 11, top: s.top - 11, width: 22, height: 22, alignItems: 'center', justifyContent: 'center' }}>
            <View style={{ width: 16, height: 16, borderRadius: 8, backgroundColor: color, borderWidth: 3, borderColor: '#ffffff' }} />
          </Pressable>
        );
      })}
      <View style={{ position: 'absolute', right: 6, bottom: 4, backgroundColor: colors.carbon, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2, opacity: 0.9 }}>
        <Text style={{ fontFamily: fonts.body, fontSize: 9, color: colors.steel }}>© OpenStreetMap contributors</Text>
      </View>
    </View>
  );
}
