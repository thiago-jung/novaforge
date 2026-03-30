"use client";

import { useTranslations } from "next-intl";
import type { Locale } from "@/types";
import { HeadlineReveal } from "@/components/sections/HeadlineReveal";
import { Badge } from "@/components/ui";
import { TelemetryStrip } from "@/components/sections/TelemetryStrip";

interface ServicosHeroProps {
  locale: Locale;
}

export function ServicosHero({ locale }: ServicosHeroProps) {
  const ns = locale === "pt" ? "servicos" : "services";
  const t = useTranslations(ns);

  return (
    <section className="w-full bg-void border-b border-hull py-24 relative overflow-hidden">
      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(var(--color-hull) 1px, transparent 1px), linear-gradient(90deg, var(--color-hull) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          opacity: 0.35,
        }}
      />

      {/* HUD corner brackets */}
      <span className="absolute top-6 left-6 w-6 h-6 border-t border-l border-cyan opacity-70" aria-hidden />
      <span className="absolute top-6 right-6 w-6 h-6 border-t border-r border-cyan opacity-70" aria-hidden />
      <span className="absolute bottom-6 left-6 w-6 h-6 border-b border-l border-cyan opacity-40" aria-hidden />
      <span className="absolute bottom-6 right-6 w-6 h-6 border-b border-r border-cyan opacity-40" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <Badge variant="sys" dot>NOVAFORGE // SYS_ACTIVE</Badge>
            <span className="hidden sm:block font-mono text-xs text-secondary tracking-widest uppercase">
              MODULE: CAPABILITIES
            </span>
          </div>
          <span className="font-numeric text-xs text-cyan tracking-widest">
            {t("hero.ref")}
          </span>
        </div>

        {/* Asymmetric layout: label left + headline right */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2.5fr] gap-8 lg:gap-16 items-end">
          {/* Left column — vertical label */}
          <div className="flex flex-col gap-6">
            <div className="module-label">{t("hero.module")}</div>
            <p className="font-mono text-sm text-secondary leading-relaxed max-w-xs">
              {t("hero.subtitle")}
            </p>
            <div className="flex flex-col gap-1">
              {(["cnc", "fiveAxis", "grinding", "edm"] as const).map((key) => (
                <div key={key} className="flex items-center gap-3 font-mono text-xs text-secondary">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan shrink-0" />
                  {t(`hero.services.${key}`)}
                </div>
              ))}
            </div>
          </div>

          {/* Right column — headline */}
          <div className="flex flex-col gap-6">
            <HeadlineReveal
              tag="h1"
              className="font-display text-5xl lg:text-7xl xl:text-8xl font-bold leading-tight text-primary uppercase tracking-tight"
            >
              {t("hero.headline")}
            </HeadlineReveal>
            <div className="flex items-center gap-8">
              <div className="flex flex-col">
                <span className="font-numeric text-3xl text-cyan">±0.001</span>
                <span className="font-mono text-xs text-secondary uppercase tracking-widest">mm tolerância mínima</span>
              </div>
              <div className="w-px h-12 bg-hull" />
              <div className="flex flex-col">
                <span className="font-numeric text-3xl text-primary">5</span>
                <span className="font-mono text-xs text-secondary uppercase tracking-widest">eixos simultâneos</span>
              </div>
              <div className="w-px h-12 bg-hull" />
              <div className="flex flex-col">
                <span className="font-numeric text-3xl text-magma">24K</span>
                <span className="font-mono text-xs text-secondary uppercase tracking-widest">RPM máx</span>
              </div>
            </div>
          </div>
        </div>

        {/* Telemetry strip */}
        <div className="mt-16 pt-8 border-t border-hull">
          <TelemetryStrip locale={locale} />
        </div>
      </div>
    </section>
  );
}
