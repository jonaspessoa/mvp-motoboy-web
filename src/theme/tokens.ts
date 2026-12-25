/**
 * Tokens do design system Moto Radar (Figma DPp7DOXkaARozpAHasFqie).
 * Dois conjuntos com os mesmos nomes semânticos, como no Figma:
 * "Moto Radar / Cores" (escuro) e "Moto Radar / Cores Claro".
 */
import type { DemandLevel } from '../types';

export interface ThemeColors {
  night: string; carbon: string; raised: string; line: string;
  radar: string; mint: string; cloud: string; steel: string;
  amber: string; pulse: string; greenTint: string; redTint: string;
  amberTint: string; onGreen: string;
}

export const darkColors: ThemeColors = {
  night: '#101715', carbon: '#19221f', raised: '#22302b', line: '#2a3631',
  radar: '#00c781', mint: '#8affc8', cloud: '#f1f5f3', steel: '#929e98',
  amber: '#f5b942', pulse: '#f05b62', greenTint: '#0e2e24',
  redTint: '#3a1d20', amberTint: '#3a2e14', onGreen: '#06130e',
};

export const lightColors: ThemeColors = {
  night: '#f1f5f3', carbon: '#ffffff', raised: '#e6ede9', line: '#d3ddd8',
  radar: '#00c781', mint: '#007f4f', cloud: '#101715', steel: '#5b6862',
  amber: '#c98200', pulse: '#d8434b', greenTint: '#ddf5ea',
  redTint: '#fbe3e5', amberTint: '#fbefd3', onGreen: '#06130e',
};

export const fonts = {
  display: 'Sora_700Bold', displaySemi: 'Sora_600SemiBold',
  body: 'Inter_400Regular', bodyMedium: 'Inter_500Medium',
  bodySemi: 'Inter_600SemiBold', bodyBold: 'Inter_700Bold',
} as const;

/** xl = margem horizontal padrão das telas (20pt, conferida em 390pt). */
export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 32 } as const;
export const radius = { sm: 10, md: 14, lg: 20, xl: 28, pill: 999 } as const;

export function demandColor(c: ThemeColors, level: DemandLevel): string {
  return level === 'alta' ? c.pulse : level === 'media' ? c.amber : c.radar;
}
export function demandTint(c: ThemeColors, level: DemandLevel): string {
  return level === 'alta' ? c.redTint : level === 'media' ? c.amberTint : c.greenTint;
}
