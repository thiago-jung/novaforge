/**
 * NovaForge — i18n Routing
 * next-intl v3+ com defineRouting
 *
 * Locales: pt (padrão) + en
 * Estratégia: pt sem prefixo de URL, en com /en/
 *
 * Exemplo de rotas geradas:
 *   /              → pt (padrão, sem prefixo)
 *   /en            → en
 *   /capabilities  → pt
 *   /en/capabilities → en
 */

import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  // Lista de todos os locales suportados
  locales: ["pt", "en"],

  // Locale padrão — sem prefixo na URL
  defaultLocale: "pt",

  // "as-needed": prefixo apenas para locales não-padrão
  localePrefix: "as-needed",

  // Mapeamento de pathnames por locale (rotas com i18n de slug)
  pathnames: {
    "/": "/",
    "/capabilities": {
      pt: "/capacidades",
      en: "/capabilities",
    },
    "/materials": {
      pt: "/materiais",
      en: "/materials",
    },
    "/process": {
      pt: "/processo",
      en: "/process",
    },
    "/certifications": {
      pt: "/certificacoes",
      en: "/certifications",
    },
    "/contact": {
      pt: "/contato",
      en: "/contact",
    },
  },
});

// Tipos derivados do routing para uso em componentes
export type AppLocale = (typeof routing.locales)[number];
export type AppPathname = keyof typeof routing.pathnames;
