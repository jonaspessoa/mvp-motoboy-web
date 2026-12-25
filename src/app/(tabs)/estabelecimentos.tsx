import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { RealMap } from '../../components/RealMap';
import { Chip, DemandPill, EmptyState, Screen, SectionTitle, SimulatedBadge, AppScrollView } from '../../components/ui';
import { useTheme } from '../../context/ThemeContext';
import { mockEstablishments } from '../../data/establishments';
import { useUserLocation } from '../../hooks/useUserLocation';
import { formatDistanceKm, haversineKm } from '../../services/demandService';
import { fonts, radius, spacing } from '../../theme/tokens';
import type { DemandLevel } from '../../types';

/** Telas 12 (lista) e 13 (mapa) do Figma, com alternância Lista/Mapa. */
export default function EstablishmentsScreen() {
  const { colors } = useTheme();
  const loc = useUserLocation();
  const [mode, setMode] = useState<'lista' | 'mapa'>('lista');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<DemandLevel | 'todas'>('todas');
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mockEstablishments
      .filter((e) => (filter === 'todas' || e.demandLevel === filter))
      .filter((e) => !q || e.nome.toLowerCase().includes(q) || e.categoria.toLowerCase().includes(q) || e.endereco.toLowerCase().includes(q))
      .sort((a, b) => b.pedidosPorHora - a.pedidosPorHora);
  }, [query, filter]);
  const visible = showAll ? filtered : filtered.slice(0, 4);

  return (
    <Screen>
      <AppScrollView style={{ flex: 1, minHeight: 0, height: '100%' }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, gap: spacing.lg }}>
        <View style={{ paddingTop: spacing.md, gap: spacing.md }}>
          <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85} style={{ fontFamily: fonts.display, fontSize: 24, lineHeight: 30, letterSpacing: -0.3, color: colors.cloud }}>Estabelecimentos</Text>
          <View style={{ flexDirection: 'row', backgroundColor: colors.raised, borderRadius: radius.pill, padding: 4 }}>
            {(['lista', 'mapa'] as const).map((m) => (
              <Pressable key={m} onPress={() => setMode(m)} accessibilityRole="button"
                style={{ flex: 1, borderRadius: radius.pill, paddingVertical: 9, alignItems: 'center', backgroundColor: mode === m ? colors.radar : 'transparent' }}>
                <Text style={{ fontFamily: fonts.bodySemi, fontSize: 14, color: mode === m ? colors.onGreen : colors.steel }}>
                  {m === 'lista' ? 'Lista' : 'Mapa'}
                </Text>
              </Pressable>
            ))}
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderRadius: radius.md, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.raised, paddingHorizontal: 14 }}>
            <Ionicons name="search" size={19} color={colors.steel} />
            <TextInput value={query} onChangeText={setQuery} placeholder="Buscar estabelecimento" placeholderTextColor={colors.steel}
              style={{ flex: 1, paddingVertical: 13, fontFamily: fonts.body, fontSize: 15, color: colors.cloud }} />
            {query ? (
              <Pressable onPress={() => setQuery('')} accessibilityRole="button" accessibilityLabel="Limpar busca">
                <Ionicons name="close-circle" size={19} color={colors.steel} />
              </Pressable>
            ) : null}
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm }}>
            <Chip label="Todas" active={filter === 'todas'} onPress={() => setFilter('todas')} />
            <Chip label="Alta" active={filter === 'alta'} onPress={() => setFilter('alta')} />
            <Chip label="Média" active={filter === 'media'} onPress={() => setFilter('media')} />
            <Chip label="Baixa" active={filter === 'baixa'} onPress={() => setFilter('baixa')} />
          </ScrollView>
        </View>

        {mode === 'mapa' ? (
          <>
            <RealMap height={380} userLocation={loc.location}
              points={filtered.map((e) => ({ id: e.id, title: e.nome, latitude: e.latitude, longitude: e.longitude, level: e.demandLevel, description: `${e.pedidosPorHora} pedidos/h (estimado)` }))}
              onSelectPoint={(p) => router.push(`/estabelecimento/${p.id}`)} />
            <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.steel }}>Toque num marcador para abrir a loja. Cores = potencial estimado (simulado).</Text>
          </>
        ) : filtered.length === 0 ? (
          <EmptyState icon="storefront-outline" title="Nenhuma loja encontrada" body="Tente outro nome, categoria ou limpe o filtro de demanda."
            actionLabel="Limpar filtros" onAction={() => { setQuery(''); setFilter('todas'); }} />
        ) : (
          <>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' }}>
              <SectionTitle>POR POTENCIAL ESTIMADO</SectionTitle>
              <SimulatedBadge />
            </View>
            {visible.map((e) => (
              <Pressable key={e.id} onPress={() => router.push(`/estabelecimento/${e.id}`)} accessibilityRole="button"
                style={({ pressed }) => ({ borderRadius: radius.lg, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.carbon, padding: spacing.lg, opacity: pressed ? 0.85 : 1 })}>
                <View style={{ gap: 6 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Text style={{ fontFamily: fonts.displaySemi, fontSize: 17, color: colors.cloud, flex: 1 }}>{e.nome}</Text>
                    <Text style={{ fontFamily: fonts.display, fontSize: 18, color: colors.cloud }}>{e.pedidosPorHora}<Text style={{ fontSize: 11, color: colors.steel }}> /h</Text></Text>
                  </View>
                  <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.steel }}>
                    {e.categoria} • {e.endereco}{loc.location ? ` • ${formatDistanceKm(haversineKm(loc.location, e))}` : ''}
                  </Text>
                  <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
                    <DemandPill level={e.demandLevel} />
                    <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.steel }}>★ {e.avaliacao.toFixed(1).replace('.', ',')} • preparo ~{e.tempoPreparoMin} min</Text>
                  </View>
                </View>
              </Pressable>
            ))}
            <Pressable onPress={() => setShowAll(!showAll)} accessibilityRole="button" style={{ alignItems: 'center', paddingVertical: 6 }}>
              <Text style={{ fontFamily: fonts.bodySemi, fontSize: 14, color: colors.mint }}>
                Exibindo {visible.length} de {filtered.length} estabelecimentos • {showAll ? 'ver menos' : 'ver todos'}
              </Text>
            </Pressable>
          </>
        )}
      </AppScrollView>
    </Screen>
  );
}
