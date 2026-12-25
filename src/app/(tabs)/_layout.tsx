import { Ionicons } from '@expo/vector-icons';
import { TabList, Tabs, TabSlot, TabTrigger, type TabTriggerSlotProps } from 'expo-router/ui';
import type { ElementRef, Ref } from 'react';
import { Pressable, Text, View } from 'react-native';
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
  return (
    <Tabs style={{ flex: 1, minHeight: 0, minWidth: 0, flexDirection: 'column', backgroundColor: colors.night }}>
      <View style={{ flex: 1, minHeight: 0, minWidth: 0, overflow: 'hidden' }}>
        <TabSlot />
      </View>
      <TabList style={{
        flexDirection: 'row', flexShrink: 0, position: 'relative', backgroundColor: colors.carbon,
        borderTopWidth: 1, borderTopColor: colors.line,
        paddingTop: 8, paddingHorizontal: 12,
        paddingBottom: Math.max(insets.bottom, 10),
      }}>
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
