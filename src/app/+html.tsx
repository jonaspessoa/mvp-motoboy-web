import { useServerDocumentContext } from 'expo-router/html';
import type { ReactNode } from 'react';

// HTML raiz da web SEM o ScrollViewStyleReset: aquele reset trava
// html/body/#root em height:100% e põe overflow:hidden no body, que é
// a estrutura de "shell de app" que impedia a rolagem no Safari do
// iPhone. Aqui quem rola é o documento, como numa página web normal;
// o menu inferior fica fixo por position:fixed no layout das abas.
export default function Root({ children }: { children: ReactNode }) {
  const { bodyAttributes, bodyNodes, htmlAttributes, headNodes } = useServerDocumentContext();
  return (
    <html lang="pt-BR" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no, viewport-fit=cover" />
        <style>{`
          html, body { height: auto; min-height: 100%; margin: 0; padding: 0; background: #101715; }
          body { overflow-x: hidden; overflow-y: auto; touch-action: pan-x pan-y; }
          #root { display: flex; flex-direction: column; min-height: 100svh; }
        `}</style>
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
