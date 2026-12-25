import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Card, Chip, PrimaryButton, Screen, ScreenHeader, Skeleton, AppScrollView } from '../components/ui';
import { useTheme } from '../context/ThemeContext';
import { fonts, spacing } from '../theme/tokens';

type EstadoTipo = 'gps' | 'offline' | 'carregando' | 'erro' | 'insuficiente';

const TIPOS: { value: EstadoTipo; label: string }[] = [
  { value: 'gps', label: 'GPS' }, { value: 'offline', label: 'Offline' },
  { value: 'carregando', label: 'Carregando' }, { value: 'erro', label: 'Erro' },
  { value: 'insuficiente', label: 'Dados insuficientes' },
];

/**
 * Telas 21–25 do Figma: estados de exceção.
 * Acessível por deep link ?tipo=gps|offline|carregando|erro|insuficiente
 * e pelos fluxos reais (ex.: localização indisponível no Início).
 */
export default function StatesScreen() {
  const { colors } = useTheme();
  const params = useLocalSearchParams<{ tipo?: string }>();
  const initial = (TIPOS.some((t) => t.value === params.tipo) ? params.tipo : 'gps') as EstadoTipo;
  const [tipo, setTipo] = useState<EstadoTipo>(initial);
  const [retrying, setRetrying] = useState(false);
  useEffect(() => { setTipo(initial); }, [initial]);

  const retry = () => {
    setRetrying(true);
    setTimeout(() => { setRetrying(false); router.replace('/inicio'); }, 900);
  };

  const hero = (icon: keyof typeof Ionicons.glyphMap, title: string, body: string, tint: string) => (
    <View style={{ alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xl }}>
      <View style={{ width: 96, height: 96, borderRadius: 48, backgroundColor: tint, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={icon} size={44} color={colors.radar} />
      </View>
      <Text style={{ fontFamily: fonts.display, fontSize: 24, color: colors.cloud, textAlign: 'center' }}>{title}</Text>
      <Text style={{ fontFamily: fonts.body, fontSize: 15, lineHeight: 23, color: colors.steel, textAlign: 'center', maxWidth: 330 }}>{body}</Text>
    </View>
  );

  return (
    <Screen>
      <AppScrollView style={{ flex: 1, minHeight: 0, height: '100%' }} showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: spacing.lg, paddingBottom: spacing.xxl }}>
        <ScreenHeader title="Estados do app" subtitle="Como o Moto Radar se comporta quando algo sai do roteiro." />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: spacing.xl, gap: spacing.sm }}>
          {TIPOS.map((t) => (
            <Chip key={t.value} label={t.label} active={tipo === t.value} onPress={() => setTipo(t.value)} />
          ))}
        </ScrollView>
        <View style={{ paddingHorizontal: spacing.xl, gap: spacing.lg }}>
          {tipo === 'gps' ? (
            <>
              {hero('location-outline', 'Localização desativada',
                'Sem a sua posição não conseguimos mostrar o que está perto de você. Não vamos simular uma localização.', colors.amberTint)}
              <PrimaryButton label="Permitir localização" onPress={() => router.push('/permissao-localizacao')} />
              <PrimaryButton label="Continuar sem localização" variant="ghost" onPress={() => router.replace('/inicio')} />
            </>
          ) : null}
          {tipo === 'offline' ? (
            <>
              {hero('cloud-offline-outline', 'Você está offline',
                'Mostrando os últimos dados salvos, de 38 min atrás. Eles podem estar desatualizados.', colors.amberTint)}
              <Card style={{ gap: 4 }}>
                <Text style={{ fontFamily: fonts.bodyBold, fontSize: 11, letterSpacing: 1.2, color: colors.amber }}>EM CACHE • NÃO ATUALIZADO</Text>
                <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.steel }}>
                  Mapa e rotas precisam de conexão. Suas preferências e conta demonstrativa continuam no aparelho.
                </Text>
              </Card>
              <PrimaryButton label={retrying ? 'Reconectando…' : 'Tentar novamente'} onPress={retry} loading={retrying} />
            </>
          ) : null}
          {tipo === 'carregando' ? (
            <>
              <Text style={{ fontFamily: fonts.displaySemi, fontSize: 20, color: colors.cloud }}>Estabelecimentos</Text>
              <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.steel }}>Buscando sinais da região…</Text>
              <Skeleton height={120} /><Skeleton height={88} /><Skeleton height={88} /><Skeleton height={88} />
              <PrimaryButton label="Ver estabelecimentos" onPress={() => router.replace('/estabelecimentos')} />
            </>
          ) : null}
          {tipo === 'erro' ? (
            <>
              {hero('alert-circle-outline', 'Não foi possível carregar',
                'Algo falhou do nosso lado. Seus dados estão salvos. Tente novamente em instantes.', colors.redTint)}
              <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.steel, textAlign: 'center' }}>
                Código SRV-503 • registrado para a equipe
              </Text>
              <PrimaryButton label={retrying ? 'Tentando…' : 'Tentar novamente'} onPress={retry} loading={retrying} />
            </>
          ) : null}
          {tipo === 'insuficiente' ? (
            <>
              <Text style={{ fontFamily: fonts.displaySemi, fontSize: 20, color: colors.cloud }}>Paulista • Bela Vista</Text>
              {hero('stats-chart-outline', 'Ainda não há amostra suficiente para classificar esta região.',
                'Isso não significa baixa demanda.', colors.raised)}
              <View style={{ flexDirection: 'row', gap: spacing.md }}>
                <Card style={{ flex: 1, alignItems: 'center', gap: 2 }}>
                  <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.steel }}>Amostra</Text>
                  <Text style={{ fontFamily: fonts.display, fontSize: 26, color: colors.cloud }}>3</Text>
                  <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.steel }}>registros</Text>
                </Card>
                <Card style={{ flex: 1, alignItems: 'center', gap: 2 }}>
                  <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.steel }}>Atualizado</Text>
                  <Text style={{ fontFamily: fonts.display, fontSize: 26, color: colors.cloud }}>—</Text>
                  <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.steel }}>sem registro recente</Text>
                </Card>
              </View>
              <Pressable onPress={() => router.replace('/inicio')} accessibilityRole="button" style={{ alignItems: 'center' }}>
                <Text style={{ fontFamily: fonts.bodySemi, fontSize: 14, color: colors.mint }}>Ver outras regiões</Text>
              </Pressable>
            </>
          ) : null}
        </View>
      </AppScrollView>
    </Screen>
  );
}
