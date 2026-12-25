import { router } from 'expo-router';
import { useEffect } from 'react';
import { Text, View } from 'react-native';
import { RadarLogo, Screen } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { KEYS, readJSON } from '../services/storage';
import { fonts, spacing } from '../theme/tokens';

/** Tela 01 Splash do Figma. Decide a rota inicial pelo estado salvo. */
export default function SplashScreen() {
  const { colors } = useTheme();
  const { user, loading } = useAuth();
  useEffect(() => {
    if (loading) return;
    const t = setTimeout(async () => {
      if (user) { router.replace('/inicio'); return; }
      const onboarded = await readJSON<boolean>(KEYS.onboarded);
      router.replace(onboarded ? '/boas-vindas' : '/onboarding');
    }, 1400);
    return () => clearTimeout(t);
  }, [loading, user]);
  return (
    <Screen edges={['top', 'bottom']}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg, paddingHorizontal: spacing.xl }}>
        <RadarLogo size={96} />
        <Text style={{ fontFamily: fonts.display, fontSize: 34, letterSpacing: 2, color: colors.cloud }}>MOTO RADAR</Text>
        <Text style={{ fontFamily: fonts.body, fontSize: 16, lineHeight: 24, color: colors.steel, textAlign: 'center', maxWidth: 240 }}>
          Mais clareza na rua. Mais controle na sua rotina.
        </Text>
      </View>
    </Screen>
  );
}
