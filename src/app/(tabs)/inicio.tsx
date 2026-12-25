import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Platform, Pressable, RefreshControl, Text, View } from 'react-native';
import { RealMap } from '../../components/RealMap';
import { Card, Chip, DemandPill, PrimaryButton, Screen, SectionTitle, SimulatedBadge, AppScrollView } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useUserLocation } from '../../hooks/useUserLocation';
import { formatDistanceKm, haversineKm, listRegions } from '../../services/demandService';
import { fonts, radius, spacing } from '../../theme/tokens';

const DIAS = ['DOMINGO', 'SEGUNDA-FEIRA', 'TERÇA-FEIRA', 'QUARTA-FEIRA', 'QUINTA-FEIRA', 'SEXTA-FEIRA', 'SÁBADO'];

/** Tela 10 Início do Figma: saudação, banner, mapa real e regiões. */
export default function HomeScreen() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const loc = useUserLocation();
  const regions = listRegions();
  const top = regions[0];
  const now = new Date();
  const saudacao = now.getHours() < 12 ? 'Bom dia' : now.getHours() < 18 ? 'Boa tarde' : 'Boa noite';
  const firstName = user?.nome.split(' ')[0];

  return (
    <Screen>
      <AppScrollView style={{ flex: 1, minHeight: 0, height: '100%' }} showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, gap: spacing.md }}
        refreshControl={Platform.OS === 'web' ? undefined : <RefreshControl refreshing={loc.status === 'loading'} onRefresh={loc.refresh} tintColor={colors.radar} />}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: spacing.sm }}>
          <Text style={{ fontFamily: fonts.display, fontSize: 15, letterSpacing: 2, color: colors.radar }}>MOTO RADAR</Text>
          <Ionicons name="locate-outline" size={21} color={colors.cloud} />
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.md }}>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={{ fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 1.4, color: colors.steel }}>
              {DIAS[now.getDay()]} • {String(now.getHours()).padStart(2, '0')}:{String(now.getMinutes()).padStart(2, '0')}
            </Text>
            <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85} style={{ fontFamily: fonts.display, fontSize: 26, lineHeight: 32, letterSpacing: -0.3, color: colors.cloud }}>
              {saudacao}{firstName ? `, ${firstName}` : ', piloto'}.
            </Text>
            <Text style={{ fontFamily: fonts.body, fontSize: 14, lineHeight: 19, color: colors.steel }}>Veja onde o movimento está concentrado.</Text>
          </View>
          <Pressable onPress={() => router.push('/notificacoes')} accessibilityRole="button" accessibilityLabel="Notificações"
            style={{ width: 42, height: 42, borderRadius: 21, flexShrink: 0, backgroundColor: colors.carbon, borderWidth: 1, borderColor: colors.line, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="notifications-outline" size={20} color={colors.cloud} />
          </Pressable>
        </View>

        <Pressable onPress={() => router.push(`/regiao/${top.id}`)} accessibilityRole="button"
          style={({ pressed }) => ({ borderRadius: radius.lg, backgroundColor: colors.greenTint, borderWidth: 1, borderColor: colors.radar, padding: 14, opacity: pressed ? 0.85 : 1 })}>
          <View style={{ gap: 3 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm }}>
              <Ionicons name="trending-up" size={20} color={colors.radar} />
              <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85} style={{ flex: 1, fontFamily: fonts.displaySemi, fontSize: 16, color: colors.cloud }}>
                {top.nome}: potencial alto (estimado)
              </Text>
              <Ionicons name="chevron-forward" size={18} color={colors.mint} />
            </View>
            <Text style={{ fontFamily: fonts.body, fontSize: 13, lineHeight: 18, color: colors.steel }}>
              {top.pedidosPorHora} pedidos/h estimados • pico {top.picoHorario} • toque para ver a região
            </Text>
          </View>
        </Pressable>

        <View style={{ gap: spacing.sm }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: spacing.sm }}>
            <SectionTitle>MAPA DE POTENCIAL</SectionTitle>
            <SimulatedBadge />
          </View>
          <RealMap
            height={264}
            userLocation={loc.location}
            points={regions.map((r) => ({ id: r.id, title: r.nome, latitude: r.latitude, longitude: r.longitude, level: r.demandLevel, description: `${r.pedidosPorHora} pedidos/h (estimado)` }))}
            onSelectPoint={(p) => router.push(`/regiao/${p.id}`)}
          />
          <View style={{ flexDirection: 'row', gap: spacing.md, alignItems: 'center' }}>
            {(['alta', 'media', 'baixa'] as const).map((l) => (
              <View key={l} style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: l === 'alta' ? colors.pulse : l === 'media' ? colors.amber : colors.radar }} />
                <Text style={{ fontFamily: fonts.bodySemi, fontSize: 11, color: colors.steel }}>{l.toUpperCase()}</Text>
              </View>
            ))}
            {loc.status === 'unavailable' ? (
              <Pressable onPress={() => router.push('/estados?tipo=gps')} accessibilityRole="button">
                <Text style={{ fontFamily: fonts.bodySemi, fontSize: 12, color: colors.amber }}>Localização indisponível</Text>
              </Pressable>
            ) : null}
          </View>
        </View>

        <View style={{ flexDirection: 'row', gap: spacing.md }}>
          <Card style={{ flex: 1, gap: 2, padding: 14 }}>
            <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.steel }}>Regiões em alta</Text>
            <Text style={{ fontFamily: fonts.display, fontSize: 28, lineHeight: 34, color: colors.radar }}>
              {String(regions.filter((r) => r.demandLevel === 'alta').length).padStart(2, '0')}
            </Text>
            <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.steel }}>dados demonstrativos</Text>
          </Card>
          <Card style={{ flex: 1, gap: 2, padding: 14 }}>
            <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.steel }}>Próximo pico</Text>
            <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85} style={{ fontFamily: fonts.display, fontSize: 24, lineHeight: 30, color: colors.cloud }}>11h–14h</Text>
            <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.steel }}>Paulista • Bela Vista</Text>
          </Card>
        </View>
        <PrimaryButton label="Explorar estabelecimentos" onPress={() => router.push('/estabelecimentos')} />
        <View style={{ flexDirection: 'row', gap: spacing.md }}>
          <Pressable onPress={() => router.push('/rotas')} accessibilityRole="button" style={{ flex: 1 }}>
            <Card style={{ alignItems: 'center', gap: 6 }}>
              <Ionicons name="git-branch-outline" size={24} color={colors.radar} />
              <Text style={{ fontFamily: fonts.bodySemi, fontSize: 13, color: colors.cloud }}>Rotas eficientes</Text>
            </Card>
          </Pressable>
          <Pressable onPress={() => router.push('/movimento')} accessibilityRole="button" style={{ flex: 1 }}>
            <Card style={{ alignItems: 'center', gap: 6 }}>
              <Ionicons name="bar-chart-outline" size={24} color={colors.radar} />
              <Text style={{ fontFamily: fonts.bodySemi, fontSize: 13, color: colors.cloud }}>Movimento por horário</Text>
            </Card>
          </Pressable>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85} style={{ flex: 1, fontFamily: fonts.displaySemi, fontSize: 18, color: colors.cloud }}>Regiões por potencial</Text>
          <Chip label="Agora" active />
        </View>
        {regions.map((region) => (
          <Pressable key={region.id} onPress={() => router.push(`/regiao/${region.id}`)} accessibilityRole="button"
            style={({ pressed }) => ({ borderRadius: radius.lg, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.carbon, padding: 14, opacity: pressed ? 0.85 : 1 })}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: spacing.md }}>
              <View style={{ flex: 1, gap: 6 }}>
                <Text style={{ fontFamily: fonts.displaySemi, fontSize: 17, color: colors.cloud }}>{region.nome}</Text>
                <DemandPill level={region.demandLevel} />
              </View>
              <View style={{ alignItems: 'flex-end', gap: 2 }}>
                <Text style={{ fontFamily: fonts.display, fontSize: 20, color: colors.cloud }}>{region.pedidosPorHora}</Text>
                <Text style={{ fontFamily: fonts.body, fontSize: 11, color: colors.steel }}>pedidos/h est.</Text>
                {loc.location ? (
                  <Text style={{ fontFamily: fonts.bodySemi, fontSize: 12, color: colors.mint }}>
                    {formatDistanceKm(haversineKm(loc.location, region))}
                  </Text>
                ) : null}
              </View>
            </View>
          </Pressable>
        ))}
        <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.steel, textAlign: 'center' }}>
          Potencial estimado com dados simulados — não é contagem real de pedidos.
        </Text>
      </AppScrollView>
    </Screen>
  );
}
