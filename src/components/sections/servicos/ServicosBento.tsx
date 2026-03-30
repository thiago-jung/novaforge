"use client";

import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import type { Locale } from "@/types";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/utils";
import { fadeUp, staggerContainer } from "@/lib/animation-variants";

const MotionDiv = dynamic(
  () => import("framer-motion").then((m) => m.motion.div),
  { ssr: false }
);

interface ServicosBentoProps {
  locale: Locale;
}

interface ServiceCardProps {
  tag: string;
  title: string;
  subtitle: string;
  tolerance: string;
  toleranceLabel: string;
  material: string;
  materialLabel: string;
  extra?: { label: string; value: string };
  specs: string[];
  accent?: "cyan" | "magma";
  large?: boolean;
  wide?: boolean;
  status?: string;
}

function ServiceCard({
  tag,
  title,
  subtitle,
  tolerance,
  toleranceLabel,
  material,
  materialLabel,
  extra,
  specs,
  accent = "cyan",
  large = false,
  wide = false,
  status = "NOMINAL",
}: ServiceCardProps) {
  const accentClass = accent === "magma" ? "text-magma border-magma" : "text-cyan border-cyan";
  const dotClass = accent === "magma" ? "bg-magma" : "bg-cyan";

  return (
    <MotionDiv
      variants={fadeUp}
      className={cn(
        "bg-graphite border border-hull flex flex-col justify-between",
        "relative overflow-hidden group",
        large ? "p-8" : "p-6",
        wide ? "col-span-2" : ""
      )}
    >
      {/* Corner mark */}
      <span
        className={cn(
          "absolute top-0 left-0 w-12 h-px",
          accent === "magma" ? "bg-magma" : "bg-cyan"
        )}
        aria-hidden
      />
      <span
        className={cn(
          "absolute top-0 left-0 w-px h-12",
          accent === "magma" ? "bg-magma" : "bg-cyan"
        )}
        aria-hidden
      />

      {/* Hover scan line */}
      <span
        className="absolute inset-x-0 top-0 h-px bg-cyan/20 translate-y-full group-hover:translate-y-[200%] transition-transform duration-700 ease-in-out pointer-events-none"
        aria-hidden
      />

      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className={cn("sys-tag", accentClass)}>{tag}</span>
            <h2
              className={cn(
                "font-display font-bold text-primary uppercase leading-tight mt-2",
                large ? "text-4xl lg:text-5xl" : "text-2xl lg:text-3xl"
              )}
            >
              {title}
            </h2>
            <p className="font-mono text-xs text-secondary mt-1 leading-relaxed max-w-xs">
              {subtitle}
            </p>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", dotClass)} />
            <span className="font-mono text-xs text-secondary">{status}</span>
          </div>
        </div>

        {/* Main metric */}
        <div className={cn("flex gap-6 pt-4 border-t border-hull", wide ? "flex-row" : "flex-col sm:flex-row")}>
          <div>
            <span className={cn("font-numeric leading-none", large ? "text-5xl" : "text-3xl", accentClass)}>
              {tolerance}
            </span>
            <p className="font-mono text-xs text-secondary mt-1 uppercase tracking-widest">{toleranceLabel}</p>
          </div>
          <div className={cn("flex flex-col justify-end", !wide && "sm:border-l sm:border-hull sm:pl-6")}>
            <span className="font-mono text-sm text-primary font-medium">{material}</span>
            <p className="font-mono text-xs text-secondary mt-0.5 uppercase tracking-widest">{materialLabel}</p>
          </div>
          {extra && (
            <div className="flex flex-col justify-end sm:border-l sm:border-hull sm:pl-6">
              <span className="font-mono text-sm text-primary font-medium">{extra.value}</span>
              <p className="font-mono text-xs text-secondary mt-0.5 uppercase tracking-widest">{extra.label}</p>
            </div>
          )}
        </div>
      </div>

      {/* Spec list */}
      <ul className="mt-6 pt-4 border-t border-hull grid grid-cols-1 gap-1.5">
        {specs.map((spec) => (
          <li key={spec} className="flex items-start gap-2 font-mono text-xs text-secondary">
            <span className={cn("mt-1.5 w-1 h-1 rounded-full shrink-0", dotClass)} />
            {spec}
          </li>
        ))}
      </ul>
    </MotionDiv>
  );
}

function StatPanel({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="bg-graphite border border-hull p-6 flex flex-col justify-between">
      <span className="module-label">{label}</span>
      <div className="mt-4">
        <span className="font-numeric text-4xl text-cyan block leading-none">{value}</span>
        <span className="font-mono text-xs text-secondary uppercase tracking-widest mt-1 block">{unit}</span>
      </div>
    </div>
  );
}

