import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { Sora_600SemiBold, Sora_700Bold } from '@expo-google-fonts/sora';
import { useFonts } from 'expo-font';
import { Slot, Stack, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef } from 'react';
import { ActivityIndicator, Platform, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RadarLogo } from '../components/ui';
import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider, useTheme } from '../context/ThemeContext';

// Web rola pelo DOCUMENTO, não por container interno: body livre,
// #root cresce com o conteúdo (min-height, nunca height travada) e
// nenhuma regra de overflow/touch-action segura o gesto vertical.
// Os !important vencem o reset "expo-reset" do HTML gerado, que trava
// html/body/#root em height:100% com body overflow:hidden.
const WEB_CSS = `
  html, body { height: auto !important; min-height: 100%; margin: 0; padding: 0; background: #101715; }
  body { overflow-x: hidden !important; overflow-y: auto !important; overscroll-behavior-y: auto; -webkit-tap-highlight-color: transparent; -webkit-text-size-adjust: 100%; touch-action: pan-x pan-y; }
  #root { display: flex; flex-direction: column; height: auto !important; min-height: 100svh; }
  #root > div { flex: 1 0 auto; display: flex; flex-direction: column; min-height: 0; }
  * { scrollbar-width: none; }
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
    meta?.setAttribute('content', 'width=device-width, initial-scale=1, viewport-fit=cover');
    return () => { style.remove(); };
  }, []);
}

function useWebRouteTransition(pathname: string) {
  const previousPath = useRef(pathname);
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const frame = window.requestAnimationFrame(() => {
      const screen = document.querySelector<HTMLElement>('#root > div');
      screen?.animate(
        [
          { opacity: 0.86, transform: 'translate3d(12px, 0, 0)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        ],
        { duration: 220, easing: 'cubic-bezier(.2,.75,.25,1)' },
      );
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);
}

function Shell() {
  useWebShell();
  const { colors, resolved } = useTheme();
  const pathname = usePathname();
  useWebRouteTransition(pathname);
  // Rolagem do documento persiste entre rotas; tela nova começa no topo.
  useEffect(() => {
    if (Platform.OS === 'web' && typeof window !== 'undefined') window.scrollTo(0, 0);
  }, [pathname]);
  if (Platform.OS === 'web') {
    // Sem Stack na web: o Card do Stack é absoluteFill e vem envolvido
    // num PanGestureHandler que põe touch-action:none no ancestral —
    // era essa estrutura que segurava o arrastar no iPhone. Slot
    // renderiza a rota atual no fluxo normal do documento; histórico
    // e router.back() seguem funcionando pelo navegador.
    return (
      <>
        <StatusBar style={resolved === 'dark' ? 'light' : 'dark'} />
        <Slot />
      </>
    );
  }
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
