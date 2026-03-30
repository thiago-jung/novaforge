/**
 * NovaForge — middleware.ts
 * next-intl middleware para detecção de locale e redirecionamento.
 *
 * Estratégia:
 *  - pt (padrão): sem prefixo → /
 *  - en: com prefixo → /en/
 *  - Negociação automática via Accept-Language header
 *  - Rotas de API e assets estáticos excluídas do matcher
 */

import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

export default createMiddleware(routing);

export const config = {
  /*
   * Executa em todas as rotas EXCETO:
   *  - _next/static  — assets do Next.js
   *  - _next/image   — otimização de imagem
   *  - favicon.ico   — ícone
   *  - Arquivos com extensão (robots.txt, sitemap.xml, *.png, etc.)
   *  - /api/*        — rotas de API
   */
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|woff|woff2|ttf|otf|mp4|webm)|api/).*)",
  ],
};
