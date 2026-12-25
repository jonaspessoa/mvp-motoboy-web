import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, Text, View } from 'react-native';
import { Field, PrimaryButton, Screen, ScreenHeader, SimulatedBadge, AppScrollView } from '../components/ui';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { fonts, spacing } from '../theme/tokens';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Tela 07 Cadastro do Figma. Conta demonstrativa local (sem backend). */
export default function RegisterScreen() {
  const { colors } = useTheme();
  const { signIn } = useAuth();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [aceite, setAceite] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const submit = () => {
    const e: Record<string, string> = {};
    if (nome.trim().length < 3) e.nome = 'Informe seu nome completo.';
    if (!EMAIL_RE.test(email.trim())) e.email = 'Informe um e-mail válido.';
    if (senha.length < 6) e.senha = 'A senha precisa ter pelo menos 6 caracteres.';
    if (!aceite) e.aceite = 'É preciso aceitar os termos para continuar.';
    setErrors(e);
    if (Object.keys(e).length) return;
    setLoading(true);
    setTimeout(() => {
      signIn(nome.trim(), email.trim().toLowerCase());
      router.replace('/permissao-localizacao');
    }, 600);
  };

  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <AppScrollView style={{ flex: 1, minHeight: 0, height: '100%' }} showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: spacing.lg, paddingBottom: spacing.xxl }}>
          <ScreenHeader title="Criar conta" subtitle="Leva menos de um minuto." />
          <View style={{ paddingHorizontal: spacing.xl, gap: spacing.lg }}>
            <SimulatedBadge label="Cadastro demonstrativo • sem backend" />
            <Field label="Nome completo" value={nome} onChangeText={setNome} error={errors.nome} placeholder="Seu nome" autoComplete="name" />
            <Field label="E-mail" value={email} onChangeText={setEmail} error={errors.email} placeholder="voce@email.com" keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
            <Field label="Senha" value={senha} onChangeText={setSenha} error={errors.senha} placeholder="Mínimo de 6 caracteres" secureTextEntry autoComplete="new-password" />
            <Pressable onPress={() => setAceite(!aceite)} accessibilityRole="checkbox" accessibilityState={{ checked: aceite }}
              style={{ flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' }}>
              <View style={{ width: 24, height: 24, borderRadius: 7, borderWidth: 1, borderColor: aceite ? colors.radar : colors.line, backgroundColor: aceite ? colors.radar : colors.raised, alignItems: 'center', justifyContent: 'center' }}>
                {aceite ? <Ionicons name="checkmark" size={16} color={colors.onGreen} /> : null}
              </View>
              <Text style={{ flex: 1, fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: colors.steel }}>
                Li e aceito os termos de uso e a política de privacidade.
              </Text>
            </Pressable>
            {errors.aceite ? <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.pulse }}>{errors.aceite}</Text> : null}
            <PrimaryButton label="Criar conta" onPress={submit} loading={loading} />
            <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6 }}>
              <Text style={{ fontFamily: fonts.body, fontSize: 14, color: colors.steel }}>Já tem conta?</Text>
              <Pressable onPress={() => router.push('/login')} accessibilityRole="button">
                <Text style={{ fontFamily: fonts.bodySemi, fontSize: 14, color: colors.mint }}>Entrar</Text>
              </Pressable>
            </View>
          </View>
        </AppScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