export function ServicosBento({ locale }: ServicosBentoProps) {
  const ns = locale === "pt" ? "servicos" : "services";
  const t = useTranslations(ns);

  return (
    <section className="w-full bg-void border-b border-hull py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <div className="w-8 h-px bg-cyan" />
            <span className="font-mono text-xs text-secondary uppercase tracking-widest">
              {t("bento.sectionLabel")}
            </span>
          </div>
          <Badge variant="online" dot>{t("bento.status")}</Badge>
        </div>

        {/*
          Asymmetric bento grid:
          Row 1: [CNC large, col-span-2] [Stats col]
          Row 2: [5-Axis]  [Grinding]
          Row 3: [EDM wide, col-span-3]
        */}
        <MotionDiv
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-px bg-hull"
        >
          {/* CNC Turning — large */}
          <div className="md:col-span-2">
            <ServiceCard
              tag={t("bento.cnc.tag")}
              title={t("bento.cnc.title")}
              subtitle={t("bento.cnc.subtitle")}
              tolerance="±0.005"
              toleranceLabel="mm tolerância"
              material="Ti-6Al-4V · Inconel 718 · 17-4 PH"
              materialLabel={t("bento.cnc.materialLabel")}
              extra={{ label: t("bento.cnc.extraLabel"), value: "⌀ 800mm / L 3000mm" }}
              specs={[
                t("bento.cnc.specs.0"),
                t("bento.cnc.specs.1"),
                t("bento.cnc.specs.2"),
                t("bento.cnc.specs.3"),
              ]}
              large
              status="NOMINAL"
            />
          </div>

          {/* Stat column */}
          <div className="flex flex-col gap-px bg-hull">
            <StatPanel label={t("bento.stats.parts.label")} value="12.4K" unit={t("bento.stats.parts.unit")} />
            <StatPanel label={t("bento.stats.uptime.label")} value="99.7" unit={t("bento.stats.uptime.unit")} />
            <StatPanel label={t("bento.stats.certs.label")} value="AS9100" unit={t("bento.stats.certs.unit")} />
          </div>

          {/* 5-Axis Milling */}
          <div className="md:col-span-1">
            <ServiceCard
              tag={t("bento.fiveAxis.tag")}
              title={t("bento.fiveAxis.title")}
              subtitle={t("bento.fiveAxis.subtitle")}
              tolerance="±0.003"
              toleranceLabel="mm tolerância"
              material="Al 7075-T6 · Ti · CFRP"
              materialLabel={t("bento.fiveAxis.materialLabel")}
              extra={{ label: "RPM máx", value: "24.000" }}
              specs={[
                t("bento.fiveAxis.specs.0"),
                t("bento.fiveAxis.specs.1"),
                t("bento.fiveAxis.specs.2"),
              ]}
              accent="magma"
              status="ACTIVE"
            />
          </div>

          {/* Grinding */}
          <div className="md:col-span-2">
            <ServiceCard
              tag={t("bento.grinding.tag")}
              title={t("bento.grinding.title")}
              subtitle={t("bento.grinding.subtitle")}
              tolerance="Ra 0.1 μm"
              toleranceLabel={t("bento.grinding.toleranceLabel")}
              material={t("bento.grinding.material")}
              materialLabel={t("bento.grinding.materialLabel")}
              extra={{ label: t("bento.grinding.extraLabel"), value: "±0.001 mm" }}
              specs={[
                t("bento.grinding.specs.0"),
                t("bento.grinding.specs.1"),
                t("bento.grinding.specs.2"),
              ]}
              status="STANDBY"
            />
          </div>

          {/* EDM — full width */}
          <div className="md:col-span-3">
            <ServiceCard
              tag={t("bento.edm.tag")}
              title={t("bento.edm.title")}
              subtitle={t("bento.edm.subtitle")}
              tolerance="Ra 0.05 μm"
              toleranceLabel={t("bento.edm.toleranceLabel")}
              material="WC-Co · D2 · H13 · M2"
              materialLabel={t("bento.edm.materialLabel")}
              extra={{ label: t("bento.edm.extraLabel"), value: "±0.002 mm" }}
              specs={[
                t("bento.edm.specs.0"),
                t("bento.edm.specs.1"),
                t("bento.edm.specs.2"),
                t("bento.edm.specs.3"),
              ]}
              accent="magma"
              wide
              status="NOMINAL"
            />
          </div>
        </MotionDiv>
      </div>
    </section>
  );
}
