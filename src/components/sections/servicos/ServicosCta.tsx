"use client";

import { useTranslations } from "next-intl";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { Locale } from "@/types";
import { Button, Badge } from "@/components/ui";
import { fadeUp, staggerContainer } from "@/lib/animation-variants";

const MotionDiv = dynamic(
  () => import("framer-motion").then((m) => m.motion.div),
  { ssr: false }
);

interface ServicosCta {
  locale: Locale;
}

export function ServicosCta({ locale }: ServicosCta) {
  const ns = locale === "pt" ? "servicos" : "services";
  const t = useTranslations(ns);

  return (
    <section className="w-full bg-void py-24 relative overflow-hidden">
      {/* Background detail */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 50% at 80% 50%, rgba(0,229,255,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <MotionDiv
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-px bg-hull"
        >
          {/* Main CTA block */}
          <MotionDiv
            variants={fadeUp}
            className="bg-void p-12 lg:p-16 flex flex-col justify-between gap-12"
          >
            <div>
              <Badge variant="sys" dot className="mb-6">
                {t("cta.badge")}
              </Badge>
              <h2 className="font-display text-4xl lg:text-6xl font-bold text-primary uppercase leading-tight max-w-xl">
                {t("cta.headline")}
              </h2>
              <p className="font-mono text-sm text-secondary mt-6 leading-relaxed max-w-2xl">
                {t("cta.description")}
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary" asChild>
                <Link href={`/${locale}/contato`}>{t("cta.primary")}</Link>
              </Button>
              <Button variant="ghost" asChild>
                <Link href={`/${locale}/cartao`}>{t("cta.secondary")}</Link>
              </Button>
            </div>
          </MotionDiv>

          {/* Sidebar readouts */}
          <MotionDiv
            variants={fadeUp}
            className="bg-graphite border border-hull p-8 flex flex-col gap-6 justify-between"
          >
            <div className="module-label">{t("cta.readouts.label")}</div>

            {[
              { label: t("cta.readouts.lead"), value: "5–10", unit: t("cta.readouts.leadUnit") },
              { label: t("cta.readouts.rfd"), value: "24h", unit: t("cta.readouts.rfdUnit") },
              { label: t("cta.readouts.nda"), value: "ISO/ITAR", unit: t("cta.readouts.ndaUnit") },
            ].map(({ label, value, unit }) => (
              <div key={label} className="bg-void border border-hull p-4 flex flex-col gap-1">
                <span className="font-mono text-xs text-secondary uppercase tracking-widest">{label}</span>
                <div className="flex items-baseline gap-2">
                  <span className="font-numeric text-2xl text-cyan">{value}</span>
                  <span className="font-mono text-xs text-secondary">{unit}</span>
                </div>
              </div>
            ))}

            <div className="pt-4 border-t border-hull">
              <p className="font-mono text-xs text-secondary leading-relaxed">
                {t("cta.readouts.note")}
              </p>
            </div>
          </MotionDiv>
        </MotionDiv>

        {/* Bottom system tag */}
        <div className="mt-8 flex items-center justify-between font-mono text-xs text-secondary/40">
          <span>NOVAFORGE // SYS_ACTIVE // SERVICES_MODULE</span>
          <span className="hidden sm:block">
            {t("cta.footer.rev")} — REV 2.4.1
          </span>
        </div>
      </div>
    </section>
  );
}
