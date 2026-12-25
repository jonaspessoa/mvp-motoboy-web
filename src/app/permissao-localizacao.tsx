import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { PrimaryButton, Screen } from '../components/ui';
import { useTheme } from '../context/ThemeContext';
import { requestPermission } from '../services/location';
import { fonts, spacing } from '../theme/tokens';

/** Tela 09 Permissão de localização do Figma (permissão real do aparelho). */
export default function LocationPermissionScreen() {
  const { colors } = useTheme();
  const [loading, setLoading] = useState(false);
  const [denied, setDenied] = useState(false);
  const allow = async () => {
    setLoading(true);
    const status = await requestPermission();
    setLoading(false);
    if (status === 'granted') router.replace('/inicio');
    else setDenied(true);
  };
  return (
    <Screen edges={['top', 'bottom']}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg, paddingHorizontal: spacing.xl }}>
        <View style={{ width: 120, height: 120, borderRadius: 60, backgroundColor: colors.greenTint, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="location" size={56} color={colors.radar} />
        </View>
        <Text style={{ fontFamily: fonts.display, fontSize: 28, color: colors.cloud, textAlign: 'center' }}>Permitir localização</Text>
        <Text style={{ fontFamily: fonts.body, fontSize: 16, lineHeight: 24, color: colors.steel, textAlign: 'center', maxWidth: 330 }}>
          Usamos sua posição apenas para calcular a distância até as lojas e sugerir a melhor rota.
        </Text>
        {denied ? (
          <Text style={{ fontFamily: fonts.body, fontSize: 14, lineHeight: 21, color: colors.amber, textAlign: 'center' }}>
            Permissão negada. Sem a sua posição, distâncias e rotas ficam indisponíveis — você pode liberar depois nos ajustes do aparelho.
          </Text>
        ) : null}
      </View>
      <View style={{ gap: spacing.md, paddingHorizontal: spacing.xl, paddingBottom: spacing.xl }}>
        <PrimaryButton label={denied ? 'Tentar novamente' : 'Permitir localização'} onPress={allow} loading={loading} />
        <PrimaryButton label="Continuar sem localização" variant="ghost" onPress={() => router.replace('/inicio')} />
      </View>
    </Screen>
  );
}
