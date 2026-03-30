"use client";

import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import type { Locale } from "@/types";
import { cn } from "@/lib/utils";
import { fadeUp, staggerContainer } from "@/lib/animation-variants";

const MotionDiv = dynamic(
  () => import("framer-motion").then((m) => m.motion.div),
  { ssr: false }
);
const MotionTr = dynamic(
  () => import("framer-motion").then((m) => m.motion.tr),
  { ssr: false }
);

interface ServicosSpecsProps {
  locale: Locale;
}

interface SpecRow {
  parameter: string;
  cnc: string;
  fiveAxis: string;
  grinding: string;
  edm: string;
  highlight?: boolean;
}

function SpecTable({ rows, headers }: { rows: SpecRow[]; headers: string[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse font-mono text-xs">
        <thead>
          <tr className="border-b border-hull">
            <th className="text-left py-3 px-4 text-secondary uppercase tracking-widest font-medium w-48">
              {headers[0]}
            </th>
            {headers.slice(1).map((h) => (
              <th
                key={h}
                className="text-left py-3 px-4 text-cyan uppercase tracking-widest font-medium"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <MotionTr
              key={row.parameter}
              variants={fadeUp}
              className={cn(
                "border-b border-hull/60",
                row.highlight ? "bg-cyan/5" : i % 2 === 0 ? "bg-void/40" : ""
              )}
            >
              <td className="py-3 px-4 text-secondary uppercase tracking-wider">{row.parameter}</td>
              <td className={cn("py-3 px-4", row.highlight ? "text-cyan font-semibold" : "text-primary")}>
                {row.cnc}
              </td>
              <td className={cn("py-3 px-4", row.highlight ? "text-cyan font-semibold" : "text-primary")}>
                {row.fiveAxis}
              </td>
              <td className={cn("py-3 px-4", row.highlight ? "text-cyan font-semibold" : "text-primary")}>
                {row.grinding}
              </td>
              <td className={cn("py-3 px-4", row.highlight ? "text-magma font-semibold" : "text-primary")}>
                {row.edm}
              </td>
            </MotionTr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DataGauge({ label, value, max, unit }: { label: string; value: number; max: number; unit: string }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-baseline">
        <span className="font-mono text-xs text-secondary uppercase tracking-widest">{label}</span>
        <span className="font-numeric text-sm text-cyan">
          {value}
          <span className="text-secondary text-xs ml-0.5">{unit}</span>
        </span>
      </div>
      <div className="h-px w-full bg-hull relative">
        <div
          className="absolute top-0 left-0 h-full bg-cyan transition-all duration-1000"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function ServicosSpecs({ locale }: ServicosSpecsProps) {
  const ns = locale === "pt" ? "servicos" : "services";
  const t = useTranslations(ns);

  const specRows: SpecRow[] = [
    {
      parameter: t("specs.table.tolerance"),
      cnc: "±0.005 mm",
      fiveAxis: "±0.003 mm",
      grinding: "±0.001 mm",
      edm: "±0.002 mm",
      highlight: true,
    },
    {
      parameter: t("specs.table.roughness"),
      cnc: "Ra 0.8 μm",
      fiveAxis: "Ra 0.4 μm",
      grinding: "Ra 0.1 μm",
      edm: "Ra 0.05 μm",
      highlight: true,
    },
    {
      parameter: t("specs.table.maxDim"),
      cnc: "⌀800 × 3000mm",
      fiveAxis: "1200×800×600mm",
      grinding: "600×300mm",
      edm: "400×400×300mm",
    },
    {
      parameter: t("specs.table.materials"),
      cnc: "Ti · Inconel · SS",
      fiveAxis: "Al · Ti · CFRP",
      grinding: "Aço · Cerâmica",
      edm: "WC · D2 · H13",
    },
    {
      parameter: t("specs.table.spindle"),
      cnc: "6.000 RPM",
      fiveAxis: "24.000 RPM",
      grinding: "3.600 RPM",
      edm: "N/A",
    },
    {
      parameter: t("specs.table.axes"),
      cnc: "3+1",
      fiveAxis: "5 sim.",
      grinding: "3",
      edm: "3 + C",
    },
    {
      parameter: t("specs.table.coolant"),
      cnc: "Emulsão / MQL",
      fiveAxis: "Criogênico / MQL",
      grinding: "Óleo solúvel",
      edm: "Dielétrico",
    },
    {
      parameter: t("specs.table.inspection"),
      cnc: "CMM Zeiss",
      fiveAxis: "CMM Zeiss",
      grinding: "Rugosímetro",
      edm: "CMM + SEM",
    },
  ];

  const gauges = [
    { label: t("specs.gauges.tensile"), value: 1100, max: 1400, unit: "MPa" },
    { label: t("specs.gauges.hardness"), value: 65, max: 72, unit: "HRC" },
    { label: t("specs.gauges.temp"), value: 980, max: 1200, unit: "K" },
    { label: t("specs.gauges.flatness"), value: 0.002, max: 0.01, unit: "mm/m" },
  ];

  return (
    <section className="w-full bg-void border-b border-hull py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex items-start justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-8 h-px bg-cyan" />
              <span className="font-mono text-xs text-secondary uppercase tracking-widest">
                {t("specs.sectionLabel")}
              </span>
            </div>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-primary uppercase leading-tight">
              {t("specs.headline")}
            </h2>
            <p className="font-mono text-sm text-secondary mt-4 max-w-2xl leading-relaxed">
              {t("specs.description")}
            </p>
          </div>
          <div className="hidden lg:block shrink-0 bg-graphite border border-hull px-6 py-4">
            <div className="sys-tag text-cyan border-cyan mb-2">{t("specs.certTag")}</div>
            <p className="font-mono text-xs text-secondary">AS9100D · NADCAP · ISO 9001:2015</p>
          </div>
        </div>

        {/* Comparison table */}
        <MotionDiv
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-graphite border border-hull mb-16"
        >
          <div className="px-4 py-3 border-b border-hull flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
            <span className="font-mono text-xs text-secondary uppercase tracking-widest">
              {t("specs.tableTitle")}
            </span>
          </div>
          <SpecTable
            rows={specRows}
            headers={[
              t("specs.table.headers.param"),
              t("specs.table.headers.cnc"),
              t("specs.table.headers.fiveAxis"),
              t("specs.table.headers.grinding"),
              t("specs.table.headers.edm"),
            ]}
          />
        </MotionDiv>

        {/* Material performance gauges */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-px bg-hull">
          <div className="bg-void p-8">
            <div className="module-label mb-6">{t("specs.gauges.label")}</div>
            <div className="flex flex-col gap-8">
              {gauges.map((g) => (
                <DataGauge key={g.label} {...g} />
              ))}
            </div>
          </div>
          <div className="bg-graphite border-l border-hull p-8 flex flex-col justify-between">
            <div className="module-label mb-4">{t("specs.envLabel")}</div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { k: t("specs.env.vacuum"), v: "< 10⁻⁶ mbar" },
                { k: t("specs.env.vibration"), v: "< 0.5 μm RMS" },
                { k: t("specs.env.temp"), v: "20 ± 0.5°C" },
                { k: t("specs.env.cleanroom"), v: "ISO Classe 7" },
              ].map(({ k, v }) => (
                <div key={k} className="bg-void border border-hull p-4">
                  <span className="font-mono text-xs text-secondary block uppercase tracking-widest mb-1">{k}</span>
                  <span className="font-numeric text-sm text-primary">{v}</span>
                </div>
              ))}
            </div>
            <p className="font-mono text-xs text-secondary mt-6 leading-relaxed max-w-2xl">
              {t("specs.envNote")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
