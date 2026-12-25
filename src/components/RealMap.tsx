import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, Polyline, UrlTile, type Region as MapRegion } from 'react-native-maps';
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
 * Mapa REAL: react-native-maps + tiles padrão do OpenStreetMap
 * (tile.openstreetmap.org), que não exigem API key — os basemaps da
 * CARTO mostraram marca d'água "API KEY REQUIRED" nos prints reais do
 * Jonas, por isso saíram. Os mesmos tiles servem aos dois temas; no
 * escuro, uma película translúcida sobre os tiles (sem bloquear toque)
 * tira o brilho do mapa claro sem esconder as ruas.
 *
 * mapType="none" impede o mapa base da plataforma (Apple Maps no iOS,
 * Google no Android) de aparecer por baixo, duplicando labels e o selo
 * "Legal". Marcadores, rota, zoom e pan seguem do react-native-maps e
 * funcionam no Expo Go.
 *
 * Limitação conhecida: os tiles padrão do OSM são claros, então no tema
 * escuro o mapa fica mais claro que o resto da tela mesmo com a
 * película. Basemap escuro estável sem chave não existe (CARTO, Stadia
 * e Mapbox pedem chave); quando houver conta, troca-se só a URL abaixo.
 */
const OSM_TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
export function RealMap({ points, userLocation, route, height = 300, onSelectPoint, initialCenter }: {
  points: MapPoint[];
  userLocation?: LatLng | null;
  route?: LatLng[];
  height?: number;
  onSelectPoint?: (point: MapPoint) => void;
  initialCenter?: LatLng;
}) {
  const { colors, resolved } = useTheme();
  const center = initialCenter ?? userLocation ?? points[0] ?? { latitude: -23.5614, longitude: -46.6559 };
  const region: MapRegion = useMemo(() => ({
    latitude: center.latitude, longitude: center.longitude,
    latitudeDelta: 0.055, longitudeDelta: 0.055,
  }), [center.latitude, center.longitude]);
  return (
    <View style={{ height, borderRadius: radius.lg, overflow: 'hidden', borderWidth: 1, borderColor: colors.line, backgroundColor: colors.carbon }}>
      <MapView
        style={StyleSheet.absoluteFill}
        mapType="none"
        initialRegion={region}
        showsUserLocation={!!userLocation}
        showsMyLocationButton={false}
        showsCompass={false}
        showsScale={false}
        toolbarEnabled={false}>
        <UrlTile urlTemplate={OSM_TILE_URL} maximumZ={19} maximumNativeZ={19} flipY={false} />
        {route && route.length > 1 ? (
          <Polyline coordinates={route} strokeColor={colors.radar} strokeWidth={5} />
        ) : null}
        {points.map((p) => (
          <Marker key={p.id} coordinate={p} title={p.title} description={p.description}
            pinColor={p.level ? demandColor(colors, p.level) : colors.radar}
            onPress={() => onSelectPoint?.(p)} />
        ))}
      </MapView>
      {resolved === 'dark' ? (
        <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(16, 23, 21, 0.22)' }]} />
      ) : null}
      <View style={{ position: 'absolute', right: 6, bottom: 4, backgroundColor: colors.carbon, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2, opacity: 0.9 }}>
        <Text style={{ fontFamily: fonts.body, fontSize: 9, color: colors.steel }}>© OpenStreetMap contributors</Text>
      </View>
    </View>
  );
}
