/**
 * NovaForge — Animation Variants
 *
 * Todos os variants seguem a metáfora de "dados entrando no painel":
 * - Sem bounces orgânicos ou springs suaves de consumer app
 * - Entradas por eixo X ou Y com duração precisa (dados de telemetria)
 * - Stagger calculado, não aleatório
 * - Glitch / flicker reservado para elementos de tag de sistema
 *
 * Importação: sempre lazy via `import { ... } from "@/lib/animation-variants"`
 * O Framer Motion em si é importado nos componentes via `import { motion } from "framer-motion"`
 */

import type { Variants, Transition } from "framer-motion";
import { DURATION, EASING } from "@/lib/design-tokens";

// ─── Transições Base ─────────────────────────────────────────────────────────

const transitionDataIn: Transition = {
  duration: DURATION.normal / 1000,
  ease: EASING.dataIn,
};

const transitionDataOut: Transition = {
  duration: DURATION.fast / 1000,
  ease: EASING.dataOut,
};

const transitionSlow: Transition = {
  duration: DURATION.slow / 1000,
  ease: EASING.dataIn,
};

const transitionCrawl: Transition = {
  duration: DURATION.crawl / 1000,
  ease: EASING.dataIn,
};

// ─── Fade — entrada de painéis e overlays ────────────────────────────────────

export const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: transitionDataIn,
  },
  exit: {
    opacity: 0,
    transition: transitionDataOut,
  },
};

// ─── Scan Line — dados entrando pela esquerda (readouts, labels) ─────────────

export const scanFromLeft: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: transitionDataIn,
  },
  exit: {
    opacity: 0,
    x: -16,
    transition: transitionDataOut,
  },
};

export const scanFromRight: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: transitionDataIn,
  },
  exit: {
    opacity: 0,
    x: 16,
    transition: transitionDataOut,
  },
};

// ─── Boot Sequence — entrada vertical de seções (top → base) ─────────────────

export const bootFromTop: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitionDataIn,
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: transitionDataOut,
  },
};

export const bootFromBottom: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitionDataIn,
  },
  exit: {
    opacity: 0,
    y: 12,
    transition: transitionDataOut,
  },
};

// ─── Stagger Container — agrupa filhos com delay calculado ───────────────────

/** Delay entre cada filho (segundos) */
const STAGGER_CHILD = DURATION.stagger / 1000; // 0.06s

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: STAGGER_CHILD,
      delayChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: STAGGER_CHILD / 2,
      staggerDirection: -1,
    },
  },
};

/** Item filho dentro de staggerContainer */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitionDataIn,
  },
  exit: {
    opacity: 0,
    y: 8,
    transition: transitionDataOut,
  },
};

// ─── HUD Panel — expansão de painel com clip-path ────────────────────────────
// Simula um painel de display orbital abrindo

export const hudPanelExpand: Variants = {
  hidden: {
    opacity: 0,
    clipPath: "inset(0% 100% 0% 0%)",
  },
  visible: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: transitionSlow,
  },
  exit: {
    opacity: 0,
    clipPath: "inset(0% 100% 0% 0%)",
    transition: transitionDataOut,
  },
};

/** Variante vertical — painel abrindo de cima para baixo */
export const hudPanelDrop: Variants = {
  hidden: {
    opacity: 0,
    clipPath: "inset(0% 0% 100% 0%)",
  },
  visible: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: transitionSlow,
  },
  exit: {
    opacity: 0,
    clipPath: "inset(0% 0% 100% 0%)",
    transition: transitionDataOut,
  },
};

// ─── Glitch Flicker — tags de sistema, status indicators ─────────────────────
// Usado com moderação: apenas em elementos SYS_ACTIVE e status online/offline

export const glitchFlicker: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: [0, 1, 0.4, 1, 0.7, 1],
    transition: {
      duration: 0.6,
      times: [0, 0.1, 0.2, 0.4, 0.6, 1],
      ease: "linear",
    },
  },
};

/** Pulso contínuo para status online (loop) */
export const pulseCyan = {
  animate: {
    opacity: [1, 0.4, 1],
    transition: {
      duration: 2.4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export const pulseMagma = {
  animate: {
    opacity: [1, 0.3, 1],
    transition: {
      duration: 1.6,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

// ─── Data Counter — números incrementando ao entrar na viewport ───────────────
// Usado nos readouts de telemetria (ex.: 2.400 MPa)

export const dataCounter: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: DURATION.slow / 1000,
      ease: EASING.confirm,
    },
  },
};

// ─── Grid Line Draw — linhas de 1px visíveis crescendo ───────────────────────

export const drawHorizontalLine: Variants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    transition: transitionSlow,
  },
};

export const drawVerticalLine: Variants = {
  hidden: { scaleY: 0, originY: 0 },
  visible: {
    scaleY: 1,
    transition: transitionSlow,
  },
};

// ─── Card Hover — micro-interação em painéis de dados ────────────────────────

export const cardHoverLift = {
  rest: {
    y: 0,
    boxShadow: "none",
    borderColor: "var(--border-hull)",
    transition: transitionDataOut,
  },
  hover: {
    y: -4,
    boxShadow: "0 0 20px var(--cyan-glow), 0 0 40px rgba(0,229,255,0.12)",
    borderColor: "var(--cyan)",
    transition: transitionDataIn,
  },
};

// ─── Hero Canvas Placeholder → WebGL ─────────────────────────────────────────
// SVG wireframe entra enquanto o WebGL carrega

export const canvasPlaceholderFade: Variants = {
  visible: { opacity: 1 },
  loaded: {
    opacity: 0,
    transition: { duration: 1.2, ease: EASING.dataOut },
  },
};

export const canvasWebGLReveal: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1.2, delay: 0.3, ease: EASING.dataIn },
  },
};

// ─── Page Transition — layout-level (App Router) ─────────────────────────────

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: transitionDataIn,
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: transitionDataOut,
  },
};

// ─── Scroll-Triggered Reveal (usado com whileInView) ─────────────────────────

export const revealOnScroll: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitionCrawl,
  },
};

/** Viewport config padrão para whileInView */
export const defaultViewport = {
  once: true,
  margin: "-80px",
} as const;

// ─── Utility: gera transition com delay customizado ───────────────────────────

export function withDelay(
  base: Transition,
  delayMs: number
): Transition {
  return { ...base, delay: delayMs / 1000 };
}

/** Delay escalonado para index de lista */
export function staggerDelay(index: number, baseDelayMs = 100): number {
  return baseDelayMs + index * DURATION.stagger;
}
