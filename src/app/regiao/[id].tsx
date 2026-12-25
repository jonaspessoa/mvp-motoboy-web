import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { RealMap } from '../../components/RealMap';
import { Card, DemandPill, EmptyState, PrimaryButton, Screen, ScreenHeader, SectionTitle, SimulatedBadge, AppScrollView } from '../../components/ui';
import { useTheme } from '../../context/ThemeContext';
import { mockEstablishments } from '../../data/establishments';
import { hourlyDemand } from '../../data/establishments';
import { useUserLocation } from '../../hooks/useUserLocation';
import { formatDistanceKm, getRegion, haversineKm } from '../../services/demandService';
import { fetchRoute, type RouteResult } from '../../services/routing';
import { demandColor, fonts, radius, spacing } from '../../theme/tokens';

/** Tela 11 Região do Figma, com rota real (OSRM) até a região. */
export default function RegionScreen() {
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const region = getRegion(id ?? '');
  const loc = useUserLocation();
  const [route, setRoute] = useState<RouteResult | null>(null);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [routing, setRouting] = useState(false);

  useEffect(() => { setRoute(null); setRouteError(null); }, [id]);

  if (!region) {
    return (
      <Screen>
        <ScreenHeader title="Região" />
        <EmptyState icon="map-outline" title="Região não encontrada" body="Essa região não está no radar agora." actionLabel="Voltar ao início" onAction={() => router.replace('/inicio')} />
      </Screen>
    );
  }

  const lojas = mockEstablishments.filter((e) => e.regiaoId === region.id);
  const traceRoute = async () => {
    if (!loc.location) { setRouteError('Ative a localização para traçar a rota real até aqui.'); return; }
    setRouting(true); setRouteError(null);
    try {
      setRoute(await fetchRoute(loc.location, region));
    } catch (e) {
      setRouteError(e instanceof Error ? e.message : 'Falha ao traçar a rota.');
    } finally { setRouting(false); }
  };
  const maxHora = Math.max(...hourlyDemand.map((h) => h.valor));

  return (
    <Screen>
      <AppScrollView style={{ flex: 1, minHeight: 0, height: '100%' }} showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: spacing.lg, paddingBottom: spacing.xxl }}>
        <ScreenHeader title={region.nome} subtitle={region.descricao} />
        <View style={{ paddingHorizontal: spacing.xl, gap: spacing.lg }}>
          <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center', flexWrap: 'wrap' }}>
            <DemandPill level={region.demandLevel} />
            <SimulatedBadge label="Potencial estimado • simulado" />
          </View>
          <RealMap height={252} userLocation={loc.location} initialCenter={region}
            route={route?.coordinates}
            points={[{ id: region.id, title: region.nome, latitude: region.latitude, longitude: region.longitude, level: region.demandLevel },
              ...lojas.map((l) => ({ id: l.id, title: l.nome, latitude: l.latitude, longitude: l.longitude, level: l.demandLevel }))]}
            onSelectPoint={(p) => { if (p.id !== region.id) router.push(`/estabelecimento/${p.id}`); }} />
          <View style={{ flexDirection: 'row', gap: spacing.md }}>
            <Card style={{ flex: 1, alignItems: 'center', gap: 2 }}>
              <Text style={{ fontFamily: fonts.display, fontSize: 24, color: colors.cloud }}>{region.pedidosPorHora}</Text>
              <Text style={{ fontFamily: fonts.body, fontSize: 11, color: colors.steel }}>pedidos/h estimado</Text>
            </Card>
            <Card style={{ flex: 1, alignItems: 'center', gap: 2 }}>
              <Text style={{ fontFamily: fonts.display, fontSize: 17, color: colors.cloud }}>{region.picoHorario}</Text>
              <Text style={{ fontFamily: fonts.body, fontSize: 11, color: colors.steel }}>horário de pico</Text>
            </Card>
            <Card style={{ flex: 1, alignItems: 'center', gap: 2 }}>
              <Text style={{ fontFamily: fonts.display, fontSize: 17, color: colors.cloud }}>
                {loc.location ? formatDistanceKm(haversineKm(loc.location, region)) : '—'}
              </Text>
              <Text style={{ fontFamily: fonts.body, fontSize: 11, color: colors.steel }}>distância de você</Text>
            </Card>
          </View>

          {route ? (
            <Card style={{ borderColor: colors.radar, gap: 4 }}>
              <Text style={{ fontFamily: fonts.displaySemi, fontSize: 16, color: colors.cloud }}>
                Rota real: {route.durationMin} min • {formatDistanceKm(route.distanceKm)}
              </Text>
              <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.steel }}>Calculada pelo OSRM sobre ruas reais do OpenStreetMap.</Text>
            </Card>
          ) : null}
          {routeError ? <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.amber }}>{routeError}</Text> : null}
          <PrimaryButton label={routing ? 'Traçando rota…' : 'Traçar rota até aqui'} onPress={traceRoute} loading={routing} />

          <SectionTitle>POTENCIAL ESTIMADO POR HORA • SIMULADO</SectionTitle>
          <Card>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 6, height: 110 }}>
              {hourlyDemand.map((h) => (
                <View key={h.hora} style={{ flex: 1, alignItems: 'center', gap: 6 }}>
                  <View style={{ width: '100%', height: Math.max(8, (h.valor / maxHora) * 84), borderRadius: 6, backgroundColor: h.valor >= 80 ? colors.pulse : h.valor >= 55 ? colors.amber : colors.radar }} />
                  <Text style={{ fontFamily: fonts.body, fontSize: 9, color: colors.steel }}>{h.hora}</Text>
                </View>
              ))}
            </View>
          </Card>

          <SectionTitle>ESTABELECIMENTOS NA REGIÃO</SectionTitle>
          {lojas.length === 0 ? (
            <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.steel }}>Nenhum estabelecimento demonstrativo nesta região ainda.</Text>
          ) : lojas.map((loja) => (
            <Pressable key={loja.id} onPress={() => router.push(`/estabelecimento/${loja.id}`)} accessibilityRole="button"
              style={({ pressed }) => ({ borderRadius: radius.lg, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.carbon, padding: spacing.lg, opacity: pressed ? 0.85 : 1 })}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ gap: 4, flex: 1 }}>
                  <Text style={{ fontFamily: fonts.displaySemi, fontSize: 16, color: colors.cloud }}>{loja.nome}</Text>
                  <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.steel }}>{loja.categoria} • {loja.pedidosPorHora} pedidos/h est.</Text>
                </View>
                <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: demandColor(colors, loja.demandLevel) }} />
                <Ionicons name="chevron-forward" size={20} color={colors.steel} />
              </View>
            </Pressable>
          ))}
          {loc.status === 'loading' ? <ActivityIndicator color={colors.radar} /> : null}
        </View>
      </AppScrollView>
    </Screen>
  );
}
