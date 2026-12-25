import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { User } from '../types';
import { KEYS, readJSON, removeKey, writeJSON } from '../services/storage';

/**
 * Autenticação DEMONSTRATIVA local (sem backend): guarda nome/e-mail
 * no aparelho só para personalizar a experiência. Não é login real —
 * a integração depende do App-Motoboy-Back.
 */
interface AuthValue {
  user: User | null;
  loading: boolean;
  signIn: (nome: string, email: string) => void;
  signOut: () => void;
}
const AuthContext = createContext<AuthValue>({ user: null, loading: true, signIn: () => {}, signOut: () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    readJSON<User>(KEYS.user).then((u) => { setUser(u); setLoading(false); });
  }, []);
  const signIn = useCallback((nome: string, email: string) => {
    const u = { nome, email };
    setUser(u);
    void writeJSON(KEYS.user, u);
  }, []);
  const signOut = useCallback(() => { setUser(null); void removeKey(KEYS.user); }, []);
  const value = useMemo(() => ({ user, loading, signIn, signOut }), [user, loading, signIn, signOut]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() { return useContext(AuthContext); }
