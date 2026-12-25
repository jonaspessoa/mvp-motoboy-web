import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { PrimaryButton, RadarLogo, Screen } from '../components/ui';
import { useTheme } from '../context/ThemeContext';
import { KEYS, writeJSON } from '../services/storage';
import { fonts, radius, spacing } from '../theme/tokens';

/** Telas 02–04 Onboarding do Figma. */
const PAGES = [
  { icon: 'map' as const, title: 'Veja onde o movimento está', body: 'O mapa de potencial mostra as regiões em alta, média e baixa, com a origem de cada dado identificada.' },
  { icon: 'storefront' as const, title: 'Escolha o melhor corre', body: 'Compare estabelecimentos por demanda e distância até você e trace a rota mais curta.' },
  { icon: 'notifications' as const, title: 'Receba alertas na hora certa', body: 'Avisos de regiões movimentadas e horários de pico, com botão direto para o mapa.' },
];

export default function OnboardingScreen() {
  const { colors } = useTheme();
  const [page, setPage] = useState(0);
  const finish = () => { void writeJSON(KEYS.onboarded, true); router.replace('/boas-vindas'); };
  const current = PAGES[page];
  return (
    <Screen edges={['top', 'bottom']}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.xl, paddingTop: spacing.lg }}>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {PAGES.map((_, i) => (
            <View key={i} style={{ width: i === page ? 24 : 8, height: 8, borderRadius: 4, backgroundColor: i === page ? colors.radar : colors.line }} />
          ))}
        </View>
        <Pressable onPress={finish} accessibilityRole="button"><Text style={{ fontFamily: fonts.bodySemi, fontSize: 15, color: colors.steel }}>Pular</Text></Pressable>
      </View>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.xl, paddingHorizontal: spacing.xl }}>
        {page === 0 ? <RadarLogo size={140} /> : (
          <View style={{ width: 140, height: 140, borderRadius: 70, backgroundColor: colors.greenTint, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name={current.icon} size={64} color={colors.radar} />
          </View>
        )}
        {page === 2 ? (
          <View style={{ borderRadius: radius.lg, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.carbon, padding: spacing.lg, gap: 4, alignSelf: 'stretch' }}>
            <Text style={{ fontFamily: fonts.bodySemi, fontSize: 15, color: colors.cloud }}>Paulista com potencial alto (estimado)</Text>
            <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.steel }}>Movimento acima do padrão • exemplo</Text>
          </View>
        ) : null}
        <Text style={{ fontFamily: fonts.display, fontSize: 30, color: colors.cloud, textAlign: 'center' }}>{current.title}</Text>
        <Text style={{ fontFamily: fonts.body, fontSize: 16, lineHeight: 24, color: colors.steel, textAlign: 'center', maxWidth: 330 }}>{current.body}</Text>
      </View>
      <View style={{ paddingHorizontal: spacing.xl, paddingBottom: spacing.xl }}>
        <PrimaryButton label={page === PAGES.length - 1 ? 'Começar' : 'Continuar'}
          onPress={() => (page === PAGES.length - 1 ? finish() : setPage(page + 1))} />
      </View>
    </Screen>
  );
}
