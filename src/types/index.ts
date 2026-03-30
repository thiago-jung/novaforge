/**
 * NovaForge — Types
 * Strict TypeScript. Zero `any`.
 * Todos os tipos derivam da estrutura de mensagens i18n e design-tokens.
 */

// ─── Localização ──────────────────────────────────────────────────────────────

export type Locale = "pt" | "en";

export interface LocaleParams {
  params: Promise<{ locale: Locale }>;
}

// ─── Sistema / HUD ───────────────────────────────────────────────────────────

export type SystemStatus = "online" | "standby" | "critical" | "offline";

export interface SystemReadout {
  label: string;
  value: string;
  unit: string;
  status?: SystemStatus;
}

export interface TelemetryPanel {
  id: string;
  readouts: SystemReadout[];
  timestamp?: string;
}

// ─── Capacidades ─────────────────────────────────────────────────────────────

export interface CapabilitySpec {
  [key: string]: string;
}

export interface Capability {
  id: string;
  title: string;
  description: string;
  specs: CapabilitySpec;
}

// ─── Materiais ───────────────────────────────────────────────────────────────

export type MaterialStatus = "ESTOQUE" | "IN STOCK" | "SOB DEMANDA" | "ON DEMAND" | "RESTRITO" | "RESTRICTED";

export interface Material {
  id: string;
  name: string;
  tensile: string;
  tempMax: string;
  density: string;
  status: MaterialStatus;
}

// ─── Processo ────────────────────────────────────────────────────────────────

export interface ProcessPhase {
  id: string;
  title: string;
  description: string;
  duration: string;
  output: string;
}

// ─── Certificações ───────────────────────────────────────────────────────────

export interface Certification {
  id: string;
  code: string;
  title: string;
  scope: string;
  issuer: string;
  validUntil: string;
}

// ─── Métricas ────────────────────────────────────────────────────────────────

export interface MetricItem {
  label: string;
  value: string;
  unit: string;
  note: string;
}

// ─── Formulário de Contato ────────────────────────────────────────────────────

export type ProjectType = "structural" | "propulsion" | "thermal" | "precision" | "other";
export type UrgencyLevel = "standard" | "priority" | "critical";

export interface ContactFormData {
  company: string;
  name: string;
  email: string;
  projectType: ProjectType;
  urgency: UrgencyLevel;
  message: string;
}

export type FormStatus = "idle" | "submitting" | "success" | "error";

// ─── Navegação ───────────────────────────────────────────────────────────────

export interface NavLink {
  href: string;
  label: string;
  external?: boolean;
}

// ─── Hero ────────────────────────────────────────────────────────────────────

export interface HeroReadout {
  label: string;
  value: string;
  unit: string;
}

// ─── Canvas / WebGL ──────────────────────────────────────────────────────────

export type CanvasState = "placeholder" | "loading" | "ready" | "error";

export interface PlasmaCanvasProps {
  className?: string;
  onReady?: () => void;
}

// ─── Componentes Genéricos ───────────────────────────────────────────────────

export interface BaseProps {
  className?: string;
}

export interface SectionProps extends BaseProps {
  locale: Locale;
}

/** Props para elementos com tag de sistema HUD */
export interface HudTagProps extends BaseProps {
  tag: string;
  status?: SystemStatus;
  blink?: boolean;
}

/** Props para readout numérico individual */
export interface ReadoutProps extends BaseProps {
  label: string;
  value: string;
  unit?: string;
  highlight?: "cyan" | "magma" | "neutral";
  animateOnView?: boolean;
}

/** Props para linha de grid de 1px animada */
export interface GridLineProps extends BaseProps {
  axis: "horizontal" | "vertical";
  animateOnView?: boolean;
  delay?: number;
}
