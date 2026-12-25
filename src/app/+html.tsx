import { ScrollViewStyleReset } from 'expo-router/html';
import type { PropsWithChildren } from 'react';

/**
 * Shell web com sensação de app de celular: altura dinâmica real
 * (100dvh, sem corte pela barra do Safari), rolagem com inércia,
 * sem bounce da página, sem highlight de toque e sem zoom por
 * double-tap. O ScrollViewStyleReset do Expo Router garante que
 * as ScrollViews internas rolem em vez da página inteira.
 */
export default function Root({ children }: PropsWithChildren) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover"
        />
        <meta name="theme-color" content="#101715" />
        <ScrollViewStyleReset />
        <style
          dangerouslySetInnerHTML={{
            __html: `
              html, body, #root {
                height: 100%;
                height: 100dvh;
                margin: 0;
                padding: 0;
                background: #101715;
                overscroll-behavior: none;
              }
              body {
                position: fixed;
                inset: 0;
                overflow: hidden;
                -webkit-tap-highlight-color: transparent;
                -webkit-text-size-adjust: 100%;
                touch-action: manipulation;
                font-family: Inter, system-ui, sans-serif;
              }
              #root { display: flex; flex-direction: column; }
              #root > div { flex: 1; min-height: 0; }
              * {
                -webkit-overflow-scrolling: touch;
                scrollbar-width: none;
              }
              *::-webkit-scrollbar { display: none; width: 0; height: 0; }
              input, textarea { font-size: 16px !important; }
              button, [role="button"] { cursor: pointer; user-select: none; -webkit-user-select: none; }
              img { user-select: none; -webkit-user-drag: none; }
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
