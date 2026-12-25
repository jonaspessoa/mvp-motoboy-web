import AsyncStorage from '@react-native-async-storage/async-storage';

export async function readJSON<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch { return null; }
}
export async function writeJSON(key: string, value: unknown): Promise<void> {
  try { await AsyncStorage.setItem(key, JSON.stringify(value)); } catch { /* persistência é best-effort */ }
}
export async function removeKey(key: string): Promise<void> {
  try { await AsyncStorage.removeItem(key); } catch { /* idem */ }
}
export const KEYS = {
  themeMode: 'motoradar:theme-mode',
  user: 'motoradar:user',
  onboarded: 'motoradar:onboarded',
  prefs: 'motoradar:prefs',
  readNotifications: 'motoradar:notifications-read',
  rating: 'motoradar:rating',
  helpMessages: 'motoradar:help-messages',
} as const;
