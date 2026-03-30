/**
 * NovaForge — Fonts
 *
 * Máximo 3 fontes (regra de performance do Documento de Intenção):
 *
 *   Rajdhani      → Display e Headings
 *                   Peso semibold/bold, caráter militar/técnico
 *
 *   JetBrains Mono → Corpo de texto e dados técnicos
 *                    Monospaced de engenharia — MPa, K, μm
 *
 *   Orbitron       → Números de destaque e tags de sistema
 *                    Sci-fi geométrico — usado com moderação
 *
 * Configuração via next/font/google com subsets mínimos e display: swap
 * para evitar FOIT (Flash of Invisible Text).
 *
 * CSS Variables injetadas no <html>:
 *   --font-display   → Rajdhani
 *   --font-mono      → JetBrains Mono
 *   --font-numeric   → Orbitron
 *
 * Uso nos componentes: className={fonts.variable} no layout raiz.
 */

import { Rajdhani, JetBrains_Mono, Orbitron } from "next/font/google";

// ─── Rajdhani — Display / Headings ───────────────────────────────────────────

export const fontDisplay = Rajdhani({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
  preload: true,
  fallback: ["system-ui", "sans-serif"],
});

// ─── JetBrains Mono — Corpo / Dados Técnicos ─────────────────────────────────

export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
  preload: true,
  fallback: ["ui-monospace", "Menlo", "monospace"],
});

// ─── Orbitron — Números / Tags de Sistema ────────────────────────────────────

export const fontNumeric = Orbitron({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-numeric",
  display: "swap",
  // Orbitron não precisa de preload agressivo — usado em poucos elementos
  preload: false,
  fallback: ["system-ui", "sans-serif"],
});

// ─── Export combinado para layout raiz ───────────────────────────────────────

/**
 * Concatene fontVariables.className no <html> do layout raiz:
 *
 * ```tsx
 * import { fontVariables } from "@/lib/fonts";
 *
 * export default function RootLayout({ children, params }) {
 *   return (
 *     <html className={fontVariables}>
 *       <body>{children}</body>
 *     </html>
 *   );
 * }
 * ```
 */
export const fontVariables = [
  fontDisplay.variable,
  fontMono.variable,
  fontNumeric.variable,
].join(" ");

// ─── Mapeamento semântico para uso em Tailwind / cn() ────────────────────────

/**
 * Classes Tailwind mapeadas às fontes.
 * Uso: className={FONT_CLASS.display}
 *
 * Requer que globals.css defina:
 *   .font-display { font-family: var(--font-display), system-ui, sans-serif; }
 *   .font-mono    { font-family: var(--font-mono), ui-monospace, monospace; }
 *   .font-numeric { font-family: var(--font-numeric), system-ui, sans-serif; }
 */
export const FONT_CLASS = {
  display: "font-display",
  mono: "font-mono",
  numeric: "font-numeric",
} as const;

export type FontClass = (typeof FONT_CLASS)[keyof typeof FONT_CLASS];
