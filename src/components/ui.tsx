import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { forwardRef, useImperativeHandle, type ReactNode } from 'react';
import {
  ActivityIndicator, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View,
  type ScrollViewProps, type TextInputProps, type ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { demandColor, demandTint, fonts, radius, spacing } from '../theme/tokens';
import { DEMAND_LEVEL_LABEL, type DemandLevel } from '../types';

export function Screen({ children, edges = ['top'] }: { children: ReactNode; edges?: ('top' | 'bottom')[] }) {
  const { colors } = useTheme();
  // Web: sem altura travada — a tela cresce com o conteúdo e quem rola é
  // o documento (rolagem nativa do navegador). Nativo: altura cheia.
  const style: ViewStyle = Platform.OS === 'web'
    ? { flex: 1, backgroundColor: colors.night }
    : { flex: 1, minHeight: 0, height: '100%', backgroundColor: colors.night };
  return (
    <SafeAreaView edges={edges} style={style}>
      {children}
    </SafeAreaView>
  );
}

/**
 * Rolagem vertical das telas.
 * Nativo: ScrollView de verdade. Web: NÃO é container de rolagem — é uma
 * View comum que cresce com o conteúdo, e a rolagem é a do documento
 * (body). Container interno com overflow dentro de shell travado era o que
 * impedia o arrastar no Safari do iPhone. Horizontal continua ScrollView
 * nas duas plataformas (fileira de chips).
 */
export const AppScrollView = forwardRef<unknown, ScrollViewProps>(function AppScrollView(
  { horizontal, contentContainerStyle, style, children, ...props }, ref,
) {
  useImperativeHandle(ref, () => ({
    scrollToEnd: () => {
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
      }
    },
    scrollTo: (options?: { y?: number }) => {
      if (typeof window !== 'undefined') window.scrollTo({ top: options?.y ?? 0 });
    },
  }));

  if (Platform.OS !== 'web' || horizontal) {
    return (
      <ScrollView ref={ref as never} horizontal={horizontal} style={style} contentContainerStyle={contentContainerStyle} {...props}>
        {children}
      </ScrollView>
    );
  }
  return <View style={[{ flexDirection: 'column' }, contentContainerStyle]}>{children}</View>;
});

export function ScreenHeader({ title, subtitle, back = true }: { title: string; subtitle?: string; back?: boolean }) {
  const { colors } = useTheme();
  return (
    <View style={{ paddingHorizontal: spacing.xl, paddingTop: spacing.md, gap: spacing.sm }}>
      {back ? (
        <Pressable onPress={() => router.back()} accessibilityRole="button" accessibilityLabel="Voltar"
          style={{ alignSelf: 'flex-start', padding: 4, marginLeft: -4 }}>
          <Ionicons name="chevron-back" size={26} color={colors.cloud} />
        </Pressable>
      ) : null}
      <Text numberOfLines={2} style={{ fontFamily: fonts.display, fontSize: 25, lineHeight: 31, color: colors.cloud, letterSpacing: -0.4 }}>{title}</Text>
      {subtitle ? <Text style={{ fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.steel }}>{subtitle}</Text> : null}
    </View>
  );
}

export function RadarLogo({ size = 72 }: { size?: number }) {
  const { colors } = useTheme();
  const ring = (scale: number, opacity: number): ViewStyle => ({
    position: 'absolute', width: size * scale, height: size * scale,
    borderRadius: (size * scale) / 2, borderWidth: 2, borderColor: colors.radar, opacity,
  });
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={ring(1, 0.25)} /><View style={ring(0.68, 0.5)} /><View style={ring(0.38, 0.85)} />
      <View style={{ width: size * 0.16, height: size * 0.16, borderRadius: size * 0.08, backgroundColor: colors.mint }} />
      <View style={{ position: 'absolute', right: size * 0.08, top: size * 0.16, width: size * 0.14, height: size * 0.14, borderRadius: size * 0.07, backgroundColor: colors.amber }} />
    </View>
  );
}

export function PrimaryButton({ label, onPress, variant = 'primary', loading = false, disabled = false }: {
  label: string; onPress: () => void; variant?: 'primary' | 'ghost'; loading?: boolean; disabled?: boolean;
}) {
  const { colors } = useTheme();
  const off = disabled || loading;
  return (
    <Pressable onPress={onPress} disabled={off} accessibilityRole="button"
      style={({ pressed }) => [{
        borderRadius: radius.md, paddingVertical: 16, alignItems: 'center', justifyContent: 'center',
        backgroundColor: variant === 'primary' ? colors.radar : colors.carbon,
        borderWidth: variant === 'ghost' ? 1 : 0, borderColor: colors.line,
        opacity: off ? 0.55 : pressed ? 0.85 : 1,
      }]}>
      {loading
        ? <ActivityIndicator color={variant === 'primary' ? colors.onGreen : colors.radar} />
        : <Text style={{ fontFamily: fonts.displaySemi, fontSize: 16, color: variant === 'primary' ? colors.onGreen : colors.cloud }}>{label}</Text>}
    </Pressable>
  );
}

