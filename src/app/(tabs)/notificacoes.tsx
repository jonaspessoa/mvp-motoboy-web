import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { EmptyState, Screen, SectionTitle, SimulatedBadge, AppScrollView } from '../../components/ui';
import { useTheme } from '../../context/ThemeContext';
import { mockNotifications } from '../../data/establishments';
import { KEYS, readJSON, writeJSON } from '../../services/storage';
import { fonts, radius, spacing } from '../../theme/tokens';

/** Tela 17 Notificações do Figma (alertas demonstrativos, leitura persistida). */
export default function NotificationsScreen() {
  const { colors } = useTheme();
  const [read, setRead] = useState<string[]>([]);
  useEffect(() => { readJSON<string[]>(KEYS.readNotifications).then((r) => { if (r) setRead(r); }); }, []);
  const markRead = (id: string) => {
    const next = [...new Set([...read, id])];
    setRead(next);
    void writeJSON(KEYS.readNotifications, next);
  };
  const unread = mockNotifications.filter((n) => !read.includes(n.id)).length;
  return (
    <Screen>
      <AppScrollView style={{ flex: 1, minHeight: 0, height: '100%' }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, gap: spacing.lg }}>
        <View style={{ paddingTop: spacing.md, gap: 4 }}>
          <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85} style={{ fontFamily: fonts.display, fontSize: 24, lineHeight: 30, letterSpacing: -0.3, color: colors.cloud }}>Notificações</Text>
          <Text style={{ fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.steel }}>Alertas úteis para escolher onde rodar.</Text>
          <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center', marginTop: 6, flexWrap: 'wrap' }}>
            <SimulatedBadge label="Alertas demonstrativos • sem push real" />
            {unread > 0 ? <Text style={{ fontFamily: fonts.bodySemi, fontSize: 12, color: colors.mint }}>{unread} não lidas</Text> : null}
          </View>
        </View>
        {mockNotifications.length === 0 ? (
          <EmptyState icon="notifications-outline" title="Nenhum alerta por aqui" body="Quando uma região esquentar, o aviso aparece nesta tela." />
        ) : (['hoje', 'ontem'] as const).map((grupo) => (
          <View key={grupo} style={{ gap: spacing.md }}>
            <SectionTitle>{grupo.toUpperCase()}</SectionTitle>
            {mockNotifications.filter((n) => n.grupo === grupo).map((n) => {
              const isRead = read.includes(n.id);
              return (
                <Pressable key={n.id} accessibilityRole="button"
                  onPress={() => { markRead(n.id); if (n.regiaoId) router.push(`/regiao/${n.regiaoId}`); }}
                  style={({ pressed }) => ({
                    borderRadius: radius.lg, borderWidth: 1, borderColor: colors.line,
                    backgroundColor: colors.carbon, padding: spacing.lg, opacity: pressed ? 0.85 : isRead ? 0.65 : 1,
                  })}>
                  <View style={{ flexDirection: 'row', gap: spacing.md }}>
                    <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: colors.greenTint, alignItems: 'center', justifyContent: 'center' }}>
                      <Ionicons name="trending-up" size={21} color={colors.radar} />
                    </View>
                    <View style={{ flex: 1, gap: 3 }}>
                      <Text style={{ fontFamily: fonts.bodySemi, fontSize: 15, color: colors.cloud }}>{n.titulo}</Text>
                      <Text style={{ fontFamily: fonts.body, fontSize: 13, lineHeight: 19, color: colors.steel }}>{n.corpo}</Text>
                      <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.steel }}>{n.quando}{isRead ? ' • lida' : ''}</Text>
                    </View>
                    {!isRead ? <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: colors.radar, marginTop: 6 }} /> : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
        ))}
      </AppScrollView>
    </Screen>
  );
}
