# MVP Motoboy Web — Moto Radar

Protótipo web navegável do **Moto Radar (App Motoboy)**, gerado a partir do
mesmo código do app mobile Expo. Objetivo: enviar um link na reunião e
qualquer pessoa da equipe abrir no celular ou no PC, sem instalar nada.

Implementação React Native + Expo + TypeScript das 25 telas do Figma
(tema escuro e claro), com mapa real, localização real e rotas reais.
O mapa abre em zoom de bairro (raio de poucos km em volta da posição ou
da região), não mostrando São Paulo inteira.

## Como rodar a versão web

```bash
npm install --legacy-peer-deps
npx expo start --web
```

Build de produção (o mesmo que a Vercel executa, configurado em
`vercel.json`):

```bash
npx expo export --platform web --output-dir dist-web
```

## Deploy na Vercel

O repositório já vem com `vercel.json`: install com
`npm install --legacy-peer-deps`, build com o export web do Expo e
`dist-web` como pasta publicada, com rewrite para SPA. Importar o repo
na Vercel é suficiente; cada push na `main` atualiza o link.

## Limitações honestas da web

- Mapa web é estático (tiles reais do OpenStreetMap, sem API key), sem
  arrastar/zoom; no app nativo ele é interativo.
- Localização depende da permissão do navegador.
- Login, cadastro, recuperação de senha, alertas e avaliação são
  demonstrativos locais, sem backend.
- Demanda, pedidos/hora e estabelecimentos são **simulados e rotulados**
  na interface. Não existe integração real com iFood/Keeta.

> **Demanda simulada.** Potencial, pedidos/hora e estabelecimentos são
> demonstrativos e rotulados na interface. Mapa (tiles padrão do OpenStreetMap, sem API key),
> localização do aparelho, rotas (OSRM) e busca de endereços (Nominatim)
> são reais. Conta e alertas são demonstrativos locais, sem backend.

## Como rodar (Expo Go)

```bash
npm install --legacy-peer-deps
npx expo start
```

Escaneie o QR code com o **Expo Go** (Android/iOS), celular e PC na mesma
rede Wi-Fi. Se a rede bloquear, use `npx expo start --tunnel`.
Verificação de tipos: `npm run typecheck`.

## O que tem

- **Entrada (01–09):** splash, onboarding 1–3, boas-vindas, login,
  cadastro, recuperar senha, permissão de localização real.
- **Principal (10–11):** início com mapa real e marcadores de regiões,
  detalhe da região com rota real até lá.
- **Estabelecimentos (12–14):** lista com busca/filtros, mapa real,
  detalhe com rota real e pontos de entrega.
- **Demanda e alertas (15–17):** rotas eficientes com distância/duração
  reais (OSRM) e busca de endereço (Nominatim), movimento por horário,
  notificações demonstrativas com leitura persistida.
- **Perfil e suporte (18–20):** preferências persistidas, tema
  claro/escuro/sistema persistido, central de ajuda, sobre e avaliação.
- **Exceções (21–25):** GPS indisponível, sem internet, carregando,
  erro de serviço, dados insuficientes (rota `estados?tipo=...`).

## Telas do app

Capturas reais do app rodando (Expo web, viewport mobile 390×844),
tema escuro como principal e amostra do tema claro no fim. Os dados de
demanda são demonstrativos e aparecem rotulados nas próprias telas;
mapa (OpenStreetMap), localização e rotas são reais.

