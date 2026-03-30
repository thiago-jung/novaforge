/**
 * NovaForge — Utils
 *
 * cn()        → merge de classes Tailwind sem conflito (clsx + tailwind-merge)
 * formatters  → dados técnicos reais exibidos nos readouts do HUD
 *               (MPa, K, μm, km, g-force, coordenadas orbitais)
 */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// ─── Class Name Merger ────────────────────────────────────────────────────────

/**
 * Combina classes Tailwind sem conflito.
 * Uso: cn("px-4 py-2", isActive && "bg-cyan", className)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// ─── Tipos de unidades técnicas ───────────────────────────────────────────────

export type PressureUnit = "MPa" | "GPa" | "kPa";
export type TemperatureUnit = "K" | "°C";
export type LengthUnit = "μm" | "mm" | "m" | "km";
export type MassUnit = "kg" | "t" | "Mt";

// ─── Formatadores de Telemetria ───────────────────────────────────────────────

/**
 * Formata pressão/resistência (MPa, GPa).
 * Ex.: formatPressure(2400) → "2.400 MPa"
 *      formatPressure(2400, "GPa") → "2,40 GPa"
 */
export function formatPressure(
  value: number,
  unit: PressureUnit = "MPa",
  locale = "pt-BR"
): string {
  const converted = unit === "GPa" ? value / 1000 : value;
  const decimals = unit === "GPa" ? 2 : 0;

  return `${new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(converted)} ${unit}`;
}

/**
 * Formata temperatura em Kelvin ou Celsius.
 * Ex.: formatTemperature(1873) → "1.873 K"
 *      formatTemperature(1873, "°C") → "1.600 °C"
 */
export function formatTemperature(
  valueK: number,
  unit: TemperatureUnit = "K",
  locale = "pt-BR"
): string {
  const converted = unit === "°C" ? valueK - 273.15 : valueK;

  return `${new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: unit === "°C" ? 1 : 0,
  }).format(converted)} ${unit}`;
}

/**
 * Formata tolerância de usinagem em μm ou mm.
 * Ex.: formatTolerance(0.5) → "±0,50 μm"
 *      formatTolerance(25, "mm") → "±0,025 mm"
 */
export function formatTolerance(
  valueμm: number,
  unit: LengthUnit = "μm",
  locale = "pt-BR"
): string {
  const converted = unit === "mm" ? valueμm / 1000 : valueμm;
  const decimals = unit === "mm" ? 3 : 2;

  return `±${new Intl.NumberFormat(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(converted)} ${unit}`;
}

/**
 * Formata altitude/distância orbital.
 * Ex.: formatAltitude(327000) → "327.000 km"
 */
export function formatAltitude(
  valueKm: number,
  locale = "pt-BR"
): string {
  return `${new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(valueKm)} km`;
}

/**
 * Formata aceleração em g-force.
 * Ex.: formatAcceleration(15) → "15,0 g"
 */
export function formatAcceleration(
  value: number,
  locale = "pt-BR"
): string {
  return `${new Intl.NumberFormat(locale, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value)} g`;
}

/**
 * Formata massa em kg, t (toneladas) ou Mt (megatoneladas).
 * Ex.: formatMass(4_800_000) → "4,80 Mt"
 */
export function formatMass(
  valueKg: number,
  locale = "pt-BR"
): string {
  if (valueKg >= 1_000_000_000) {
    const unit: MassUnit = "Mt";
    return `${new Intl.NumberFormat(locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(valueKg / 1_000_000_000)} ${unit}`;
  }
  if (valueKg >= 1_000) {
    const unit: MassUnit = "t";
    return `${new Intl.NumberFormat(locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(valueKg / 1_000)} ${unit}`;
  }
  const unit: MassUnit = "kg";
  return `${new Intl.NumberFormat(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(valueKg)} ${unit}`;
}

// ─── Formatadores de Sistema ──────────────────────────────────────────────────

/**
 * Formata ID de missão/lote com padding.
 * Ex.: formatBatchId(7) → "NF-0007"
 */
export function formatBatchId(id: number, prefix = "NF"): string {
  return `${prefix}-${String(id).padStart(4, "0")}`;
}

/**
 * Formata coordenadas de setor do Cinturão.
 * Ex.: formatSector("7G", 3) → "SECT-7G // NODE-003"
 */
export function formatSector(sector: string, node: number): string {
  return `SECT-${sector.toUpperCase()} // NODE-${String(node).padStart(3, "0")}`;
}

/**
 * Formata timestamp de telemetria no padrão HUD (UTC).
 * Ex.: formatTelemetryTime(new Date()) → "2387.094 // 14:32:07Z"
 */
export function formatTelemetryTime(date: Date): string {
  const year = date.getUTCFullYear();
  const dayOfYear = Math.floor(
    (date.getTime() - new Date(year, 0, 0).getTime()) / 86_400_000
  );
  const time = date.toISOString().slice(11, 19) + "Z";
  return `${year}.${String(dayOfYear).padStart(3, "0")} // ${time}`;
}

/**
 * Formata porcentagem de progresso com símbolo de readout.
 * Ex.: formatProgress(87.4) → "87.4%"
 */
export function formatProgress(value: number): string {
  return `${value.toFixed(1)}%`;
}

// ─── Utilitários Gerais ───────────────────────────────────────────────────────

/**
 * Clamp numérico.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Mapeia um valor de um range para outro (útil para animações de dados).
 * Ex.: lerp(0, 100, 0.5) → 50
 */
export function lerp(min: number, max: number, t: number): number {
  return min + (max - min) * clamp(t, 0, 1);
}

/**
 * Retorna true se o ambiente é browser (evita SSR issues com canvas/WebGL).
 */
export function isBrowser(): boolean {
  return typeof window !== "undefined";
}

/**
 * Gera um ID único com prefixo legível.
 * Ex.: uid("panel") → "panel-a3f9"
 */
export function uid(prefix = "nf"): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 6)}`;
}

/**
 * Slugifica texto para uso em IDs e ancoras.
 * Ex.: slugify("Forja Orbital") → "forja-orbital"
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
