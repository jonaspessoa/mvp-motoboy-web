import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { darkColors, lightColors, type ThemeColors } from '../theme/tokens';
import { KEYS, readJSON, writeJSON } from '../services/storage';

export type ThemeMode = 'system' | 'light' | 'dark';

interface ThemeValue {
  colors: ThemeColors;
  mode: ThemeMode;
  resolved: 'light' | 'dark';
  setMode: (m: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeValue>({
  colors: darkColors, mode: 'system', resolved: 'dark', setMode: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>('system');
  useEffect(() => {
    readJSON<ThemeMode>(KEYS.themeMode).then((m) => { if (m) setModeState(m); });
  }, []);
  const setMode = useCallback((m: ThemeMode) => {
    setModeState(m);
    void writeJSON(KEYS.themeMode, m);
  }, []);
  const resolved: 'light' | 'dark' = mode === 'system' ? (system === 'light' ? 'light' : 'dark') : mode;
  const value = useMemo<ThemeValue>(() => ({
    colors: resolved === 'light' ? lightColors : darkColors,
    mode, resolved, setMode,
  }), [mode, resolved, setMode]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() { return useContext(ThemeContext); }
