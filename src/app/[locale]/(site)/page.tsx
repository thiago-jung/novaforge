import { getTranslations } from "next-intl/server";
import type { Metadata }   from "next";
import { HeroSection }     from "@/components/sections/HeroSection";
import type { Locale }     from "@/types";

// ── Metadata ──────────────────────────────────────────────────────────────────
interface MetadataProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata(
  { params }: MetadataProps
): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  return {
    title:       t("meta.title"),
    description: t("meta.description"),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        "pt": "/pt",
        "en": "/en",
      },
    },
    openGraph: {
      title:       t("meta.title"),
      description: t("meta.description"),
      locale:      locale === "pt" ? "pt_BR" : "en_US",
      type:        "website",
    },
  };
}

// ── Page ──────────────────────────────────────────────────────────────────────
interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;

  // Validate locale falls within known set before casting
  const resolvedLocale: Locale = locale === "en" ? "en" : "pt";

  return (
    <main className="bg-void min-h-screen">
      <HeroSection locale={resolvedLocale} />
    </main>
  );
}
