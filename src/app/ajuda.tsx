import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from 'react-native';
import { Chip, Screen, ScreenHeader, SectionTitle, AppScrollView } from '../components/ui';
import { useTheme } from '../context/ThemeContext';
import { KEYS, readJSON, writeJSON } from '../services/storage';
import { fonts, radius, spacing } from '../theme/tokens';

interface Msg { de: 'voce' | 'assistente'; texto: string }

const RESPOSTAS: { chaves: string[]; resposta: string }[] = [
  { chaves: ['pico', 'horário', 'horario'], resposta: 'Claro. A tela de movimento mostra o potencial estimado por faixa de 1 hora e separa os sinais recentes do restante. Os picos mais fortes costumam ser 11h–14h e 18h–21h (estimado).' },
  { chaves: ['demanda', 'simulado', 'real', 'dado'], resposta: 'Nesta versão, o potencial de demanda é estimado com dados simulados e sempre rotulado. Mapa, sua localização, distâncias e rotas são reais (OpenStreetMap/OSRM).' },
  { chaves: ['rota', 'chegar', 'caminho'], resposta: 'Na tela de Rotas eficientes você vê a distância e o tempo reais até as lojas com maior potencial, calculados sobre ruas reais. Toque numa loja para ver a rota no mapa.' },
  { chaves: ['localização', 'localizacao', 'gps', 'permissão', 'permissao'], resposta: 'A localização é usada só para distância e rota. Se negou a permissão, libere nos ajustes do aparelho em Privacidade > Localização > Expo Go.' },
  { chaves: ['tema', 'claro', 'escuro'], resposta: 'Em Perfil e preferências > Aparência você escolhe tema claro, escuro ou seguir o sistema. A escolha fica salva no aparelho.' },
];

function responder(pergunta: string): string {
  const q = pergunta.toLowerCase();
  const hit = RESPOSTAS.find((r) => r.chaves.some((c) => q.includes(c)));
  return hit?.resposta ?? 'Entendi. Nesta versão demonstrativa eu respondo sobre horários de pico, demanda, rotas, localização e tema. Casos complexos seguem para o suporte humano.';
}

const SUGESTOES = ['Quero entender os horários de pico.', 'Os dados de demanda são reais?', 'Como funciona a rota até a loja?', 'Como mudo o tema do app?'];

/** Tela 19 Central de ajuda do Figma (assistente demonstrativo local). */
export default function HelpScreen() {
  const { colors } = useTheme();
  const [messages, setMessages] = useState<Msg[]>([
    { de: 'assistente', texto: 'Oi! Como posso ajudar você hoje?' },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<{ scrollToEnd: (o: { animated: boolean }) => void } | null>(null);

  useEffect(() => {
    readJSON<Msg[]>(KEYS.helpMessages).then((m) => { if (m && m.length) setMessages(m); });
  }, []);

  const send = (texto: string) => {
    const clean = texto.trim();
    if (!clean) return;
    const next: Msg[] = [...messages, { de: 'voce', texto: clean }, { de: 'assistente', texto: responder(clean) }];
    setMessages(next);
    void writeJSON(KEYS.helpMessages, next);
    setInput('');
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 80);
  };

  return (
    <Screen>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScreenHeader title="Central de ajuda" subtitle="Atendimento rápido quando você precisar." />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.xl, paddingTop: spacing.md }}>
          <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: colors.radar }} />
          <Text style={{ fontFamily: fonts.bodySemi, fontSize: 14, color: colors.cloud }}>Assistente Moto</Text>
          <Text style={{ fontFamily: fonts.body, fontSize: 13, color: colors.steel }}>Online • posso ajudar com o app</Text>
        </View>
        <AppScrollView style={{ flex: 1, minHeight: 0, height: '100%' }} showsVerticalScrollIndicator={false} ref={(r) => { scrollRef.current = r as typeof scrollRef.current; }} contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingVertical: spacing.lg, gap: spacing.md }}>
          {messages.map((m, i) => (
            <View key={i} style={{
              alignSelf: m.de === 'voce' ? 'flex-end' : 'flex-start', maxWidth: '85%',
              borderRadius: radius.lg, padding: spacing.md,
              backgroundColor: m.de === 'voce' ? colors.radar : colors.carbon,
              borderWidth: m.de === 'voce' ? 0 : 1, borderColor: colors.line,
            }}>
              <Text style={{ fontFamily: fonts.body, fontSize: 14, lineHeight: 20, color: m.de === 'voce' ? colors.onGreen : colors.cloud }}>{m.texto}</Text>
            </View>
          ))}
          <SectionTitle>SUGESTÕES RÁPIDAS</SectionTitle>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }}>
            {SUGESTOES.map((s) => <Chip key={s} label={s} onPress={() => send(s)} />)}
          </View>
        </AppScrollView>
        <View style={{ paddingHorizontal: spacing.xl, paddingBottom: spacing.lg, gap: spacing.sm }}>
          <View style={{ flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }}>
            <TextInput value={input} onChangeText={setInput} onSubmitEditing={() => send(input)}
              placeholder="Escreva sua mensagem…" placeholderTextColor={colors.steel}
              style={{ flex: 1, borderRadius: radius.pill, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.raised, paddingHorizontal: 18, paddingVertical: 13, fontFamily: fonts.body, fontSize: 15, color: colors.cloud }} />
            <Pressable onPress={() => send(input)} accessibilityRole="button" accessibilityLabel="Enviar"
              style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: colors.radar, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="send" size={20} color={colors.onGreen} />
            </Pressable>
          </View>
          <Text style={{ fontFamily: fonts.body, fontSize: 12, color: colors.steel, textAlign: 'center' }}>
            A IA pode errar. Casos complexos seguem para o suporte humano.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}
