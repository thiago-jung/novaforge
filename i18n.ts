/**
 * NovaForge — i18n.ts (raiz do projeto)
 * Configuração de request next-intl para App Router.
 *
 * Usado pelo next-intl plugin e pelos Server Components
 * via `import { getTranslations } from "next-intl/server"`.
 *
 * IMPORTANTE: Este arquivo fica na raiz (/i18n.ts), não em /src.
 * O next.config.ts aponta para ele via `createNextIntlPlugin("./i18n.ts")`.
 */

import { getRequestConfig } from "next-intl/server";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/types";

export default getRequestConfig(async ({ requestLocale }) => {
  // Resolve o locale atual a partir da request
  let locale = await requestLocale;

  // Fallback para o defaultLocale se o locale não for suportado
  if (!locale || !routing.locales.includes(locale as Locale)) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: (
      await import(`./src/messages/${locale}.json`)
    ).default as Record<string, unknown>,
  };
});
