import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import type { Locale } from "@/types";
import { TelemetryStrip } from "@/components/sections/TelemetryStrip";
import { ContactForm } from "@/components/sections/ContactForm";
import { Badge } from "@/components/ui";
import { cn } from "@/lib/utils";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contato" });
  return {
    title: t("meta_title"),
    description: t("meta_description"),
  };
}

export default async function ContatoPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contato" });

  const telemetry = [
    { label: "SYS", value: "ACTIVE", unit: "" },
    { label: "LAT", value: "−04°58′", unit: "S" },
    { label: "UPLINK", value: "99.97", unit: "%" },
    { label: "QUEUE", value: "02", unit: "RFQ" },
  ];

  const specs = [
    { label: t("spec_tolerance"), value: "±0.8", unit: "μm" },
    { label: t("spec_temp"), value: "1 943", unit: "K" },
    { label: t("spec_pressure"), value: "2 200", unit: "MPa" },
    { label: t("spec_response"), value: "<48", unit: "h UTC" },
  ];

  return (
    <>
      <TelemetryStrip locale={locale as Locale} items={telemetry} />

      <section className={cn("w-full bg-void border-b border-hull py-24")}>
        <div className="mx-auto max-w-screen-xl px-6 lg:px-12">

          {/* ── Header HUD ── */}
          <div className="flex flex-col gap-2 mb-16 border-b border-hull pb-8">
            <div className="flex items-center gap-3">
              <Badge variant="online" dot>RFQ CHANNEL OPEN</Badge>
              <span className="sys-tag">NOVAFORGE // CONTATO</span>
            </div>
            <h1 className="font-display text-5xl lg:text-7xl text-primary leading-tight mt-4">
              {t("heading_line1")}<br />
              <span className="text-cyan">{t("heading_line2")}</span>
            </h1>
            <p className="font-mono text-sm text-secondary max-w-2xl mt-2 leading-relaxed">
              {t("subheading")}
            </p>
          </div>

          {/* ── Asymmetric grid: sidebar + form ── */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-0 border border-hull">

            {/* Sidebar — specs & channel info */}
            <aside className="border-b lg:border-b-0 lg:border-r border-hull p-8 flex flex-col gap-8">

              <div>
                <p className="module-label mb-4">{t("sidebar_specs")}</p>
                <ul className="flex flex-col gap-3">
                  {specs.map((s) => (
                    <li key={s.label} className="flex items-baseline justify-between border-b border-hull pb-2">
                      <span className="font-mono text-[10px] text-secondary tracking-widest">{s.label}</span>
                      <span className="font-numeric text-lg text-cyan">
                        {s.value} <span className="text-xs text-secondary">{s.unit}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-hull bg-graphite p-4 flex flex-col gap-2">
                <p className="module-label">{t("sidebar_channel")}</p>
                <p className="font-mono text-xs text-secondary leading-relaxed">
                  {t("sidebar_channel_body")}
                </p>
                <div className="mt-2 flex flex-col gap-1">
                  <ChannelRow label="EMAIL" value="ops@novaforge.industries" />
                  <ChannelRow label="COORD" value="Belt-L4 // NODE-7" />
                  <ChannelRow label="PROTO" value="AES-256-GCM" />
                </div>
              </div>

              <div className="border-t border-hull pt-6">
                <p className="module-label mb-3">{t("sidebar_formats")}</p>
                <div className="flex flex-wrap gap-2">
                  {["STEP", "IGES", "STL", "DXF", "DWG", "PDF"].map((fmt) => (
                    <span
                      key={fmt}
                      className="font-mono text-[10px] text-cyan border border-cyan px-2 py-0.5 tracking-widest"
                    >
                      {fmt}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

            {/* Form panel */}
            <div className="p-8 lg:p-12">
              <div className="flex items-center gap-2 mb-8">
                <span className="sys-tag">TX // RFQ-FORM</span>
                <div className="flex-1 h-px bg-hull" />
                <span className="font-numeric text-xs text-secondary">v4.1.0</span>
              </div>
              <ContactForm locale={locale as Locale} />
            </div>
          </div>

          {/* ── Bottom readout bar ── */}
          <div className="mt-0 border-t-0 border border-t-0 border-hull px-6 py-3 flex items-center gap-6 bg-graphite">
            <span className="font-mono text-[10px] text-secondary">
              NOVAFORGE // MISSÃO EM CURSO
            </span>
            <div className="flex-1 h-px bg-hull" />
            <span className="font-numeric text-xs text-cyan">SYS_ACTIVE</span>
          </div>

        </div>
      </section>
    </>
  );
}

function ChannelRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="font-mono text-[9px] text-secondary w-12 shrink-0">{label}</span>
      <span className="font-mono text-[11px] text-primary">{value}</span>
    </div>
  );
}
