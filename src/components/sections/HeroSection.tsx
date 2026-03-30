"use client";

import { PlasmaCanvas }     from "./PlasmaCanvas";
import { HeadlineReveal }   from "./HeadlineReveal";
import { TelemetryStrip }   from "./TelemetryStrip";
import { Button, Badge }    from "@/components/ui";
import { cn }               from "@/lib/utils";
import type { Locale }      from "@/types";

// ── Content per locale ────────────────────────────────────────────────────────
const COPY = {
  pt: {
    lines: [
      "FORJA ORBITAL.",
      "PRECISÃO",
      "DE MISSÃO.",
    ],
    sub: "Usinagem de alta tolerância operada a 327.000 km da superfície. Materiais élitros, superligas e compósitos cerâmicos conformados sob gravidade zero com precisão de ±0,50 μm.",
    cta:     "Solicitar Orçamento",
    ctaGhost:"Ver Capacidades",
    badge:   "Em Operação",
  },
  en: {
    lines: [
      "ORBITAL FORGE.",
      "MISSION-GRADE",
      "PRECISION.",
    ],
    sub: "High-tolerance machining operated 327,000 km from surface. Elytron materials, superalloys and ceramic composites formed under zero gravity at ±0.50 μm precision.",
    cta:     "Request Quote",
    ctaGhost:"View Capabilities",
    badge:   "Operational",
  },
} satisfies Record<Locale, {
  lines:    string[];
  sub:      string;
  cta:      string;
  ctaGhost: string;
  badge:    string;
}>;

// ── System bar ────────────────────────────────────────────────────────────────
interface SystemBarProps {
  locale: Locale;
}

function SystemBar({ locale }: SystemBarProps) {
  const clearance = locale === "pt" ? "ACESSO: CONTRATANTE" : "CLEARANCE: CONTRACTOR";

  return (
    <div className="flex items-center gap-0 border-b border-hull w-full">
      {/* Left cluster */}
      <div className="flex items-center gap-4 px-6 py-3 border-r border-hull shrink-0">
        <Badge variant="online" dot />
        <span className="sys-tag">NOVAFORGE // SYS_ACTIVE</span>
      </div>

      <div className="flex items-center gap-4 px-6 py-3 border-r border-hull shrink-0">
        <span className="module-label">SECTOR-7G</span>
        <span className="module-label text-hull">|</span>
        <span className="module-label">NODE-003</span>
      </div>

      <div className="hidden md:flex items-center px-6 py-3 border-r border-hull shrink-0">
        <span className="module-label">STATION ANVIL-1</span>
      </div>

      {/* Right — pushes to end */}
      <div className="ml-auto flex items-center gap-3 px-6 py-3">
        <span className="module-label hidden lg:block">{clearance}</span>
        <Badge variant="sys">REV 4.1.0</Badge>
      </div>
    </div>
  );
}

// ── Canvas panel ──────────────────────────────────────────────────────────────
function CanvasPanel() {
  return (
    <div
      className={cn(
        "relative col-span-12 lg:col-span-5",
        "border-l border-hull",
        "min-h-[360px] lg:min-h-0",
        "bg-void"
      )}
    >
      {/* Corner tick marks */}
      <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-cyan opacity-50 z-10" />
      <span className="absolute top-0 right-0 w-4 h-4 border-t border-r border-cyan opacity-50 z-10" />
      <span className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-cyan opacity-50 z-10" />
      <span className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-cyan opacity-50 z-10" />

      {/* Module label */}
      <div className="absolute top-0 left-4 right-4 z-10 flex items-center justify-between py-2">
        <span className="module-label">PLASMA_CANVAS // WebGL</span>
        <span className="module-label text-magma">HOT_ZONE ACTIVE</span>
      </div>

      <PlasmaCanvas className="w-full h-full pt-6" />
    </div>
  );
}

// ── Content panel ─────────────────────────────────────────────────────────────
interface ContentPanelProps {
  locale: Locale;
}

function ContentPanel({ locale }: ContentPanelProps) {
  const copy = COPY[locale];

  return (
    <div
      className={cn(
        "col-span-12 lg:col-span-7",
        "flex flex-col justify-between",
        "px-6 md:px-10 lg:px-14",
        "py-12 lg:py-20",
        "min-h-[480px]"
      )}
    >
      {/* Top badge row */}
      <div className="flex items-center gap-3 mb-10">
        <div className="h-px flex-1 bg-hull max-w-8" />
        <Badge variant="cyan">{copy.badge}</Badge>
        <div className="h-px bg-hull w-3" />
        <span className="module-label">FORJA ORBITAL // CINTURÃO DE ASTEROIDES</span>
      </div>

      {/* Headline */}
      <div className="flex-1 flex flex-col justify-center gap-8">
        <HeadlineReveal
          lines={copy.lines}
          locale={locale}
          sizeClass="text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
          startDelay={120}
        />

        {/* Subheadline */}
        <p
          className={cn(
            "font-mono text-secondary leading-relaxed",
            "max-w-2xl text-sm md:text-base"
          )}
        >
          {copy.sub}
        </p>

        {/* Spec strip */}
        <div className="flex items-center gap-0 border border-hull w-fit">
          {[
            { k: "MAT",  v: "IN-718 / Ti-6Al-4V" },
            { k: "Ra",   v: "0.4 μm"              },
            { k: "CERT", v: "AS9100D"              },
          ].map(({ k, v }, i) => (
            <div
              key={i}
              className={cn(
                "flex flex-col px-4 py-2",
                i < 2 && "border-r border-hull"
              )}
            >
              <span className="module-label">{k}</span>
              <span className="font-numeric tabular-nums text-primary readout-value"
                style={{ fontSize: "0.8rem" }}
              >
                {v}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA row */}
      <div className="flex items-center gap-4 mt-12 flex-wrap">
        <Button variant="primary">{copy.cta}</Button>
        <Button variant="ghost">{copy.ctaGhost}</Button>

        {/* Vertical rule + annotation */}
        <div className="hidden lg:flex items-center gap-3 ml-2">
          <div className="w-px h-8 bg-hull" />
          <span className="module-label leading-snug">
            ISO 2768-f<br />DIN 7168
          </span>
        </div>
      </div>
    </div>
  );
}

// ── HeroSection ───────────────────────────────────────────────────────────────
interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  return (
    <section
      className="relative w-full bg-void border-b border-hull"
      aria-labelledby="hero-headline"
    >
      {/* Grid lines — 1px vertical decorative */}
      <div className="pointer-events-none absolute inset-0 z-0 hidden lg:grid grid-cols-12">
        {Array.from({ length: 11 }, (_, i) => (
          <div key={i} className="col-span-1 border-r border-hull opacity-20" />
        ))}
      </div>

      {/* System bar — full width */}
      <SystemBar locale={locale} />

      {/* Main asymmetric grid */}
      <div className="relative z-10 grid grid-cols-12 w-full min-h-[600px] lg:min-h-[680px]">
        <ContentPanel locale={locale} />
        <CanvasPanel />
      </div>

      {/* Telemetry strip — full width base */}
      <TelemetryStrip locale={locale} />
    </section>
  );
}
