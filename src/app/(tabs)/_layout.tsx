import { Ionicons } from '@expo/vector-icons';
import { TabList, Tabs, TabSlot, TabTrigger, type TabTriggerSlotProps } from 'expo-router/ui';
import type { ElementRef, Ref } from 'react';
import { Platform, Pressable, Text, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';
import { fonts } from '../../theme/tokens';

type TabButtonProps = Omit<TabTriggerSlotProps, 'ref'> & {
  icon: keyof typeof Ionicons.glyphMap;
  ref?: Ref<ElementRef<typeof Pressable>>;
};

function TabButton({ icon, children, isFocused, ref, ...props }: TabButtonProps) {
  const { colors } = useTheme();
  return (
    <Pressable {...props} ref={ref} style={{ flex: 1, alignItems: 'center', gap: 3 }}>
      <View style={{ borderRadius: 999, paddingHorizontal: 18, paddingVertical: 3, backgroundColor: isFocused ? colors.greenTint : 'transparent' }}>
        <Ionicons name={icon} size={22} color={isFocused ? colors.radar : colors.steel} />
      </View>
      <Text style={{ fontFamily: fonts.bodySemi, fontSize: 12, color: isFocused ? colors.cloud : colors.steel }}>{children}</Text>
    </Pressable>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const isWeb = Platform.OS === 'web';
  // Web: o documento rola e o menu fica fixo no rodapé da janela
  // (position:fixed); o respiro embaixo do conteúdo evita o menu
  // cobrir o fim da tela. Nativo: coluna flex como antes.
  const tabsStyle: ViewStyle = isWeb
    ? { flex: 1, flexDirection: 'column', backgroundColor: colors.night }
    : { flex: 1, minHeight: 0, height: '100%', flexDirection: 'column', backgroundColor: colors.night };
  const tabListStyle = {
    flexDirection: 'row', flexShrink: 0, backgroundColor: colors.carbon,
    borderTopWidth: 1, borderTopColor: colors.line,
    paddingTop: 8, paddingHorizontal: 12,
    paddingBottom: Math.max(insets.bottom, 10),
    ...(isWeb
      ? { position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 50 }
      : { position: 'relative' }),
  } as ViewStyle;
  return (
    <Tabs style={tabsStyle}>
      <View style={isWeb ? { flex: 1, paddingBottom: 104 } : { flex: 1, minHeight: 0 }}>
        <TabSlot />
      </View>
      <TabList style={tabListStyle}>
        <TabTrigger name="inicio" href="/inicio" asChild>
          <TabButton icon="locate">Mapa</TabButton>
        </TabTrigger>
        <TabTrigger name="estabelecimentos" href="/estabelecimentos" asChild>
          <TabButton icon="grid">Explorar</TabButton>
        </TabTrigger>
        <TabTrigger name="notificacoes" href="/notificacoes" asChild>
          <TabButton icon="pulse">Atividade</TabButton>
        </TabTrigger>
        <TabTrigger name="perfil" href="/perfil" asChild>
          <TabButton icon="person">Perfil</TabButton>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}
