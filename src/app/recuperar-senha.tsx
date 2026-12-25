import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Text, View } from 'react-native';
import { Field, PrimaryButton, Screen, ScreenHeader, AppScrollView } from '../components/ui';
import { useTheme } from '../context/ThemeContext';
import { fonts, spacing } from '../theme/tokens';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Tela 08 Recuperar senha do Figma. Envio depende de backend. */
export default function RecoverScreen() {
  const { colors } = useTheme();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const submit = () => {
    if (!EMAIL_RE.test(email.trim())) { setError('Informe um e-mail válido.'); return; }
    setError(undefined); setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 700);
  };
  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <AppScrollView style={{ flex: 1, minHeight: 0, height: '100%' }} showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: spacing.lg }}>
          <ScreenHeader title="Recuperar senha" subtitle="Informe seu e-mail e enviaremos um link para criar uma nova senha." />
          <View style={{ paddingHorizontal: spacing.xl, gap: spacing.lg }}>
            {sent ? (
              <View style={{ alignItems: 'center', gap: spacing.md, paddingVertical: spacing.xl }}>
                <Ionicons name="mail-open" size={52} color={colors.radar} />
                <Text style={{ fontFamily: fonts.displaySemi, fontSize: 18, color: colors.cloud, textAlign: 'center' }}>Confira seu e-mail</Text>
                <Text style={{ fontFamily: fonts.body, fontSize: 14, lineHeight: 21, color: colors.steel, textAlign: 'center' }}>
                  Se houver uma conta para {email.trim()}, o link de recuperação chega em instantes.
                  Nesta versão demonstrativa nenhum e-mail é enviado de verdade — o envio depende do backend.
                </Text>
              </View>
            ) : (
              <>
                <Field label="E-mail" value={email} onChangeText={setEmail} error={error} placeholder="voce@email.com" keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
                <PrimaryButton label="Enviar link" onPress={submit} loading={loading} />
              </>
            )}
          </View>
        </AppScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
