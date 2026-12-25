import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, Text, View } from 'react-native';
import { Field, PrimaryButton, Screen, ScreenHeader, SimulatedBadge, AppScrollView } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { fonts, spacing } from '../theme/tokens';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Tela 06 Login do Figma. Auth demonstrativa local (sem backend). */
export default function LoginScreen() {
  const { colors } = useTheme();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [errors, setErrors] = useState<{ email?: string; senha?: string }>({});
  const [loading, setLoading] = useState(false);

  const submit = () => {
    const e: typeof errors = {};
    if (!EMAIL_RE.test(email.trim())) e.email = 'Informe um e-mail válido.';
    if (senha.length < 6) e.senha = 'A senha precisa ter pelo menos 6 caracteres.';
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    setTimeout(() => {
      const nome = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      signIn(nome, email.trim().toLowerCase());
      router.replace('/permissao-localizacao');
    }, 600);
  };

  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <AppScrollView style={{ flex: 1, minHeight: 0, height: '100%' }} showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: spacing.lg, paddingBottom: spacing.xxl }}>
          <ScreenHeader title="Entrar" subtitle="Acesse sua conta para ver a demanda perto de você." />
          <View style={{ paddingHorizontal: spacing.xl, gap: spacing.lg }}>
            <SimulatedBadge label="Login demonstrativo • sem backend" />
            <Field label="E-mail" value={email} onChangeText={setEmail} error={errors.email}
              placeholder="voce@email.com" keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
            <Field label="Senha" value={senha} onChangeText={setSenha} error={errors.senha}
              placeholder="Sua senha" secureTextEntry autoComplete="password" />
            <Pressable onPress={() => router.push('/recuperar-senha')} accessibilityRole="button" style={{ alignSelf: 'flex-end' }}>
              <Text style={{ fontFamily: fonts.bodySemi, fontSize: 14, color: colors.mint }}>Esqueceu a senha?</Text>
            </Pressable>
            <PrimaryButton label="Entrar" onPress={submit} loading={loading} />
            <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6 }}>
              <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.steel }}>Não tem conta?</Text>
              <Pressable onPress={() => router.push('/cadastro')} accessibilityRole="button">
                <Text style={{ fontFamily: fonts.bodySemi, fontSize: 14, color: colors.mint }}>Cadastre-se</Text>
              </Pressable>
            </View>
          </View>
        </AppScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