export function Chip({ label, active = false, onPress }: { label: string; active?: boolean; onPress?: () => void }) {
  const { colors } = useTheme();
  return (
    <Pressable onPress={onPress} disabled={!onPress} accessibilityRole={onPress ? 'button' : undefined}
      style={{
        borderRadius: radius.pill, borderWidth: 1, paddingHorizontal: 14, paddingVertical: 8,
        borderColor: active ? colors.radar : colors.line,
        backgroundColor: active ? colors.radar : colors.carbon,
      }}>
      <Text style={{ fontFamily: fonts.bodySemi, fontSize: 13, color: active ? colors.onGreen : colors.steel }}>{label}</Text>
    </Pressable>
  );
}

export function DemandPill({ level }: { level: DemandLevel }) {
  const { colors } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 5, alignSelf: 'flex-start', backgroundColor: demandTint(colors, level) }}>
      <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: demandColor(colors, level) }} />
      <Text style={{ fontFamily: fonts.bodySemi, fontSize: 12, color: demandColor(colors, level) }}>
        Demanda {DEMAND_LEVEL_LABEL[level].toLowerCase()}
      </Text>
    </View>
  );
}

export function SimulatedBadge({ label = 'Dados simulados' }: { label?: string }) {
  const { colors } = useTheme();
  return (
    <View style={{ borderRadius: radius.pill, backgroundColor: colors.amberTint, paddingHorizontal: 10, paddingVertical: 5, alignSelf: 'flex-start' }}>
      <Text style={{ fontFamily: fonts.bodySemi, fontSize: 11, color: colors.amber }}>{label}</Text>
    </View>
  );
}

export function Field({ label, error, ...props }: { label: string; error?: string } & TextInputProps) {
  const { colors } = useTheme();
  return (
    <View style={{ gap: spacing.sm }}>
      <Text style={{ fontFamily: fonts.bodySemi, fontSize: 14, color: colors.cloud }}>{label}</Text>
      <TextInput placeholderTextColor={colors.steel} {...props}
        style={{
          borderRadius: radius.md, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 14,
          borderColor: error ? colors.pulse : colors.line, backgroundColor: colors.raised,
          color: colors.cloud, fontFamily: fonts.body, fontSize: 16,
        }} />
      {error ? <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.pulse }}>{error}</Text> : null}
    </View>
  );
}

export function Card({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  const { colors } = useTheme();
  return (
    <View style={[{ borderRadius: radius.lg, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.carbon, padding: spacing.lg }, style]}>
      {children}
    </View>
  );
}

export function SectionTitle({ children }: { children: string }) {
  const { colors } = useTheme();
  return <Text style={{ fontFamily: fonts.bodyBold, fontSize: 12, letterSpacing: 1.1, color: colors.steel, flexShrink: 1 }}>{children}</Text>;
}

export function EmptyState({ icon, title, body, actionLabel, onAction }: {
  icon: keyof typeof Ionicons.glyphMap; title: string; body: string; actionLabel?: string; onAction?: () => void;
}) {
  const { colors } = useTheme();
  return (
    <View style={{ alignItems: 'center', gap: spacing.md, padding: spacing.xl }}>
      <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: colors.raised, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={icon} size={32} color={colors.steel} />
      </View>
      <Text style={{ fontFamily: fonts.displaySemi, fontSize: 18, color: colors.cloud, textAlign: 'center' }}>{title}</Text>
      <Text style={{ fontFamily: fonts.body, fontSize: 14, lineHeight: 21, color: colors.steel, textAlign: 'center' }}>{body}</Text>
      {actionLabel && onAction ? <PrimaryButton label={actionLabel} onPress={onAction} /> : null}
    </View>
  );
}

export function Skeleton({ height = 88 }: { height?: number }) {
  const { colors } = useTheme();
  return <View style={{ height, borderRadius: radius.lg, backgroundColor: colors.raised, opacity: 0.65 }} />;
}

export const screenStyles = StyleSheet.create({
  content: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, gap: spacing.lg },
});
