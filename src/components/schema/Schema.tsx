import type { Locale } from "@/types"

interface SchemaProps {
  locale: Locale
}

const BASE_URL = "https://novaforge.space"

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  name: "NovaForge Indústrias Extraplanetárias",
  alternateName: "NovaForge",
  url: BASE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${BASE_URL}/og-image.png`,
    width: 1200,
    height: 630,
  },
  description:
    "Forja orbital e usinagem de precisão operando no Cinturão de Asteroides. Tolerâncias de ±0,50 μm. Ligas refratárias e superligas de alta performance.",
  foundingDate: "2387",
  areaServed: {
    "@type": "Place",
    name: "Asteroid Belt, Sector-7G",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+55-11-4002-8922",
    email: "ops@novaforge.space",
    contactType: "customer support",
    availableLanguage: ["Portuguese", "English"],
  },
  sameAs: [],
} as const

const LOCAL_BUSINESS_SCHEMA_PT = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${BASE_URL}/pt/#localbusiness`,
  name: "NovaForge Indústrias Extraplanetárias",
  description:
    "Forja orbital de precisão no Cinturão de Asteroides. Usinagem de alta performance em ligas refratárias, superligas Ni e Ti. Tolerância ±0,50 μm. STATION ANVIL-1.",
  url: BASE_URL,
  telephone: "+55-11-4002-8922",
  email: "ops@novaforge.space",
  priceRange: "$$$$",
  currenciesAccepted: "BRL, USD",
  paymentAccepted: "Wire Transfer, Corporate Contract",
  openingHours: "Mo-Su 00:00-24:00",
  hasMap: "",
  parentOrganization: { "@id": `${BASE_URL}/#organization` },
  serviceArea: { "@type": "Place", name: "Cinturão de Asteroides, Setor-7G" },
} as const

const LOCAL_BUSINESS_SCHEMA_EN = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${BASE_URL}/en/#localbusiness`,
  name: "NovaForge Extraplanetary Industries",
  description:
    "Orbital precision forging in the Asteroid Belt. High-performance machining of refractory alloys, Ni & Ti superalloys. Tolerance ±0.50 μm. STATION ANVIL-1.",
  url: `${BASE_URL}/en`,
  telephone: "+55-11-4002-8922",
  email: "ops@novaforge.space",
  priceRange: "$$$$",
  currenciesAccepted: "USD, BRL",
  paymentAccepted: "Wire Transfer, Corporate Contract",
  openingHours: "Mo-Su 00:00-24:00",
  hasMap: "",
  parentOrganization: { "@id": `${BASE_URL}/#organization` },
  serviceArea: { "@type": "Place", name: "Asteroid Belt, Sector-7G" },
} as const

const SCHEMAS: Record<Locale, readonly [typeof ORGANIZATION_SCHEMA, typeof LOCAL_BUSINESS_SCHEMA_PT | typeof LOCAL_BUSINESS_SCHEMA_EN]> = {
  pt: [ORGANIZATION_SCHEMA, LOCAL_BUSINESS_SCHEMA_PT],
  en: [ORGANIZATION_SCHEMA, LOCAL_BUSINESS_SCHEMA_EN],
}

/**
 * Schema — JSON-LD para LocalBusiness + Organization.
 * Montar em [locale]/layout.tsx dentro de <head> via Next.js metadata ou inline.
 *
 * @example
 * // Em [locale]/(site)/layout.tsx
 * <Schema locale={locale} />
 */
export default function Schema({ locale }: SchemaProps) {
  const [orgSchema, bizSchema] = SCHEMAS[locale]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        key="schema-organization"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bizSchema) }}
        key="schema-localbusiness"
      />
    </>
  )
}
