/**
 * NovaForge Indústrias Extraplanetárias
 * Design Tokens — Telemetria de Missão em Curso
 *
 * Paleta derivada do vácuo espacial:
 *   Void (preto absoluto) / Graphite (fundo secundário) /
 *   Cyan (interação) / Magma (alerta)
 *
 * REGRA: Qualquer superfície sobre #1A1D24 (Graphite)
 * OBRIGATORIAMENTE usa borda #2C3240 (Hull) para contraste.
 */

// ─── Cores Primitivas ────────────────────────────────────────────────────────

export const COLOR_PRIMITIVES = {
  // Base absoluta — fundo de página e hero
  void: "#05060A",

  // Fundo secundário — cards, painéis, sidebars
  graphite: "#1A1D24",

  // Bordas obrigatórias sobre graphite
  hull: "#2C3240",

  // Sub-bordas e linhas de grid (1px visíveis)
  grid: "#1E2230",

  // Ciano — interação, CTA, links ativos, readouts primários
  cyan: "#00E5FF",
  cyanDim: "#00B8CC",
  cyanGlow: "rgba(0, 229, 255, 0.15)",
  cyanGlowStrong: "rgba(0, 229, 255, 0.30)",

  // Magma — alertas, status crítico, destaques de atenção
  magma: "#FF6B1A",
  magmaDim: "#CC5514",
  magmaGlow: "rgba(255, 107, 26, 0.15)",

  // Neutros de texto
  textPrimary: "#E8EAF0",
  textSecondary: "#8892A4",
  textMuted: "#4A5568",
  textInverse: "#05060A",

  // Estado de sistema
  online: "#00FF88",
  warning: "#FFD600",
  offline: "#FF3B3B",
} as const;

export type ColorPrimitive = keyof typeof COLOR_PRIMITIVES;

// ─── CSS Custom Properties (espelha tokens → globals.css) ────────────────────

export const CSS_VARS = {
  // Backgrounds
  bgVoid: "var(--bg-void)",
  bgGraphite: "var(--bg-graphite)",

  // Borders
  borderHull: "var(--border-hull)",
  borderGrid: "var(--border-grid)",

  // Brand
  cyan: "var(--cyan)",
  cyanDim: "var(--cyan-dim)",
  cyanGlow: "var(--cyan-glow)",
  magma: "var(--magma)",
  magmaDim: "var(--magma-dim)",
  magmaGlow: "var(--magma-glow)",

  // Text
  textPrimary: "var(--text-primary)",
  textSecondary: "var(--text-secondary)",
  textMuted: "var(--text-muted)",

  // System
  online: "var(--sys-online)",
  warning: "var(--sys-warning)",
  offline: "var(--sys-offline)",

  // Typography
  fontDisplay: "var(--font-display)",
  fontMono: "var(--font-mono)",
  fontNumeric: "var(--font-numeric)",
} as const;

// ─── Tipografia ──────────────────────────────────────────────────────────────

export const TYPOGRAPHY = {
  /**
   * Rajdhani — Display e Headings
   * Caráter: militar/técnico, excelente legibilidade em peso semibold/bold
   */
  display: "var(--font-display)",

  /**
   * JetBrains Mono — Corpo de texto e dados técnicos
   * Caráter: monospaced de engenharia, ideal para MPa / K / μm
   */
  mono: "var(--font-mono)",

  /**
   * Orbitron — Números de destaque e tags de sistema
   * Caráter: sci-fi geométrico, usado com moderação em readouts
   */
  numeric: "var(--font-numeric)",
} as const;

// ─── Escala de Espaçamento (rem) ─────────────────────────────────────────────

export const SPACING = {
  px: "1px",
  0.5: "0.125rem",
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
  32: "8rem",
  // Seções desktop — mínimo py-24
  sectionY: "6rem",
  sectionYLg: "8rem",
} as const;

// ─── Breakpoints ─────────────────────────────────────────────────────────────

export const BREAKPOINTS = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

// ─── Z-Index ─────────────────────────────────────────────────────────────────

export const Z_INDEX = {
  base: 0,
  gridLines: 1,
  content: 10,
  overlay: 20,
  hud: 30,
  modal: 40,
  toast: 50,
  cursor: 100,
} as const;

// ─── Sombras / Glows ─────────────────────────────────────────────────────────

export const SHADOWS = {
  cyanSm: `0 0 8px ${COLOR_PRIMITIVES.cyanGlow}`,
  cyanMd: `0 0 20px ${COLOR_PRIMITIVES.cyanGlow}, 0 0 40px ${COLOR_PRIMITIVES.cyanGlowStrong}`,
  magmaSm: `0 0 8px ${COLOR_PRIMITIVES.magmaGlow}`,
  insetTop: `inset 0 1px 0 ${COLOR_PRIMITIVES.hull}`,
} as const;

// ─── Bordas ──────────────────────────────────────────────────────────────────

export const BORDERS = {
  // Regra: superfície graphite → borda hull obrigatória
  graphitePanel: `1px solid ${COLOR_PRIMITIVES.hull}`,
  gridLine: `1px solid ${COLOR_PRIMITIVES.grid}`,
  cyanActive: `1px solid ${COLOR_PRIMITIVES.cyan}`,
  magmaAlert: `1px solid ${COLOR_PRIMITIVES.magma}`,
} as const;

// ─── Duração de Animação (ms) ─────────────────────────────────────────────────

export const DURATION = {
  instant: 0,
  fast: 150,
  normal: 300,
  slow: 500,
  crawl: 800,
  // Stagger base para listas de readouts
  stagger: 60,
} as const;

// ─── Easing ──────────────────────────────────────────────────────────────────

export const EASING = {
  // Entradas de dados — sem suavidade excessiva, parecem sistemas reais
  dataIn: [0.0, 0.0, 0.2, 1.0] as [number, number, number, number],
  // Saídas limpas
  dataOut: [0.4, 0.0, 1.0, 1.0] as [number, number, number, number],
  // Confirmação de ação (micro-bounce técnico)
  confirm: [0.34, 1.56, 0.64, 1.0] as [number, number, number, number],
  // Spring padrão Framer
  spring: { type: "spring", stiffness: 300, damping: 30 } as const,
} as const;

// ─── Tags de Sistema ─────────────────────────────────────────────────────────

export const SYSTEM_TAGS = {
  brand: "NOVAFORGE",
  sysActive: "SYS_ACTIVE",
  sysVersion: "v4.7.2",
  buildId: "NF-ORB-2387",
  sector: "ASTEROID BELT // SECTOR-7G",
  clearance: "CLEARANCE: CONTRACTOR",
} as const;

// ─── Thresholds Técnicos (exibidos em readouts) ────────────────────────────────

export const TECHNICAL_SPECS = {
  // Resistência a tração (MPa)
  tensileStrengthMin: 890,
  tensileStrengthMax: 2400,
  // Temperatura de operação (K)
  operatingTempMin: 4,
  operatingTempMax: 1873,
  // Tolerância de usinagem (μm)
  machiningToleranceMin: 0.5,
  machiningToleranceMax: 25,
  // G de aceleração máxima suportada
  maxAcceleration: 15,
  // Altitude orbital (km)
  orbitalAltitude: 327000,
} as const;
