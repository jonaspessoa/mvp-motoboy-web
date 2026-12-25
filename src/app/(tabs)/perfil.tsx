import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, Switch, Text, View } from 'react-native';
import { Card, Screen, SectionTitle, SimulatedBadge, AppScrollView } from '../../components/ui';
import { useAuth } from '../../context/AuthContext';
import { useTheme, type ThemeMode } from '../../context/ThemeContext';
import { KEYS, readJSON, writeJSON } from '../../services/storage';
import { fonts, radius, spacing } from '../../theme/tokens';

interface Prefs { alertas: boolean; resumo: boolean }

/** Tela 18 Perfil e preferências do Figma, com tema e preferências persistidos. */
export default function ProfileScreen() {
  const { colors, mode, setMode } = useTheme();
  const { user, signOut } = useAuth();
  const [prefs, setPrefs] = useState<Prefs>({ alertas: true, resumo: true });
  useEffect(() => { readJSON<Prefs>(KEYS.prefs).then((p) => { if (p) setPrefs(p); }); }, []);
  const updatePrefs = (next: Prefs) => { setPrefs(next); void writeJSON(KEYS.prefs, next); };
  const nome = user?.nome ?? 'Piloto';
  const themeOptions: { value: ThemeMode; label: string }[] = [
    { value: 'system', label: 'Sistema' }, { value: 'light', label: 'Claro' }, { value: 'dark', label: 'Escuro' },
  ];

  const row = (icon: keyof typeof Ionicons.glyphMap, title: string, subtitle: string, right: React.ReactNode, onPress?: () => void) => (
    <Pressable onPress={onPress} disabled={!onPress} accessibilityRole={onPress ? 'button' : undefined}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: 13, opacity: pressed ? 0.8 : 1 })}>
      <Ionicons name={icon} size={22} color={colors.radar} />
      <View style={{ flex: 1, gap: 1 }}>
        <Text style={{ fontFamily: fonts.bodySemi, fontSize: 15, color: colors.cloud }}>{title}</Text>
        <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.steel }}>{subtitle}</Text>
      </View>
      {right}
    </Pressable>
  );
  const chevron = <Ionicons name="chevron-forward" size={20} color={colors.steel} />;

  return (
    <Screen>
      <AppScrollView style={{ flex: 1, minHeight: 0, height: '100%' }} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, gap: spacing.lg }}>
        <Text numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85} style={{ fontFamily: fonts.display, fontSize: 24, lineHeight: 30, letterSpacing: -0.3, color: colors.cloud, paddingTop: spacing.md }}>Perfil e preferências</Text>
        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
            <View style={{ width: 58, height: 58, borderRadius: 29, backgroundColor: colors.greenTint, alignItems: 'center', justifyContent: 'center' }}>
              <Text style={{ fontFamily: fonts.display, fontSize: 24, color: colors.radar }}>{nome.charAt(0).toUpperCase()}</Text>
            </View>
            <View style={{ gap: 2, flex: 1 }}>
              <Text style={{ fontFamily: fonts.displaySemi, fontSize: 18, color: colors.cloud }}>{nome}</Text>
              <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.steel }}>{user?.email ?? 'sem conta'}</Text>
            </View>
          </View>
          <View style={{ marginTop: spacing.md }}><SimulatedBadge label="Conta demonstrativa local" /></View>
        </Card>

        <SectionTitle>NOTIFICAÇÕES</SectionTitle>
        <Card style={{ paddingVertical: 4 }}>
          {row('notifications-outline', 'Alertas de oportunidades', 'Avisos de regiões em alta',
            <Switch value={prefs.alertas} onValueChange={(v) => updatePrefs({ ...prefs, alertas: v })} trackColor={{ true: colors.radar, false: colors.line }} thumbColor={colors.cloud} />)}
          <View style={{ height: 1, backgroundColor: colors.line }} />
          {row('newspaper-outline', 'Resumo diário', 'Resumo de horários e regiões',
            <Switch value={prefs.resumo} onValueChange={(v) => updatePrefs({ ...prefs, resumo: v })} trackColor={{ true: colors.radar, false: colors.line }} thumbColor={colors.cloud} />)}
        </Card>

        <SectionTitle>APARÊNCIA</SectionTitle>
        <Card style={{ gap: spacing.md }}>
          <View style={{ gap: 1 }}>
            <Text style={{ fontFamily: fonts.bodySemi, fontSize: 15, color: colors.cloud }}>Tema do aplicativo</Text>
            <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.steel }}>Segue a aparência e o horário do aparelho.</Text>
          </View>
          <View style={{ flexDirection: 'row', backgroundColor: colors.raised, borderRadius: radius.pill, padding: 4 }}>
            {themeOptions.map((opt) => (
              <Pressable key={opt.value} onPress={() => setMode(opt.value)} accessibilityRole="button"
                style={{ flex: 1, borderRadius: radius.pill, paddingVertical: 9, alignItems: 'center', backgroundColor: mode === opt.value ? colors.radar : 'transparent' }}>
                <Text style={{ fontFamily: fonts.bodySemi, fontSize: 14, color: mode === opt.value ? colors.onGreen : colors.steel }}>{opt.label}</Text>
              </Pressable>
            ))}
          </View>
        </Card>

        <SectionTitle>SOBRE E SUPORTE</SectionTitle>
        <Card style={{ paddingVertical: 4 }}>
          {row('help-circle-outline', 'Central de ajuda', 'Assistente e perguntas frequentes', chevron, () => router.push('/ajuda'))}
          <View style={{ height: 1, backgroundColor: colors.line }} />
          {row('information-circle-outline', 'Sobre o Moto Radar', 'História, missão e avaliação', chevron, () => router.push('/sobre'))}
          <View style={{ height: 1, backgroundColor: colors.line }} />
          {row('star-outline', 'Avaliar o aplicativo', 'Conte como está sua experiência', chevron, () => router.push('/sobre'))}
        </Card>

        <Pressable onPress={() => { signOut(); router.replace('/boas-vindas'); }} accessibilityRole="button"
          style={({ pressed }) => ({ borderRadius: radius.lg, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.carbon, padding: spacing.lg, opacity: pressed ? 0.85 : 1 })}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
            <Ionicons name="log-out-outline" size={22} color={colors.pulse} />
            <Text style={{ fontFamily: fonts.bodySemi, fontSize: 15, color: colors.pulse }}>Sair da conta</Text>
          </View>
        </Pressable>
      </AppScrollView>
    </Screen>
  );
}
