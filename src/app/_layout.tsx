import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { Sora_600SemiBold, Sora_700Bold } from '@expo-google-fonts/sora';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, Platform, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RadarLogo } from '../components/ui';
import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider, useTheme } from '../context/ThemeContext';

const WEB_CSS = `
  html, body, #root { height: 100%; height: 100dvh; margin: 0; padding: 0; background: #101715; overscroll-behavior: none; }
  body { position: fixed; inset: 0; overflow: hidden; -webkit-tap-highlight-color: transparent; -webkit-text-size-adjust: 100%; touch-action: manipulation; }
  #root { display: flex; flex-direction: column; }
  #root > div { flex: 1; min-height: 0; }
  * { -webkit-overflow-scrolling: touch; scrollbar-width: none; }
  *::-webkit-scrollbar { display: none; width: 0; height: 0; }
  input, textarea { font-size: 16px !important; }
  button, [role="button"] { cursor: pointer; user-select: none; -webkit-user-select: none; }
  img { user-select: none; -webkit-user-drag: none; }
`;

function useWebShell() {
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    const style = document.createElement('style');
    style.id = 'moto-radar-web-shell';
    style.textContent = WEB_CSS;
    document.head.appendChild(style);
    const meta = document.querySelector('meta[name="viewport"]');
    meta?.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover');
    return () => { style.remove(); };
  }, []);
}

function Shell() {
  useWebShell();
  const { colors, resolved } = useTheme();
  return (
    <>
      <StatusBar style={resolved === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right', animationDuration: 240, gestureEnabled: true, contentStyle: { backgroundColor: colors.night } }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="boas-vindas" />
        <Stack.Screen name="login" />
        <Stack.Screen name="cadastro" />
        <Stack.Screen name="recuperar-senha" />
        <Stack.Screen name="permissao-localizacao" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="regiao/[id]" />
        <Stack.Screen name="estabelecimento/[id]" />
        <Stack.Screen name="rotas" />
        <Stack.Screen name="movimento" />
        <Stack.Screen name="ajuda" />
        <Stack.Screen name="sobre" />
        <Stack.Screen name="estados" />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Sora_600SemiBold, Sora_700Bold,
    Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold,
  });
  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, backgroundColor: '#101715', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
        <RadarLogo size={96} />
        <ActivityIndicator color="#00c781" />
      </View>
    );
  }
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <Shell />
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
