import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import type { Locale } from "@/types";
import { ServicosHero } from "@/components/sections/servicos/ServicosHero";
import { ServicosBento } from "@/components/sections/servicos/ServicosBento";
import { ServicosSpecs } from "@/components/sections/servicos/ServicosSpecs";
import { ServicosCta } from "@/components/sections/servicos/ServicosCta";

interface Props {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: locale === "pt" ? "servicos" : "services" });
  return {
    title: t("meta.title"),
    description: t("meta.description"),
  };
}

export default async function ServicosPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="min-h-screen bg-void">
      <ServicosHero locale={locale as Locale} />
      <ServicosBento locale={locale as Locale} />
      <ServicosSpecs locale={locale as Locale} />
      <ServicosCta locale={locale as Locale} />
    </main>
  );
}
