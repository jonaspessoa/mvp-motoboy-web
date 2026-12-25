import { router } from 'expo-router';
import { Text, View } from 'react-native';
import { PrimaryButton, RadarLogo, Screen, SimulatedBadge } from '../components/ui';
import { useTheme } from '../context/ThemeContext';
import { fonts, spacing } from '../theme/tokens';

/** Tela 05 Boas-vindas do Figma. */
export default function WelcomeScreen() {
  const { colors } = useTheme();
  return (
    <Screen edges={['top', 'bottom']}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg, paddingHorizontal: spacing.xl }}>
        <RadarLogo size={120} />
        <Text style={{ fontFamily: fonts.display, fontSize: 34, color: colors.cloud, textAlign: 'center' }}>Encontre seu próximo corre.</Text>
        <Text style={{ fontFamily: fonts.body, fontSize: 16, lineHeight: 24, color: colors.steel, textAlign: 'center', maxWidth: 330 }}>
          Veja as regiões com maior potencial, compare lojas e chegue lá pelo caminho mais curto.
        </Text>
        <SimulatedBadge label="Demanda estimada • dados simulados" />
      </View>
      <View style={{ gap: spacing.md, paddingHorizontal: spacing.xl, paddingBottom: spacing.xl }}>
        <PrimaryButton label="Entrar" onPress={() => router.push('/login')} />
        <PrimaryButton label="Criar conta" variant="ghost" onPress={() => router.push('/cadastro')} />
      </View>
    </Screen>
  );
}
