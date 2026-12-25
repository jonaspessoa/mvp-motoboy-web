import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { Sora_600SemiBold, Sora_700Bold } from '@expo-google-fonts/sora';
import { useFonts } from 'expo-font';
import { Stack, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef } from 'react';
import { ActivityIndicator, Platform, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RadarLogo } from '../components/ui';
import { AuthProvider } from '../context/AuthContext';
import { ThemeProvider, useTheme } from '../context/ThemeContext';

const WEB_CSS = `
  html, body, #root {
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    height: var(--moto-radar-viewport-height, 100dvh);
    min-height: 0;
    margin: 0;
    padding: 0;
    background: #101715;
    overscroll-behavior: none;
  }

  body {
    overflow: hidden;
    -webkit-tap-highlight-color: transparent;
    -webkit-text-size-adjust: 100%;
  }

  #root {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  #root > div {
    display: flex;
    flex: 1 1 0%;
    flex-direction: column;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
  }

  /* Keep nested app screens shrinkable so their ScrollViews can own scrolling. */
  #root > div > div {
    min-width: 0;
    min-height: 0;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }

  *::-webkit-scrollbar {
    display: none;
    width: 0;
    height: 0;
  }

  input, textarea {
    font-size: 16px !important;
  }

  button, [role="button"] {
    cursor: pointer;
    user-select: none;
    -webkit-user-select: none;
  }

  img {
    user-select: none;
    -webkit-user-drag: none;
  }
`;

function useWebShell() {
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;

    const style = document.createElement('style');
    style.id = 'moto-radar-web-shell';
    style.textContent = WEB_CSS;
    document.head.appendChild(style);

    // Safari's visual viewport changes as its browser chrome expands/collapses.
    // Use the actually visible height instead of freezing the app at 100svh.
    const viewport = window.visualViewport;
    const updateViewportHeight = () => {
      const height = viewport?.height ?? window.innerHeight;
      document.documentElement.style.setProperty('--moto-radar-viewport-height', `${Math.round(height)}px`);
    };

    const meta = document.querySelector('meta[name="viewport"]');
    const previousViewport = meta?.getAttribute('content') ?? null;
    // Keep pinch-to-zoom available for accessibility; the 16px input rule prevents
    // Safari's automatic focus zoom without disabling user zoom globally.
    meta?.setAttribute('content', 'width=device-width, initial-scale=1, viewport-fit=cover');

    updateViewportHeight();
    viewport?.addEventListener('resize', updateViewportHeight);
    viewport?.addEventListener('scroll', updateViewportHeight);
    window.addEventListener('resize', updateViewportHeight);
    window.addEventListener('orientationchange', updateViewportHeight);

    return () => {
      viewport?.removeEventListener('resize', updateViewportHeight);
      viewport?.removeEventListener('scroll', updateViewportHeight);
      window.removeEventListener('resize', updateViewportHeight);
      window.removeEventListener('orientationchange', updateViewportHeight);
      if (previousViewport !== null) meta?.setAttribute('content', previousViewport);
      style.remove();
      document.documentElement.style.removeProperty('--moto-radar-viewport-height');
    };
  }, []);
}

function useWebRouteTransition() {
  const pathname = usePathname();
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
  useWebRouteTransition();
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
