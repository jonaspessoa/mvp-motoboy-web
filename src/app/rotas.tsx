import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, Text, TextInput, View } from 'react-native';
import { RealMap } from '../components/RealMap';
import { Card, DemandPill, EmptyState, Screen, ScreenHeader, SectionTitle, SimulatedBadge, AppScrollView } from '../components/ui';
import { useTheme } from '../context/ThemeContext';
import { mockEstablishments } from '../data/establishments';
import { useUserLocation } from '../hooks/useUserLocation';
import { formatDistanceKm, haversineKm } from '../services/demandService';
import { fetchRoute, searchAddress, type GeocodeResult, type RouteResult } from '../services/routing';
import { fonts, radius, spacing } from '../theme/tokens';

/**
 * Tela 15 Rotas eficientes do Figma.
 * Distância/duração REAIS via OSRM a partir da localização real;
 * a ordenação por demanda usa potencial simulado (rotulado).
 */
export default function RoutesScreen() {
  const { colors } = useTheme();
  const loc = useUserLocation();
  const [routes, setRoutes] = useState<Record<string, RouteResult>>({});
  const [loadingRoutes, setLoadingRoutes] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [addressQuery, setAddressQuery] = useState('');
  const [addressResults, setAddressResults] = useState<GeocodeResult[]>([]);
  const [searching, setSearching] = useState(false);

  const top = useMemo(() => [...mockEstablishments].sort((a, b) => b.pedidosPorHora - a.pedidosPorHora).slice(0, 5), []);
  const priority = top[0];

  useEffect(() => {
    if (!loc.location) return;
    let cancelled = false;
    setLoadingRoutes(true);
    Promise.all(top.map(async (loja) => {
      try { return [loja.id, await fetchRoute(loc.location!, loja)] as const; }
      catch { return null; }
    })).then((results) => {
      if (cancelled) return;
      const map: Record<string, RouteResult> = {};
      results.forEach((r) => { if (r) map[r[0]] = r[1]; });
      setRoutes(map);
      if (Object.keys(map).length === 0) setError('Não foi possível calcular rotas agora. Verifique a conexão.');
      setLoadingRoutes(false);
    });
    return () => { cancelled = true; };
  }, [loc.location, top]);

  const search = async () => {
    if (addressQuery.trim().length < 3) return;
    setSearching(true); setError(null);
    try { setAddressResults(await searchAddress(addressQuery.trim())); }
    catch (e) { setError(e instanceof Error ? e.message : 'Falha na busca de endereço.'); }
    finally { setSearching(false); }
  };

  const selected = top.find((l) => l.id === selectedId) ?? priority;
  const selectedRoute = routes[selected.id];

  return (
    <Screen>
      <AppScrollView style={{ flex: 1, minHeight: 0, height: '100%' }} showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: spacing.lg, paddingBottom: spacing.xxl }}>
        <ScreenHeader title="Rotas mais eficientes" subtitle="Priorize o caminho curto até pontos com maior demanda." />
        <View style={{ paddingHorizontal: spacing.xl, gap: spacing.lg }}>
          <SimulatedBadge label="Demanda simulada • rotas e distâncias reais" />
          {loc.status === 'unavailable' ? (
            <EmptyState icon="location-outline" title="Localização indisponível"
              body="Sem a sua posição real não calculamos rotas — não vamos simular uma localização."
              actionLabel="Permitir localização" onAction={() => router.push('/permissao-localizacao')} />
          ) : (
            <>
              <RealMap height={264} userLocation={loc.location} route={selectedRoute?.coordinates}
                points={top.map((l) => ({ id: l.id, title: l.nome, latitude: l.latitude, longitude: l.longitude, level: l.demandLevel }))}
                onSelectPoint={(p) => setSelectedId(p.id)} />
              <SectionTitle>DESTINO PRIORITÁRIO</SectionTitle>
              <Card style={{ borderColor: colors.radar, gap: 6 }}>
                <Text style={{ fontFamily: fonts.displaySemi, fontSize: 19, color: colors.cloud }}>{selected.nome}</Text>
                {loadingRoutes && !selectedRoute ? <ActivityIndicator color={colors.radar} /> : selectedRoute ? (
                  <Text style={{ fontFamily: fonts.body, fontSize: 15, color: colors.steel }}>
                    {formatDistanceKm(selectedRoute.distanceKm)} até a loja • {selectedRoute.durationMin} min de rota real
                  </Text>
                ) : (
                  <Text style={{ fontFamily: fonts.body, fontSize: 15, color: colors.steel }}>
                    {loc.location ? `${formatDistanceKm(haversineKm(loc.location, selected))} em linha reta` : ''}
                  </Text>
                )}
                <DemandPill level={selected.demandLevel} />
              </Card>
              <SectionTitle>OUTRAS OPÇÕES</SectionTitle>
              {top.filter((l) => l.id !== selected.id).map((loja) => (
                <Pressable key={loja.id} onPress={() => setSelectedId(loja.id)} accessibilityRole="button"
                  style={({ pressed }) => ({ borderRadius: radius.lg, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.carbon, padding: spacing.lg, opacity: pressed ? 0.85 : 1 })}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View style={{ gap: 3, flex: 1 }}>
                      <Text style={{ fontFamily: fonts.displaySemi, fontSize: 16, color: colors.cloud }}>{loja.nome}</Text>
                      <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.steel }}>
                        {routes[loja.id]
                          ? `${formatDistanceKm(routes[loja.id].distanceKm)} • ${routes[loja.id].durationMin} min`
                          : loc.location ? `${formatDistanceKm(haversineKm(loc.location, loja))} em linha reta` : ''}
                        {' • '}{loja.pedidosPorHora} pedidos/h est.
                      </Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={colors.steel} />
                  </View>
                </Pressable>
              ))}
            </>
          )}
          {error ? <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.amber }}>{error}</Text> : null}

          <SectionTitle>BUSCAR ENDEREÇO REAL</SectionTitle>
          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderRadius: radius.md, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.raised, paddingHorizontal: 14 }}>
              <Ionicons name="search" size={19} color={colors.steel} />
              <TextInput value={addressQuery} onChangeText={setAddressQuery} onSubmitEditing={search}
                placeholder="Ex.: Av. Paulista, 1000" placeholderTextColor={colors.steel}
                style={{ flex: 1, paddingVertical: 13, fontFamily: fonts.body, fontSize: 15, color: colors.cloud }} />
            </View>
            <Pressable onPress={search} accessibilityRole="button"
              style={{ borderRadius: radius.md, backgroundColor: colors.radar, paddingHorizontal: 18, justifyContent: 'center' }}>
              {searching ? <ActivityIndicator color={colors.onGreen} /> : <Text style={{ fontFamily: fonts.bodySemi, color: colors.onGreen }}>Buscar</Text>}
            </Pressable>
          </View>
          {addressResults.map((r) => (
            <Card key={`${r.latitude}-${r.longitude}-${r.label}`} style={{ gap: 4 }}>
              <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.cloud }}>{r.label}</Text>
              {loc.location ? (
                <Text style={{ fontFamily: fonts.bodySemi, fontSize: 13, color: colors.mint }}>
                  {formatDistanceKm(haversineKm(loc.location, r))} de você • via Nominatim/OSM
                </Text>
              ) : null}
            </Card>
          ))}
        </View>
      </AppScrollView>
    </Screen>
  );
}
