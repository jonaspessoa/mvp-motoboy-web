import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { RealMap } from '../../components/RealMap';
import { Card, DemandPill, EmptyState, PrimaryButton, Screen, ScreenHeader, SectionTitle, SimulatedBadge, AppScrollView } from '../../components/ui';
import { useTheme } from '../../context/ThemeContext';
import { getEstablishment } from '../../data/establishments';
import { useUserLocation } from '../../hooks/useUserLocation';
import { formatDistanceKm, getRegion, haversineKm } from '../../services/demandService';
import { fetchRoute, type RouteResult } from '../../services/routing';
import { fonts, spacing } from '../../theme/tokens';

/** Tela 14 Estabelecimento do Figma, com rota real até a loja. */
export default function EstablishmentScreen() {
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const loja = getEstablishment(id ?? '');
  const loc = useUserLocation();
  const [route, setRoute] = useState<RouteResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!loja) {
    return (
      <Screen>
        <ScreenHeader title="Estabelecimento" />
        <EmptyState icon="storefront-outline" title="Loja não encontrada" body="Esse estabelecimento não está na lista agora." actionLabel="Ver estabelecimentos" onAction={() => router.replace('/estabelecimentos')} />
      </Screen>
    );
  }
  const region = getRegion(loja.regiaoId);
  const trace = async () => {
    if (!loc.location) { setError('Ative a localização para traçar a rota real até a loja.'); return; }
    setLoading(true); setError(null);
    try { setRoute(await fetchRoute(loc.location, loja)); }
    catch (e) { setError(e instanceof Error ? e.message : 'Falha ao traçar a rota.'); }
    finally { setLoading(false); }
  };

  return (
    <Screen>
      <AppScrollView style={{ flex: 1, minHeight: 0, height: '100%' }} showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: spacing.lg, paddingBottom: spacing.xxl }}>
        <ScreenHeader title={loja.nome} subtitle={`Ponto de interesse • ${region?.nome ?? ''}, São Paulo`} />
        <View style={{ paddingHorizontal: spacing.xl, gap: spacing.lg }}>
          <View style={{ flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap', alignItems: 'center' }}>
            <DemandPill level={loja.demandLevel} />
            <SimulatedBadge label="Loja demonstrativa • demanda simulada" />
          </View>
          <RealMap height={260} userLocation={loc.location} initialCenter={loja} route={route?.coordinates}
            points={[{ id: loja.id, title: loja.nome, latitude: loja.latitude, longitude: loja.longitude, level: loja.demandLevel }]} />
          <View style={{ flexDirection: 'row', gap: spacing.md }}>
            <Card style={{ flex: 1, alignItems: 'center', gap: 2 }}>
              <Text style={{ fontFamily: fonts.display, fontSize: 22, color: colors.cloud }}>{loja.pedidosPorHora}</Text>
              <Text style={{ fontFamily: fonts.body, fontSize: 11, color: colors.steel }}>pedidos/h estimado</Text>
            </Card>
            <Card style={{ flex: 1, alignItems: 'center', gap: 2 }}>
              <Text style={{ fontFamily: fonts.display, fontSize: 22, color: colors.cloud }}>{loja.tempoPreparoMin} min</Text>
              <Text style={{ fontFamily: fonts.body, fontSize: 11, color: colors.steel }}>preparo médio</Text>
            </Card>
            <Card style={{ flex: 1, alignItems: 'center', gap: 2 }}>
              <Text style={{ fontFamily: fonts.display, fontSize: 22, color: colors.cloud }}>
                {loc.location ? formatDistanceKm(haversineKm(loc.location, loja)) : '—'}
              </Text>
              <Text style={{ fontFamily: fonts.body, fontSize: 11, color: colors.steel }}>distância de você</Text>
            </Card>
          </View>
          <Card style={{ gap: 6 }}>
            <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
              <Ionicons name="location-outline" size={18} color={colors.radar} />
              <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.cloud }}>{loja.endereco}</Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
              <Ionicons name="star-outline" size={18} color={colors.amber} />
              <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.cloud }}>
                {loja.avaliacao.toFixed(1).replace('.', ',')} • {loja.categoria}
              </Text>
            </View>
          </Card>
          {route ? (
            <Card style={{ borderColor: colors.radar, gap: 4 }}>
              <Text style={{ fontFamily: fonts.displaySemi, fontSize: 16, color: colors.cloud }}>
                Rota real: {route.durationMin} min • {formatDistanceKm(route.distanceKm)} até a loja
              </Text>
              <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.steel }}>OSRM sobre ruas reais do OpenStreetMap.</Text>
            </Card>
          ) : null}
          {error ? <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.amber }}>{error}</Text> : null}
          <PrimaryButton label={loading ? 'Traçando rota…' : 'Traçar rota até a loja'} onPress={trace} loading={loading} />
          <SectionTitle>PONTOS DE ENTREGA MAIS COMUNS • SIMULADO</SectionTitle>
          {loja.pontosEntrega.map((p) => (
            <Card key={p.endereco} style={{ gap: 8 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.cloud, flex: 1 }}>{p.endereco}</Text>
                <Text style={{ fontFamily: fonts.displaySemi, fontSize: 15, color: colors.mint }}>{p.percentual}%</Text>
              </View>
              <View style={{ height: 8, borderRadius: 4, backgroundColor: colors.raised }}>
                <View style={{ width: `${p.percentual}%`, height: 8, borderRadius: 4, backgroundColor: colors.radar }} />
              </View>
            </Card>
          ))}
        </View>
      </AppScrollView>
    </Screen>
  );
}
