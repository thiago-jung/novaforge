import { getTranslations } from "next-intl/server";
import type { Locale } from "@/types";
import type { CardData, CardLabels } from "@/components/business-card/types";
import { BusinessCardFlip } from "@/components/business-card/BusinessCardFlip";
import { CardActions } from "@/components/business-card/CardActions";
import { Badge } from "@/components/ui";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "cartao" });
  return {
    title: t("meta.title"),
    description: t("meta.description"),
  };
}

export default async function CartaoPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "cartao" });

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://novaforge.io";
  const qrUrl = `${siteUrl}/${locale}/cartao`;

  const card: CardData = {
    name: t("person.name"),
    title: t("person.title"),
    department: t("person.department"),
    email: t("person.email"),
    phone: t("person.phone"),
    website: t("person.website"),
    tagline: t("person.tagline"),
    qrUrl,
    specs: [
      { label: t("specs.strength.label"), value: "1.240", unit: "MPa" },
      { label: t("specs.tolerance.label"), value: "±0.8", unit: "μm" },
      { label: t("specs.temp.label"), value: "< 40", unit: "K" },
    ],
  };

  const labels: CardLabels = {
    download: t("actions.download"),
    share: t("actions.share"),
    print: t("actions.print"),
    flip: t("actions.flip"),
    flipBack: t("actions.flipBack"),
    scan: t("back.scan"),
    contact: t("back.contact"),
    copied: t("actions.copied"),
  };

  return (
    <main className="min-h-screen bg-void flex flex-col items-center justify-center py-24 px-4 gap-12">

      {/* ── sys header ── */}
      <header className="w-full max-w-2xl flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="sys-tag">NOVAFORGE // CONTACT_CARD</span>
          <Badge variant="online" dot>SYS_ACTIVE</Badge>
        </div>
        <span className="font-mono text-xs text-secondary tracking-widest uppercase">
          REV 4.1.0
        </span>
      </header>

      {/* ── card stage ── */}
      <BusinessCardFlip card={card} labels={labels} locale={locale as Locale} />

      {/* ── actions ── */}
      <CardActions card={card} labels={labels} locale={locale as Locale} />

      {/* ── readout footer ── */}
      <footer className="w-full max-w-2xl border-t border-hull pt-6 flex items-center gap-8">
        <div className="flex flex-col gap-1">
          <span className="module-label">FORMAT</span>
          <span className="readout-value text-sm">ISO 7810 ID-1</span>
        </div>
        <div className="w-px h-8 bg-hull" />
        <div className="flex flex-col gap-1">
          <span className="module-label">DIMENSIONS</span>
          <span className="readout-value text-sm">85 × 54 mm</span>
        </div>
        <div className="w-px h-8 bg-hull" />
        <div className="flex flex-col gap-1">
          <span className="module-label">BLEED</span>
          <span className="readout-value text-sm">3 mm</span>
        </div>
      </footer>

    </main>
  );
}
