import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Card, Chip, DemandPill, Screen, ScreenHeader, SectionTitle, SimulatedBadge, AppScrollView } from '../components/ui';
import { useTheme } from '../context/ThemeContext';
import { hourlyDemand, mockEstablishments } from '../data/establishments';
import { fonts, spacing } from '../theme/tokens';

/** Tela 16 Movimento por horário do Figma (potencial simulado). */
export default function MovementScreen() {
  const { colors } = useTheme();
  const [selected, setSelected] = useState('13h');
  const max = Math.max(...hourlyDemand.map((h) => h.valor));
  const current = hourlyDemand.find((h) => h.hora === selected) ?? hourlyDemand[0];
  const level = current.valor >= 80 ? 'alto' : current.valor >= 55 ? 'médio' : 'baixo';
  const lojas = [...mockEstablishments].sort((a, b) => b.pedidosPorHora - a.pedidosPorHora).slice(0, 3);
  return (
    <Screen>
      <AppScrollView style={{ flex: 1, minHeight: 0, height: '100%' }} showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: spacing.lg, paddingBottom: spacing.xxl }}>
        <ScreenHeader title="Movimento por horário" subtitle="Compare a última hora com o movimento atual." />
        <View style={{ paddingHorizontal: spacing.xl, gap: spacing.lg }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <SectionTitle>POTENCIAL ESTIMADO POR FAIXA • 1 EM 1 HORA</SectionTitle>
          </View>
          <SimulatedBadge />
          <Card>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 5, height: 170 }}>
              {hourlyDemand.map((h) => (
                <Pressable key={h.hora} onPress={() => setSelected(h.hora)} accessibilityRole="button"
                  style={{ flex: 1, alignItems: 'center', gap: 6 }}>
                  <View style={{
                    width: '100%', height: Math.max(10, (h.valor / max) * 140), borderRadius: 6,
                    backgroundColor: h.valor >= 80 ? colors.pulse : h.valor >= 55 ? colors.amber : colors.radar,
                    opacity: selected === h.hora ? 1 : 0.45,
                    borderWidth: selected === h.hora ? 2 : 0, borderColor: colors.cloud,
                  }} />
                  <Text style={{ fontFamily: selected === h.hora ? fonts.bodyBold : fonts.body, fontSize: 10, color: selected === h.hora ? colors.cloud : colors.steel }}>{h.hora}</Text>
                </Pressable>
              ))}
            </View>
          </Card>
          <Card style={{ gap: 4 }}>
            <Text style={{ fontFamily: fonts.displaySemi, fontSize: 18, color: colors.cloud }}>
              {selected} às {String(Number(selected.replace('h', '')) + 1).padStart(2, '0')}h
            </Text>
            <Text style={{ fontFamily: fonts.body, fontSize: 15, color: colors.steel }}>
              Potencial {level} estimado • índice {current.valor}/100 (simulado)
            </Text>
          </Card>
          <SectionTitle>DETALHAMENTO POR LOJA</SectionTitle>
          {lojas.map((loja) => (
            <Pressable key={loja.id} onPress={() => router.push(`/estabelecimento/${loja.id}`)} accessibilityRole="button">
              <Card style={{ gap: 6 }}>
                <Text style={{ fontFamily: fonts.displaySemi, fontSize: 16, color: colors.cloud }}>{loja.nome}</Text>
                <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
                  <DemandPill level={loja.demandLevel} />
                  <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.steel }}>estimado</Text>
                </View>
              </Card>
            </Pressable>
          ))}
          <Chip label="Ver rotas eficientes" onPress={() => router.push('/rotas')} />
        </View>
      </AppScrollView>
    </Screen>
  );
}
