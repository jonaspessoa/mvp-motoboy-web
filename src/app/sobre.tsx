import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { Card, PrimaryButton, RadarLogo, Screen, ScreenHeader, SectionTitle, AppScrollView } from '../components/ui';
import { useTheme } from '../context/ThemeContext';
import { KEYS, readJSON, writeJSON } from '../services/storage';
import { fonts, radius, spacing } from '../theme/tokens';

/** Tela 20 Sobre e avaliação do Figma (avaliação salva no aparelho). */
export default function AboutScreen() {
  const { colors } = useTheme();
  const [stars, setStars] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    readJSON<{ stars: number; feedback: string }>(KEYS.rating).then((r) => {
      if (r) { setStars(r.stars); setFeedback(r.feedback); }
    });
  }, []);
  const save = () => {
    void writeJSON(KEYS.rating, { stars, feedback });
    setSaved(true);
  };
  return (
    <Screen>
      <AppScrollView style={{ flex: 1, minHeight: 0, height: '100%' }} showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: spacing.lg, paddingBottom: spacing.xxl }}>
        <ScreenHeader title="Sobre o Moto Radar" subtitle="Informação para quem trabalha sobre duas rodas." />
        <View style={{ paddingHorizontal: spacing.xl, gap: spacing.lg }}>
          <Card style={{ alignItems: 'center', gap: spacing.sm }}>
            <RadarLogo size={84} />
            <Text style={{ fontFamily: fonts.bodyBold, fontSize: 12, letterSpacing: 2.4, color: colors.steel }}>MOTO RADAR</Text>
            <Text style={{ fontFamily: fonts.displaySemi, fontSize: 18, color: colors.cloud, textAlign: 'center' }}>
              A cidade em movimento. Você no controle.
            </Text>
          </Card>
          <SectionTitle>NOSSA HISTÓRIA</SectionTitle>
          <Text style={{ fontFamily: fonts.body, fontSize: 15, lineHeight: 23, color: colors.steel }}>
            O Moto Radar nasceu da ideia de transformar sinais da cidade em informação simples para entregadores: onde há movimento, quais horários merecem atenção e como chegar lá com mais clareza.
          </Text>
          <SectionTitle>NOSSA MISSÃO</SectionTitle>
          <Text style={{ fontFamily: fonts.body, fontSize: 15, lineHeight: 23, color: colors.steel }}>
            Apoiar decisões melhores na rotina de entrega, com transparência sobre os dados e respeito ao tempo de quem está na rua.
          </Text>
          <SectionTitle>COMO ESTÁ SENDO SUA EXPERIÊNCIA?</SectionTitle>
          <Card style={{ gap: spacing.md }}>
            <View style={{ flexDirection: 'row', justifyContent: 'center', gap: spacing.sm }}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Pressable key={n} onPress={() => { setStars(n); setSaved(false); }} accessibilityRole="button" accessibilityLabel={`${n} estrelas`}>
                  <Ionicons name={n <= stars ? 'star' : 'star-outline'} size={36} color={colors.amber} />
                </Pressable>
              ))}
            </View>
            <TextInput value={feedback} onChangeText={(t) => { setFeedback(t); setSaved(false); }} multiline
              placeholder="Sugestões ou dificuldades (opcional)" placeholderTextColor={colors.steel}
              style={{ borderRadius: radius.md, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.raised, padding: 14, minHeight: 84, textAlignVertical: 'top', fontFamily: fonts.body, fontSize: 15, color: colors.cloud }} />
            <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.steel }}>Sua opinião orienta melhorias contínuas.</Text>
            <PrimaryButton label={saved ? 'Avaliação salva' : 'Enviar avaliação'} onPress={save} disabled={stars === 0} />
            {saved ? (
              <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.mint, textAlign: 'center' }}>
                Obrigado! Avaliação salva neste aparelho (envio real depende do backend).
              </Text>
            ) : null}
          </Card>
        </View>
      </AppScrollView>
    </Screen>
  );
}