| | | |
|---|---|---|
| <img src="docs/screenshots/01-splash.png" width="240" alt="01 · Splash"> | <img src="docs/screenshots/02-onboarding-1.png" width="240" alt="02 · Onboarding 1"> | <img src="docs/screenshots/03-onboarding-2.png" width="240" alt="03 · Onboarding 2"> |
| 01 · Splash | 02 · Onboarding 1 | 03 · Onboarding 2 |
| <img src="docs/screenshots/04-onboarding-3.png" width="240" alt="04 · Onboarding 3"> | <img src="docs/screenshots/05-boas-vindas.png" width="240" alt="05 · Boas-vindas"> | <img src="docs/screenshots/06-login.png" width="240" alt="06 · Login"> |
| 04 · Onboarding 3 | 05 · Boas-vindas | 06 · Login |
| <img src="docs/screenshots/07-cadastro.png" width="240" alt="07 · Cadastro"> | <img src="docs/screenshots/08-recuperar-senha.png" width="240" alt="08 · Recuperar senha"> | <img src="docs/screenshots/09-permissao-localizacao.png" width="240" alt="09 · Permissão de localização"> |
| 07 · Cadastro | 08 · Recuperar senha | 09 · Permissão de localização |
| <img src="docs/screenshots/10-inicio.png" width="240" alt="10 · Início (mapa de potencial)"> | <img src="docs/screenshots/11-regiao.png" width="240" alt="11 · Região"> | <img src="docs/screenshots/12-estabelecimentos-lista.png" width="240" alt="12 · Estabelecimentos — lista"> |
| 10 · Início (mapa de potencial) | 11 · Região | 12 · Estabelecimentos — lista |
| <img src="docs/screenshots/13-estabelecimentos-mapa.png" width="240" alt="13 · Estabelecimentos — mapa"> | <img src="docs/screenshots/14-estabelecimento.png" width="240" alt="14 · Estabelecimento"> | <img src="docs/screenshots/15-rotas.png" width="240" alt="15 · Rotas eficientes"> |
| 13 · Estabelecimentos — mapa | 14 · Estabelecimento | 15 · Rotas eficientes |
| <img src="docs/screenshots/16-movimento.png" width="240" alt="16 · Movimento por horário"> | <img src="docs/screenshots/17-notificacoes.png" width="240" alt="17 · Notificações"> | <img src="docs/screenshots/18-perfil.png" width="240" alt="18 · Perfil e preferências"> |
| 16 · Movimento por horário | 17 · Notificações | 18 · Perfil e preferências |
| <img src="docs/screenshots/19-ajuda.png" width="240" alt="19 · Central de ajuda"> | <img src="docs/screenshots/20-sobre.png" width="240" alt="20 · Sobre e avaliação"> | <img src="docs/screenshots/21-estado-gps-indisponivel.png" width="240" alt="21 · GPS indisponível"> |
| 19 · Central de ajuda | 20 · Sobre e avaliação | 21 · GPS indisponível |
| <img src="docs/screenshots/22-estado-sem-internet.png" width="240" alt="22 · Sem internet"> | <img src="docs/screenshots/23-estado-carregando.png" width="240" alt="23 · Carregando"> | <img src="docs/screenshots/24-estado-erro-servico.png" width="240" alt="24 · Erro de serviço"> |
| 22 · Sem internet | 23 · Carregando | 24 · Erro de serviço |
| <img src="docs/screenshots/25-estado-dados-insuficientes.png" width="240" alt="25 · Dados insuficientes"> | <img src="docs/screenshots/26-inicio-claro.png" width="240" alt="26 · Início — tema claro"> | <img src="docs/screenshots/27-perfil-claro.png" width="240" alt="27 · Perfil — tema claro"> |
| 25 · Dados insuficientes | 26 · Início — tema claro | 27 · Perfil — tema claro |

## Estrutura

```
src/
  app/            rotas (Expo Router): entrada, (tabs), regiao/[id],
                  estabelecimento/[id], rotas, movimento, ajuda, sobre, estados
  components/     ui.tsx (design system), RealMap.tsx (mapa real OSM nativo)
                  e RealMap.web.tsx (fallback web: tiles OSM estáticos)
  context/        AuthContext (demonstrativo) e ThemeContext (persistido)
  data/           regiões, estabelecimentos e alertas demonstrativos
  hooks/          useUserLocation (posição real, sem inventar)
  services/       demandService (simulado), location, routing (OSRM/Nominatim), storage
  theme/          tokens.ts (escuro + claro, mesmos nomes do Figma)
```

## Dependências de backend (pendentes)

Demanda real, cadastro/login real, envio de recuperação de senha,
push de alertas e envio de avaliação dependem do App-Motoboy-Back.
OSRM/Nominatim públicos não exigem API key; em produção, avaliar
instância própria ou provedor comercial pelos termos de uso.
